# Fabryka gier

Siedemdziesiąt dziewięć gier po polsku w dwóch działach: „Gry dobre dla mózgu” i „Gry edukacyjne” dopasowane do tematów klas 1–8.
Na poziomie łatwym gra obejmuje 20 zadań, a na trudniejszym 30. Memory i Labirynt mają także tryby bardzo trudny (40) i ekstremalny (60). Każdy poziom ma osobną tablicę wyników.

- **Memory** – odkryj 20, 30, 40 lub 60 par na kilku planszach. Gra liczy próby i znalezione pary.
- **Co tu nie pasuje?** – wskaż inny obrazek.

Łamigłówki i inne tematy szkolne:

- **Matematyczna misja** – kolejność działań, ułamki, pola, równania, procenty i liczby ujemne.
- **Detektyw wzorów** – odkryj regułę ciągu i wskaż kolejną liczbę.
- **Łamacze szyfrów** – odszyfruj słowa, cofając litery w alfabecie, także z nazw kart.
- **Mistrz przypadków** – dobierz odpowiednią formę rzeczownika do zdania. Nazwa przypadku jest widoczna na obu poziomach. Na łatwym pojawia się też pytanie pomocnicze, a na trudniejszym są zadania w liczbie pojedynczej i mnogiej.

W panelu **Moje obrazki** można edytować nazwy sześciu kart oraz dodawać i usuwać zdjęcia używane w grach. Zmiany zapisują się w pamięci lokalnej przeglądarki. Ustawienia trzech kart z poprzedniej wersji są odczytywane automatycznie pod tym samym adresem witryny. Przycisk **Posłuchaj** korzysta z głosu dostępnego w przeglądarce lub systemie.

Nowe gry w dziale „Gry dobre dla mózgu” to **Labirynt** (20, 30, 40 lub 60 punktów trasy) i **Złap gwiazdę** (20 lub 30 trafień). Dział edukacyjny obejmuje również **Dodawanie i odejmowanie** (klasa 2), **Tabliczkę mnożenia** (klasa 3), **Kolejność działań** (klasa 4), **Równania z x** (klasa 7) oraz **Potęgi i pierwiastki** (klasa 8).

**Mistrz jednostek** (klasa 4) ćwiczy przeliczanie jednostek masy i długości. Łatwy poziom obejmuje całkowite wartości, a trudniejszy także liczby dziesiętne i zapisy takie jak 2 kg 35 dag.

Klasa 1 obejmuje dziesięć gier z trzech obszarów: polonistycznego, matematycznego oraz przyrodniczego i społecznego. W pisaniu odręcznym gracz sam porównuje zapis z wzorem, a ćwiczenia z klawiaturą są sprawdzane automatycznie. Teksty do słuchania mają też wersję do czytania.

Klasa 2 zachowuje „Dodawanie i odejmowanie” i dodaje jedenaście gier. Obejmują m.in. dyktando, redagowanie własnych tekstów, obliczenia z treścią, zegar wskazówkowy, rysowanie odcinków oraz zadania przyrodnicze i społeczne.

Klasa 3 zachowuje „Tabliczkę mnożenia” i dodaje dziewięć gier. Nowe tematy obejmują działania do 1000, wieloetapowe zadania, obwody figur, teksty i dyktanda, Układ Słoneczny oraz geografię i historię Polski.

**Śnieżki Mikołaja** to gra zręcznościowa z 20 lub 30 trafieniami. Na trudniejszym poziomie świąteczne psotniki same zmieniają położenie, a na planszy jest więcej reniferów.

**Rajd sań Mikołaja** to gra zręcznościowa z trzema pasami, zaspami i 20 lub 30 prezentami do zebrania. Trasę można pokonać strzałkami, przyciskami lub dotykając pasa.

Klasa 4 obejmuje wybrane tematy z podstawy wprowadzonej w roku szkolnym 2026/2027. Źródła: [Dz.U. 2026 poz. 378](https://eli.gov.pl/eli/DU/2026/378/ogl), [zmiana Dz.U. 2026 poz. 958](https://eli.gov.pl/eli/DU/2026/958/ogl). Wymagania dla wielu przedmiotów opisano wspólnie dla klas IV–VI. Zadania są materiałem do powtórek.

Klasa 5 w roku szkolnym 2026/2027 bazuje na rozporządzeniu [Dz.U. 2017 poz. 356](https://eli.gov.pl/eli/DU/2017/356/ogl) ze zmianami, w tym [Dz.U. 2024 poz. 996](https://eli.gov.pl/eli/DU/2024/996/ogl). Zasady przejściowe, w tym odrębne wymagania edukacji zdrowotnej, wynikają z [Dz.U. 2026 poz. 378](https://eli.gov.pl/eli/DU/2026/378/ogl) i [Dz.U. 2026 poz. 958](https://eli.gov.pl/eli/DU/2026/958/ogl). Gry obejmują wybrane zagadnienia, a kolejność ich realizacji zależy od programu szkoły.

## Ranking

Wspólny ranking pokazuje do dziesięciu najlepszych czasów na poziom każdej gry. Serwer mierzy czas od rozpoczęcia do zgłoszenia ukończenia rozgrywki. Rozwiązania zadań są rozliczane w przeglądarce. Ranking jest przeznaczony do zabawy.

Po zapisaniu wyniku online widoczny jest pseudonim oraz czas. Przeglądarka zachowuje identyfikator w ciasteczku, dzięki czemu z jednego urządzenia na daną tablicę trafia tylko najlepszy wynik. Lista wspólna działa między urządzeniami. Wyniki trafiają wyłącznie do rankingu wspólnego. Zdjęcia i nazwy kart pozostają w przeglądarce.

## Uruchomienie lokalne

Wymagany jest PHP 8.1+ z rozszerzeniem PDO SQLite i obsługą zapisywalnych sesji. Z katalogu repozytorium uruchom `php -S localhost:3000` i wejdź na `http://localhost:3000/gry/`. Dla własnego katalogu danych użyj np. `GRY_DATA_DIR=/tmp/fabryka-gier-dane php -S localhost:3000`.

## Wdrożenie przez FTP

1. Wgraj zawartość katalogu `gry` do istniejącego katalogu publicznego `gry`, razem z podkatalogami gier, `ranking.php` i `sitemap.xml`.
2. W panelu hostingu sprawdź wersję PHP (minimum 8.1) oraz dostępność PDO SQLite. PHP musi móc zapisywać sesje i dane rankingu.
3. Jeżeli katalog publiczny domeny to np. `/home/uzytkownik/public_html`, baza domyślnie powstanie w `/home/uzytkownik/fabryka-gier-data/ranking.sqlite`. Jeśli PHP nie ma prawa utworzyć folderu, utwórz go poza katalogiem publicznym i nadaj użytkownikowi PHP prawo zapisu lub ustaw `GRY_DATA_DIR` na inną zapisywalną ścieżkę poza katalogiem publicznym.
4. Sprawdź endpoint `https://fajnafabryka.pl/gry/ranking.php?game=memory&level=easy`. Dla nowej bazy odpowiedź to `{"entries":[]}`. Potem zapisz testowy wynik i otwórz ranking na innym urządzeniu.
5. Zgłoś `https://fajnafabryka.pl/gry/sitemap.xml` w Google Search Console. Mapa zawiera stronę główną i siedemdziesiąt dziewięć adresów gier. Na stronie sklepu dodaj link do `/gry/`, żeby można było trafić na gry z menu lub stopki.

## Automatyczne wdrożenie na OVH

Workflow **Wdróż gry na OVH** działa po zmianach w `gry/` na gałęzi `main`. Pierwszy raz można uruchomić go ręcznie w zakładce **Actions**. Wdrożenie używa SFTP na porcie 22, weryfikuje odcisk klucza serwera i aktualizuje pliki śledzone w `gry/`.

1. W [panelu OVHcloud](https://www.ovh.com/manager/) wybierz **Web Cloud → Hosting → Twój hosting → FTP – SSH**. Włącz **FTP i SFTP** dla konta wdrożeniowego. Odczytaj **serwer FTP i SFTP** (pełną nazwę hosta) i **login**. Hasło ustawisz lub zmienisz z menu przy użytkowniku FTP. Użyj konta ograniczonego do katalogu gier, jeśli Twój pakiet pozwala je utworzyć.
2. W zakładce **Multisite** sprawdź **Folder główny** domeny `fajnafabryka.pl`. Ścieżka w ustawieniach GitHuba ma prowadzić do istniejącego katalogu `gry` z perspektywy konta FTP. Przykład dla konta, które po połączeniu widzi katalog `www`: `www/gry`. Użyj `.` wyłącznie wtedy, gdy po zalogowaniu od razu widzisz pliki gier, w tym `index.html`.
3. W repozytorium wejdź w **Settings → Secrets and variables → Actions → Variables → New repository variable** i dodaj:
   - `OVH_FTP_HOST` — serwer SFTP z OVH, bez `ftp://` i bez portu.
   - `OVH_FTP_USER` — login FTP.
   - `OVH_FTP_DIR` — ścieżka katalogu gier.
   - `OVH_SFTP_PORT` — opcjonalnie, domyślnie `22`.
   - `OVH_SFTP_FINGERPRINT` — zweryfikowany odcisk klucza serwera (pełne `SHA256:…`) uzyskany z zaufanego źródła OVH lub wcześniej zweryfikowanego połączenia SFTP. Bez niego przebieg pokaże odczytany odcisk i zakończy się przed użyciem hasła.
4. W tym samym widoku wybierz **Secrets → New repository secret**. W polu **Name** wpisz `OVH_FTP_PASSWORD`, a w polu **Secret** wklej hasło FTP. Zatwierdź **Add secret**.
5. Otwórz **Actions → Wdróż gry na OVH → Run workflow**, wybierz `main` i uruchom. Końcowy krok porównuje zawartość publicznego `/gry/index.html` z wdrożoną wersją.

Przed wysłaniem plików skrypt sprawdza istniejący `index.html` w katalogu docelowym. Każdy plik najpierw trafia na serwer pod tymczasową nazwą, a potem zastępuje odpowiedni plik. Baza rankingu poza katalogiem publicznym i dodatkowe pliki na hostingu pozostają na serwerze.
