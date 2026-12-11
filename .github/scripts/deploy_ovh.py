"""Publish the tracked contents of gry to its existing OVH directory via FTPS."""

from ftplib import FTP_TLS, all_errors, error_perm
from io import BytesIO
import os
from pathlib import Path, PurePosixPath
import re
import ssl
import subprocess
from urllib.request import Request, urlopen
from uuid import uuid4


REPOSITORY = Path(__file__).resolve().parents[2]


def required(name):
    value = os.environ.get(name, "")
    if not value:
        raise ValueError(f"Uzupełnij {name} w ustawieniach GitHub Actions.")
    return value


def target_directory():
    value = required("OVH_FTP_DIR")
    path = PurePosixPath(value)
    if value != "." and (path.name != "gry" or ".." in path.parts or path.anchor == "//"):
        raise ValueError("OVH_FTP_DIR musi wskazywać katalog gry lub mieć wartość . dla konta ograniczonego do gier.")
    if not re.fullmatch(r"[a-zA-Z0-9._/-]+", value):
        raise ValueError("OVH_FTP_DIR zawiera nieobsługiwane znaki.")
    return str(path)


def tracked_files():
    raw = subprocess.check_output(["git", "ls-files", "-z", "--", "gry/"], cwd=REPOSITORY)
    paths = [Path(os.fsdecode(path)) for path in raw.split(b"\0") if path]
    for path in paths:
        source = REPOSITORY / path
        if not source.is_file() or source.is_symlink() or any(
            not re.fullmatch(r"[a-zA-Z0-9._-]+", part) for part in path.parts
        ):
            raise ValueError(f"Nieobsługiwana ścieżka w katalogu gry: {path}")
    return sorted(paths, key=lambda path: (path == Path("gry/index.html"), path.suffix == ".html", path))


def open_directory(ftp, root, parents):
    ftp.cwd(root)
    for part in parents:
        try:
            ftp.cwd(part)
        except error_perm as error:
            if not str(error).startswith("550 "):
                raise
            ftp.mkd(part)
            ftp.cwd(part)


def upload(ftp, root, local):
    remote = local.relative_to("gry")
    open_directory(ftp, root, remote.parts[:-1])
    temporary = f".ff-upload-{uuid4().hex}.tmp"
    try:
        with (REPOSITORY / local).open("rb") as source:
            ftp.storbinary(f"STOR {temporary}", source)
        ftp.rename(temporary, remote.name)
    except all_errors:
        try:
            ftp.delete(temporary)
        except all_errors:
            pass
        raise
    print(f"Wgrano {remote}")


def verify_site(expected):
    revision = os.environ.get("GITHUB_SHA", uuid4().hex)
    request = Request(f"https://fajnafabryka.pl/gry/index.html?deploy={revision}", headers={"Cache-Control": "no-cache"})
    with urlopen(request, timeout=20) as response:
        if response.read(len(expected) + 1) != expected:
            raise ValueError("Pliki wgrano, ale publiczna strona zwraca inną wersję. Sprawdź katalog FTP i pamięć podręczną OVH.")
    print("Publiczna strona zwróciła wdrożony plik index.html.")


def main():
    directory = target_directory()
    host = required("OVH_FTP_HOST")
    user = required("OVH_FTP_USER")
    password = required("OVH_FTP_PASSWORD")
    port = int(os.environ.get("OVH_FTP_PORT") or "21")
    if not re.fullmatch(r"[a-zA-Z0-9.-]+", host) or not 1 <= port <= 65535:
        raise ValueError("Podaj samą nazwę serwera FTPS i prawidłowy port.")
    files = tracked_files()
    index = Path("gry/index.html")
    if index not in files:
        raise ValueError("Brakuje pliku gry/index.html w repozytorium.")
    expected = (REPOSITORY / index).read_bytes()
    with FTP_TLS(context=ssl.create_default_context(), timeout=30) as ftp:
        ftp.connect(host, port)
        ftp.login(user, password)
        ftp.prot_p()
        ftp.cwd(directory)
        root = ftp.pwd()
        current = BytesIO()
        ftp.retrbinary("RETR index.html", current.write)
        content = current.getvalue()
        if b"Fabryka" not in content or b"data-game=" not in content:
            raise ValueError("Docelowy index.html nie jest stroną Fabryki Gier. Sprawdź OVH_FTP_DIR.")
        for path in files:
            upload(ftp, root, path)
    verify_site(expected)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, *all_errors) as error:
        raise SystemExit(f"Wdrożenie przerwane: {error}") from None
