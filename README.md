# Fabryka gier

Dwie proste gry po polsku dla najmłodszych. „Znajdź obrazek” ćwiczy kojarzenie nazw z obrazkami, a „Memory” polega na odnalezieniu trzech par.

W panelu **Moje obrazki** można edytować nazwy kart oraz dodawać i usuwać zdjęcia w obu grach. Zdjęcia są zmniejszane w przeglądarce przed zapisem. Zmiany zapisują się w pamięci lokalnej przeglądarki, bez konta i przesyłania zdjęć na serwer.

## Uruchomienie lokalne

W katalogu repozytorium uruchom `python3 -m http.server 3000` i wejdź na `http://localhost:3000/gry/`.

## Wdrożenie

Skopiuj katalog `gry` do katalogu publicznego witryny. Serwer powinien obsługiwać `index.html` i przekierować `/gry` do `/gry/`. Projekt nie wymaga kompilacji, bazy danych ani zewnętrznych bibliotek.
