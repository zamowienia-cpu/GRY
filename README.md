# Fabryka gier

Dziewięć gier edukacyjnych po polsku, każda w dwóch poziomach trudności.

- **Znajdź obrazek** – dopasuj obrazek do nazwy lub nazwę do obrazka.
- **Memory** – odkryj trzy lub sześć par. Gra liczy próby i znalezione pary.
- **Policz obrazki** – policz elementy i wskaż odpowiednią liczbę.
- **Pierwsza litera** – wybierz pierwszą literę nazwy.
- **Co tu nie pasuje?** – wskaż inny obrazek.

Dla graczy w wieku 10–12 lat:

- **Matematyczna misja** – kolejność działań, ułamki, pola, równania, procenty i liczby ujemne.
- **Detektyw wzorów** – odkryj regułę ciągu i wskaż kolejną liczbę.
- **Łamacze szyfrów** – odszyfruj słowa, cofając litery w alfabecie, także z nazw kart.
- **Mistrz przypadków** – dobierz odpowiednią formę rzeczownika do zdania. Na poziomie łatwym podajemy przypadek jako podpowiedź, a na trudniejszym ćwiczymy wszystkie siedem przypadków w liczbie pojedynczej i mnogiej.

W panelu **Moje obrazki** można edytować nazwy sześciu kart oraz dodawać i usuwać zdjęcia używane w grach. Zmiany zapisują się w pamięci lokalnej przeglądarki. Ustawienia trzech kart z poprzedniej wersji są odczytywane automatycznie pod tym samym adresem witryny. Przycisk **Posłuchaj** korzysta z głosu dostępnego w przeglądarce lub systemie.

Ranking przechowuje do dziesięciu najlepszych czasów na poziom każdej gry, po jednym wyniku na pseudonim. Tryby „Znajdź obrazek” mają osobne tablice. Czas biegnie od uruchomienia rozgrywki do ostatniej poprawnej odpowiedzi lub ostatniej pary. Zapis działa lokalnie w przeglądarce.

## Uruchomienie lokalne

W katalogu repozytorium uruchom `python3 -m http.server 3000` i wejdź na `http://localhost:3000/gry/`.

## Wdrożenie

Skopiuj katalog `gry` do katalogu publicznego witryny. Serwer powinien obsługiwać `index.html` i przekierować `/gry` do `/gry/`. Projekt nie wymaga kompilacji, bazy danych ani zewnętrznych bibliotek.
