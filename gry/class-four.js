"use strict";

const classFourQuizModes = ["texts4", "language4", "naturals4", "fractions4", "history4", "nature4",
  "english4", "coding4", "music4", "art4", "tech4"];
schoolQuizModes.push(...classFourQuizModes);
Object.assign(puzzleGenerators, {
  texts4: fourthReading,
  language4: (size, hard) => fourthBank(fourthLanguage, size, hard),
  naturals4: fourthNaturals,
  fractions4: fourthFractions,
  history4: fourthHistory,
  nature4: (size, hard) => fourthBank(fourthNature, size, hard),
  english4: fourthEnglish,
  coding4: fourthCoding,
  music4: (size, hard) => fourthBank(fourthMusic, size, hard),
  art4: (size, hard) => fourthBank(fourthArt, size, hard),
  tech4: (size, hard) => fourthBank(fourthTech, size, hard)
});

// Each row contains an explanation as well as a correct answer and three distractors.
function fourthBank(rows, size, hard) {
  return shuffledRounds(rows, size).map(([prompt, clue, answer, explanation, ...others]) =>
    schoolQuiz(prompt, clue, answer, shuffled(others).slice(0, hard ? 3 : 2), explanation));
}

const fourthTexts = [
  ["Za szkołą rósł kasztanowiec. Maja twierdziła, że nikt nie zwraca na niego uwagi, ale kiedy drzewo miało zostać usunięte, uczniowie przynieśli stare zdjęcia i opowieści mieszkańców. Na spotkaniu Maja jako pierwsza przeczytała zebrane wspomnienia. Dorośli postanowili zbadać drzewo, zanim podejmą decyzję.", [
    ["Dlaczego uczniowie zebrali zdjęcia?", "Chcieli pokazać znaczenie drzewa.", "Chcieli przygotować album o wakacjach.", "Szukali nowej szkoły.", "Chcieli sprzedać aparat."],
    ["Jaką rolę pełni Maja?", "Jest bohaterką, która działa na rzecz drzewa.", "Jest pogodynką.", "Jest narratorką mówiącą o sobie w pierwszej osobie.", "Jest osobą, która chce usunąć drzewo."],
    ["Co wydarzyło się jako ostatnie?", "Dorośli postanowili zbadać drzewo.", "Maja przeczytała wspomnienia.", "Uczniowie przynieśli zdjęcia.", "Pojawił się pomysł usunięcia drzewa."],
    ["Który tytuł najlepiej oddaje temat?", "Ocalić kasztanowiec", "Samotny dzień nad rzeką", "Wypadek na rowerze", "Konkurs piosenki"]]],
  ["Antek znalazł w szufladzie bilet z nazwą nieistniejącej stacji. Dziadek wyjaśnił, że dawniej pociąg zabierał stamtąd ludzi na targ. Chłopiec sfotografował bilet i porównał jego nazwę z mapą. Na następnej wycieczce odszukał ślad nasypu przy starej drodze.", [
    ["Co skłoniło Antka do poszukiwań?", "Stary bilet ze stacji", "Nowy rozkład jazdy", "Opowieść o morzu", "Fotografia klasy"],
    ["Co w tym tekście mówi narrator?", "Opisuje działania Antka z zewnątrz.", "Opowiada o sobie słowami „znalazłem bilet”.", "Podaje instrukcję zakupu biletu.", "Zwraca się wyłącznie do dziadka."],
    ["Która informacja wynika z tekstu?", "Dawniej pociąg zabierał ludzi na targ.", "Stacja wciąż obsługuje pociągi.", "Antek kupił nowy bilet.", "Stara droga prowadzi do morza."],
    ["Co chłopiec zrobił przed wycieczką?", "Porównał nazwę z mapą.", "Postawił tablicę informacyjną.", "Znalazł nasyp.", "Zbudował model stacji."]]],
  ["W piątek biblioteka będzie otwarta od godziny 10.00 do 15.30. Spotkanie z autorką zacznie się o 12.00 w sali na piętrze. Na spotkanie trzeba się zapisać do czwartku. Książki można wypożyczać bez zapisu.", [
    ["Jaki typ tekstu czytasz?", "Ogłoszenie z informacjami dla czytelników", "Baśń o magicznej postaci", "Wiersz o bibliotece", "Pamiętnik autorki"],
    ["Do kiedy trwają zapisy na spotkanie?", "Do czwartku", "Do piątku po południu", "Do soboty", "Do poniedziałku"],
    ["O której zacznie się spotkanie?", "O 12.00", "O 10.00", "O 15.30", "O 14.00"],
    ["Czy książkę można wypożyczyć bez zapisu?", "Tak, zapis dotyczy spotkania.", "Nie, zapis jest zawsze konieczny.", "Tak, ale wyłącznie w czwartek.", "Tekst nic o tym nie mówi."]]],
  ["„Las zdjął zielony płaszcz. / Pod ścieżką szurają liście. / Wiatr podkrada żółte listy / i wysyła je bez adresu.”", [
    ["Co oznacza „zielony płaszcz” lasu?", "Zielone liście drzew", "Płaszcz zostawiony na ziemi", "Kolorowy budynek", "Zielony parasol"],
    ["Jaka pora roku najlepiej pasuje do opisu?", "Jesień", "Zima", "Wiosna", "Pełnia lata"],
    ["Który wyraz oddaje dźwięk liści?", "Szurają", "Żółte", "Listy", "Płaszcz"],
    ["Który fragment przypisuje wiatrowi ludzką czynność?", "„Wysyła je bez adresu”", "„Żółte listy”", "„Pod ścieżką”", "„Zielony płaszcz”"]]],
  ["Pewna dziewczynka znalazła nocą miniaturową latarnię. Gdy zapaliła ją w pokoju, ze ściany wybiegł cień w kształcie kota i zaprowadził ją do ukrytej szkatułki. Rankiem po latarni została tylko czerwona nitka zawiązana na parapecie.", [
    ["Który element jest fantastyczny?", "Cień wychodzi ze ściany i prowadzi dziewczynkę.", "W pokoju znajduje się parapet.", "Dziewczynka widzi nitkę.", "Akcja zaczyna się nocą."],
    ["Gdzie dziewczynka zapaliła latarnię?", "W pokoju", "Na dworcu", "Nad morzem", "W piwnicy"],
    ["Co zostało po latarni?", "Czerwona nitka", "Złota moneta", "Butelka", "Złamany ołówek"],
    ["Co robił cień w kształcie kota?", "Zaprowadził dziewczynkę do szkatułki.", "Zabrał parapet.", "Podarował jej bilet.", "Otworzył okno na ulicę."]]]
];

function fourthReading(size, hard) {
  const bank = fourthTexts.flatMap(([text, rows]) => rows.map(row => ({ text, row })));
  return shuffledRounds(bank, size).map(({ text, row: [prompt, answer, ...other] }) => ({
    ...schoolQuiz(prompt, "Przeczytaj tekst i znajdź wskazówkę.", answer, other.slice(0, hard ? 3 : 2), "Odpowiedź: " + answer),
    speech: text,
    openText: true
  }));
}

const fourthLanguage = [
  ["Wskaż rzeczownik.", "Cierpliwa dziewczynka czyta płynnie.", "dziewczynka", "Rzeczownik nazywa tu osobę.", "cierpliwa", "czyta", "płynnie"],
  ["Wskaż czasownik.", "Wczoraj Tomek przyniósł atlas.", "przyniósł", "Czasownik określa czynność.", "wczoraj", "Tomek", "atlas"],
  ["Wskaż przymiotnik.", "Na ławce leży zielony zeszyt.", "zielony", "Przymiotnik określa cechę zeszytu.", "leży", "ławce", "zeszyt"],
  ["Który wyraz jest przysłówkiem?", "Uczeń czyta cicho.", "cicho", "«Cicho» mówi, jak uczeń czyta.", "uczeń", "czyta", "cichy"],
  ["Jaki to przypadek?", "Nie widzę zeszytu.", "dopełniacz", "Kogo lub czego nie widzę? Zeszytu.", "mianownik", "celownik", "narzędnik"],
  ["Jaki to przypadek?", "Piszę ołówkiem.", "narzędnik", "Piszę czym? Ołówkiem.", "mianownik", "biernik", "wołacz"],
  ["Wybierz poprawny zapis imienia i nazwiska.", "", "Maria Konopnicka", "Imiona i nazwiska zaczynamy wielką literą.", "Maria konopnicka", "maria Konopnicka", "maria konopnicka"],
  ["Wskaż zapis zgodny z regułą wymiany ó na o.", "", "wóz – wozy", "W drugiej formie «ó» wymienia się na «o».", "król – królowie", "góra – góry", "mucha – muchy"],
  ["Która para pokazuje wymianę rz na r?", "", "morze – morski", "W wyrazie «morski» w miejscu «rz» jest «r».", "rzeka – rzeki", "żaba – żaby", "chleb – chleby"],
  ["Która para pokazuje wymianę ch na sz?", "", "mucha – muszka", "«Muszka» ma «sz» w miejscu «ch».", "chata – chatka", "chwila – chwile", "hałas – hałasy"],
  ["Wybierz poprawny zapis wyliczenia.", "", "Mam ołówek, gumkę i linijkę.", "Oddzielamy przecinkiem elementy wyliczenia, tu bez przecinka przed «i».", "Mam, ołówek gumkę i linijkę.", "Mam ołówek gumkę, i linijkę.", "Mam ołówek gumkę i linijkę."],
  ["Wybierz zdanie pytające.", "", "Kiedy zaczyna się lekcja?", "Znak zapytania kończy pytanie.", "Kiedy zaczyna się lekcja.", "Lekcja już trwa!", "Lekcja zaczyna się rano."],
  ["Które zdanie ma wyrażony podmiot?", "", "Zosia czyta książkę.", "Podmiotem jest Zosia, czyli osoba wykonująca czynność.", "Czytam książkę.", "Już późno.", "Zrobiono porządek."],
  ["Który wyraz jest orzeczeniem?", "Ptaki budują gniazda.", "budują", "Orzeczenie mówi, co robią ptaki.", "ptaki", "gniazda", "ptak"],
  ["Który wyraz jest synonimem słowa «wesoły»?", "", "radosny", "Synonimy mają podobne znaczenie.", "smutny", "zielony", "powolny"],
  ["Który wyraz jest antonimem słowa «cichy»?", "", "głośny", "Antonimy mają przeciwne znaczenia.", "spokojny", "milczący", "przyciszony"],
  ["Wskaż poprawny podział na sylaby.", "Parasolka", "pa-ra-sol-ka", "Każda sylaba ma ośrodek samogłoskowy.", "par-as-ol-ka", "p-ara-sol-ka", "pa-ras-lka"]
];

const romanParts = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];

function fourthRoman(number) {
  let result = "";
  for (const [value, symbol] of romanParts) {
    result += symbol.repeat(Math.floor(number / value));
    number %= value;
  }
  return result;
}

function fourthNaturals(size, hard) {
  return shuffledRounds(["roman", "round", "place", "remainder", "divisible", "compare"], size).map(type => {
    const n = randomInt(hard ? 100 : 12, hard ? 2000 : 99);
    const number = (prompt, clue, value, explanation) => classThreeNumber(prompt, clue, value, explanation);
    switch (type) {
      case "roman":
        return number("Odczytaj liczbę rzymską.", fourthRoman(n), n, `${fourthRoman(n)} oznacza ${n}.`);
      case "round": {
        const base = hard ? 100 : 10;
        const answer = Math.round(n / base) * base;
        return numericPuzzle(`Zaokrąglij do ${hard ? "setek" : "dziesiątek"}.`, String(n), answer,
          [answer - base, answer + base, answer + 2 * base],
          `Porównaj z sąsiednimi wielokrotnościami ${base}. Wynik: ${answer}.`);
      }
      case "place": {
        const place = hard ? 100 : 10, digit = Math.floor(n / place) % 10;
        const options = shuffled(Array.from({length:10}, (_, index) => index).filter(value => value !== digit)).slice(0,3).map(String);
        return schoolQuiz(`Jaka jest cyfra ${hard ? "setek" : "dziesiątek"}?`, String(n), String(digit), options,
          `Cyfra na tej pozycji to ${digit}.`);
      }
      case "remainder": {
        const divisor = randomInt(4, hard ? 12 : 7);
        const possible = shuffled(Array.from({ length: divisor }, (_, value) => value));
        return numericPuzzle("Jaka jest reszta z dzielenia?", `${n} ÷ ${divisor}`, n % divisor, possible,
          `${n} = ${divisor} × ${Math.floor(n / divisor)} + ${n % divisor}.`);
      }
      case "divisible": {
        const divisor = (hard ? [3,4,9] : [2,5,10])[n % 3];
        const multiple = n - n % divisor;
        return schoolQuiz(`Która liczba jest podzielna przez ${divisor} bez reszty?`, "", String(multiple),
          [multiple + 1, multiple - 1, multiple + divisor + 1].map(String), `${multiple} = ${divisor} × ${multiple / divisor}.`);
      }
      default: {
        const other = n + randomInt(-10, 10);
        const sign = n === other ? "=" : n < other ? "<" : ">";
        return schoolQuiz("Wstaw właściwy znak.", `${n} ? ${other}`, sign, ["=","<",">"].filter(value => value !== sign), `${n} ${sign} ${other}.`);
      }
    }
  });
}

function fourthFractions(size, hard) {
  return shuffledRounds(hard ? ["picture","equivalent","compare","add"] : ["picture","equivalent","compare","whole"], size).map(type => {
    const parts = randomInt(3, 10), a = randomInt(1, parts - 1);
    const b = randomInt(1, parts - a);
    const fraction = (n, d) => `${n}/${d}`;
    switch (type) {
      case "picture":
        return schoolQuiz("Jaka część paska jest zamalowana?", "■ ".repeat(a) + "□ ".repeat(parts - a), fraction(a,parts),
          [fraction(parts,a),fraction(a,parts+1),fraction(a+1,parts)], `Z ${parts} równych pól zamalowano ${a}.`);
      case "equivalent": {
        const scale = hard ? randomInt(2, 4) : 2;
        return schoolQuiz("Wskaż ułamek o tej samej wartości.", fraction(a,parts), fraction(a*scale,parts*scale),
          [fraction(a*scale,parts),fraction(a,parts*scale),fraction(a*scale+1,parts*scale)],
          `Pomnóż licznik i mianownik przez ${scale}.`);
      }
      case "compare": {
        const other = randomInt(1, parts - 1);
        const sign = a === other ? "=" : a < other ? "<" : ">";
        return schoolQuiz("Wstaw właściwy znak.", `${fraction(a,parts)} ? ${fraction(other,parts)}`, sign,
          ["=","<",">"].filter(value => value !== sign), "Przy równych mianownikach porównaj liczniki.");
      }
      case "add":
        return schoolQuiz("Dodaj ułamki o tym samym mianowniku.", `${fraction(a,parts)} + ${fraction(b,parts)}`, fraction(a+b,parts),
          [fraction(a+b,parts*2),fraction(a,parts),fraction(a+b+1,parts)], "Dodaj liczniki. Mianownik zostaje taki sam.");
      default:
        return schoolQuiz("Który ułamek oznacza jedną całość?", "", fraction(parts,parts),
          [fraction(parts-1,parts),fraction(parts+1,parts),fraction(1,parts)], "Jedna całość ma tyle samo części w liczniku i mianowniku.");
    }
  });
}

const fourthHistorySources = [
  ["Co jest źródłem historycznym do badania codzienności sprzed stu lat?", "", "Zdjęcie wykonane sto lat temu", "Zdjęcie z tej epoki pozwala odczytać szczegóły wyglądu i otoczenia.", "Dzisiejsza prognoza pogody", "Plan przyszłego boiska", "Instrukcja współczesnej gry"],
  ["Który przedmiot jest przykładem źródła materialnego?", "", "Dawna moneta", "Moneta jest przedmiotem zachowanym z przeszłości.", "Piosenka opowiedziana ustnie", "Wspomnienie wygłoszone w rozmowie", "Współczesna przepowiednia"],
  ["Gdzie warto szukać dawnych ksiąg i dokumentów?", "", "W archiwum", "Archiwum gromadzi i chroni dokumenty.", "W sklepie spożywczym", "Na stacji paliw", "Na przystanku"],
  ["Jak sprawdzić, czy wspomnienie jednej osoby jest wiarygodne?", "", "Porównać je z innymi źródłami.", "Źródła mogą mieć różne perspektywy. Warto je zestawić.", "Uznać je za pewne bez sprawdzania.", "Skreślić daty z opowieści.", "Wymyślić brakujące fakty."],
  ["Co jest typową cechą legendy?", "", "Może łączyć lokalną tradycję z fikcyjnymi wydarzeniami.", "Legenda nie stanowi dowodu, że wszystkie opisane w niej zdarzenia miały miejsce.", "Zawsze zawiera dokładne daty.", "Zawsze jest urzędowym dokumentem.", "Zawiera wyłącznie wyniki pomiarów."],
  ["Co oznacza legenda na mapie historycznej?", "", "Objaśnia znaki i kolory na mapie.", "Legenda pomaga odczytać np. granice lub miejsca wydarzeń.", "Opisuje baśniowe stworzenia.", "Zastępuje wszystkie nazwy miejscowości.", "Podaje wynik pomiaru temperatury."],
  ["Który zestaw składa się z polskich symboli państwowych?", "", "Flaga, godło i hymn", "Barwy biało-czerwone, godło i hymn są symbolami państwowymi.", "Moneta, bilet i znaczek", "Mapa, skala i kompas", "Pomnik, park i plac"],
  ["Ile lat liczy wiek?", "", "100", "Wiek to stulecie, czyli 100 lat.", "10", "50", "1000"],
  ["Który zapis oznacza datę przed naszą erą?", "", "44 r. p.n.e.", "Skrót «p.n.e.» oznacza «przed naszą erą».", "44 r. n.e.", "XXI w.", "2026 r."]
];

function fourthHistory(size, hard) {
  const sources = fourthBank(fourthHistorySources, size, hard);
  return shuffledRounds(["source","century","sequence","difference"], size).map((type, index) => {
    const year = randomInt(hard ? 200 : 1000, hard ? 2000 : 1500);
    const earlier = randomInt(10, 70);
    const ancient = hard && index % 2 === 0;
    const era = ancient ? " p.n.e." : " n.e.";
    if (type === "source") return sources[index];
    if (type === "century") {
      const century = Math.ceil(year / 100);
      return schoolQuiz("W którym wieku wypada ta data?", year + " r." + era, fourthRoman(century) + " w." + era,
        [century-1,century+1,century+2].map(value=>fourthRoman(value)+" w."+era),
        `Lata od ${(century-1)*100+1} do ${century*100} należą do ${fourthRoman(century)} wieku ${era.trim()}.`);
    }
    if (type === "difference") {
      return classThreeNumber("Ile lat upłynęło między podanymi datami?", `${year-earlier} r. i ${year} r.`,
        earlier, `${year} − ${year-earlier} = ${earlier} lat.`);
    }
    const dates = [year-earlier,year,year+10];
    const sorted = ancient ? [...dates].reverse() : dates;
    const order = numbers => numbers.join(" → ");
    return schoolQuiz("Ułóż daty od najwcześniejszej do najpóźniejszej.", shuffled(dates).join(", ") + era,
      order(sorted), [order([...sorted].reverse()),order([sorted[1],sorted[0],sorted[2]]),order([sorted[0],sorted[2],sorted[1]])],
      ancient ? "Przed naszą erą większa liczba oznacza wcześniejszy rok." : "W naszej erze mniejsza liczba oznacza wcześniejszy rok.");
  });
}

const fourthNature = [
  ["Co wskazuje północ na kompasie?", "", "Oznaczony koniec igły magnetycznej", "Kompas pomaga określić kierunki w terenie.", "Skala mapy", "Wskaźnik temperatury", "Lupa"],
  ["Co na mapie pokazuje, ile oznacza 1 cm w terenie?", "", "Skala", "Skala pozwala przeliczać odległości.", "Tytuł", "Imię autora", "Numer strony"],
  ["Jeśli 1 cm na planie odpowiada 10 m w terenie, ile oznaczają 3 cm?", "", "30 m", "3 × 10 m = 30 m.", "3 m", "10 m", "300 m"],
  ["Gdzie na tej mapie jest wschód, jeśli północ jest u góry?", "", "Po prawej", "Na mapie z północą u góry wschód jest po prawej.", "Po lewej", "Na dole", "U góry"],
  ["Którym przyrządem zmierzysz temperaturę powietrza?", "", "Termometrem", "Wynik temperatury można zapisać w stopniach Celsjusza.", "Lornetką", "Wagą", "Kompasem"],
  ["Co ułatwia zobaczenie szczegółów liścia?", "", "Lupa", "Lupa powiększa widoczny obraz małego obiektu.", "Termometr", "Stoper", "Deszczomierz"],
  ["Jak porównać wpływ światła na wzrost roślin?", "", "Zapewnić taką samą ilość wody i różną ilość światła.", "Zmiana jednego warunku ułatwia wyciąganie wniosków.", "Zmienić jednocześnie światło, wodę i gatunek.", "Porównać roślinę z kamieniem.", "Nie zapisywać wyników."],
  ["Które zdanie jest obserwacją?", "", "Na termometrze odczytałem 8°C.", "Obserwacja opisuje to, co zauważono lub zmierzono.", "Jutro pewnie będzie 8°C.", "Wydaje mi się, że lato jest najładniejsze.", "Chciałbym, żeby było cieplej."],
  ["Który element lasu jest nieożywiony?", "", "Skała", "Skała jest składnikiem przyrody nieożywionej.", "Sarna", "Dąb", "Biedronka"],
  ["Co jest elementem krajobrazu wytworzonym przez człowieka?", "", "Most", "Most powstaje w wyniku działalności człowieka.", "Strumień", "Granitowy głaz", "Świerk"],
  ["Jaki zachodzi proces, gdy kostka lodu staje się wodą?", "", "Topnienie", "Topnienie to przemiana ciała stałego w ciecz.", "Zamarzanie", "Skraplanie", "Wrzenie"],
  ["Skąd biorą się krople na zewnętrznej stronie zimnej szklanki?", "", "Para wodna skrapla się na chłodnej powierzchni.", "Skraplanie zmienia gaz w ciecz.", "Szkło zamienia się w wodę.", "Krople przeciekają przez całe szkło.", "Woda zamarza w temperaturze pokojowej."],
  ["Co zmierzysz deszczomierzem?", "", "Wysokość opadu", "Deszczomierz służy do pomiaru opadu, np. w milimetrach.", "Prędkość wiatru", "Temperaturę gruntu", "Czas zachodu słońca"],
  ["Który element z budowy ptaka pomaga go rozpoznać w terenie?", "", "Kształt dzioba i ubarwienie", "Porównuj widoczne cechy z atlasem i obserwuj z dystansu.", "Kolor zeszytu obserwatora", "Dzień tygodnia", "Nazwa miejscowego sklepu"],
  ["Jak zapisać obserwację terenową, żeby można było ją sprawdzić?", "", "Zanotować miejsce, datę i to, co zauważono.", "Dane o miejscu i czasie pozwalają powiązać zapis z obserwacją.", "Zapisać otrzymane wyniki bez daty i opisu.", "Zmienić wynik, żeby pasował do przewidywania.", "Pominąć narzędzia pomiarowe."]
];

const fourthEnglishTasks = [
  ["Co mówi rozmówca?", "My name is Alex.", "Mam na imię Alex.", "Jak się masz?", "Gdzie jest Alex?", "Alex ma psa."],
  ["Jak grzecznie poprosisz o ołówek?", "Przybory szkolne", "Can I borrow a pencil, please?", "Can I open the window, please?", "I have a pencil.", "This is my pencil."],
  ["Który zwrot pasuje do odpowiedzi na pytanie o samopoczucie?", "How are you?", "I'm fine, thank you.", "My name is Lucy.", "It's on the table.", "I'm ten years old."],
  ["Gdzie jest książka?", "The book is under the chair.", "Pod krzesłem.", "Na krześle.", "Obok krzesła.", "W plecaku."],
  ["Co robi osoba mówiąca?", "I get up at seven.", "Wstaje o siódmej.", "Idzie spać o siódmej.", "Czyta o siódmej.", "Je obiad o siódmej."],
  ["Która jest godzina?", "It's half past four.", "4:30", "4:00", "5:30", "3:30"],
  ["Co oznacza polecenie?", "Open your book, please.", "Otwórz książkę.", "Zamknij książkę.", "Podaj mi zeszyt.", "Wstań."],
  ["Wybierz pasujące pytanie.", "I'd like an apple, please.", "What would you like?", "Where is your bag?", "How old are you?", "Is it raining?"],
  ["Jak odpowiesz, że lubisz muzykę?", "What do you like?", "I like music.", "I can swim.", "I'm at school.", "I have three books."],
  ["Co jest w plecaku?", "There are two notebooks and a red pencil.", "Dwa zeszyty i czerwony ołówek.", "Dwa ołówki i czerwony zeszyt.", "Jeden zeszyt i dwa długopisy.", "Dwie czerwone książki."],
  ["Co potrafi rozmówca?", "I can ride a bike, but I can't swim.", "Jeździć na rowerze.", "Pływać.", "Czytać po francusku.", "Grać na pianinie."],
  ["Jaka jest pogoda?", "It's cold and windy.", "Zimno i wietrznie.", "Ciepło i słonecznie.", "Gorąco i bezwietrznie.", "Zimno i pada śnieg."],
  ["Która odpowiedź mówi, że siostra gra w piłkę?", "What does your sister do after school?", "She plays football.", "He plays football.", "She reads books.", "I play basketball."],
  ["Gdzie znajduje się biblioteka?", "The library is next to the park.", "Obok parku.", "Pod parkiem.", "Za szkołą.", "W muzeum."],
  ["Jak powiesz po angielsku «Dziękuję»?", "Zwroty grzecznościowe", "Thank you.", "Good evening.", "I'm sorry.", "See you."]
];

function fourthEnglish(size, hard) {
  return shuffledRounds(fourthEnglishTasks, size).map(([prompt, clue, answer, ...other]) => ({
    ...schoolQuiz(prompt, clue, answer, shuffled(other).slice(0, hard ? 3 : 2), "Poprawna odpowiedź: " + answer),
    speech: /^[A-Z].*[.?!]$/.test(clue) ? clue : undefined,
    speechLanguage: "en-GB",
    openText: false
  }));
}

const digitalSafetyFourth = [
  ["Co zrobić, jeśli nieznajomy prosi przez czat o Twój adres?", "", "Nie podawać go i powiedzieć zaufanemu dorosłemu.", "Adres to dana osobowa.", "Wysłać adres w wiadomości.", "Udostępnić adres całej grupie.", "Wysłać też numer telefonu."],
  ["Który sposób pomaga chronić konto?", "", "Używanie różnych mocnych haseł", "Jedno ujawnione hasło nie otworzy wówczas wszystkich kont.", "To samo krótkie hasło wszędzie", "Publiczny wpis z hasłem", "Zapisywanie hasła jako nazwy użytkownika"],
  ["Kiedy możesz dowolnie opublikować cudze zdjęcie?", "", "Gdy masz odpowiednią zgodę lub pozwala na to licencja.", "Cudzych prac używa się zgodnie z prawami twórcy.", "Zawsze, jeśli jest w internecie.", "Po samodzielnym usunięciu podpisu.", "Zawsze, jeśli dodam filtr."],
  ["Co oznacza polecenie «powtórz 3 razy»?", "", "Wykonaj zapisany krok trzy razy.", "Powtórzenie pozwala zapisać krócej sekwencję kroków.", "Usuń trzy kroki.", "Wybierz dowolny krok.", "Wykonaj krok tylko przy błędzie."],
  ["Co sprawdza instrukcja «jeśli pada, weź parasol»?", "", "Warunek, czy pada", "Działanie zależy od tego, czy warunek jest spełniony.", "Liczbę liter w słowie «parasol»", "Kolejność miesięcy", "Adres szkoły"],
  ["Co zrobić, gdy algorytm daje inny wynik, niż oczekujesz?", "", "Sprawdzić kroki i poprawić błąd.", "Testowanie pomaga zlokalizować krok powodujący problem.", "Usunąć wszystkie wyniki.", "Zawsze zmienić nazwę programu.", "Wykonać losowe polecenie."]
];

function fourthCoding(size, hard) {
  const safety = fourthBank(digitalSafetyFourth, size, hard);
  return shuffledRounds(["trace","repeat","safe"], size).map((type, index) => {
    if (type === "safe") return safety[index];
    const start = [2, 2];
    let row = start[0], col = start[1];
    const moves = [["↑",-1,0],["↓",1,0],["←",0,-1],["→",0,1]];
    const execute = ([, dy, dx]) => { row += dy; col += dx; };
    const plan = [];
    if (type === "repeat") {
      const step = shuffled(moves)[0];
      execute(step); execute(step);
      plan.push("powtórz 2 razy " + step[0]);
    }
    for (let i=0; i < (hard ? 4 : 2); i++) {
      const valid = moves.filter(([,dy,dx]) => row+dy>=0 && row+dy<5 && col+dx>=0 && col+dx<5);
      const step = shuffled(valid)[0];
      execute(step);
      plan.push(step[0]);
    }
    const label = (y,x) => "ABCDE"[x] + (y+1);
    const answer = label(row,col);
    const alternatives = shuffled(moves.map(([,dy,dx])=>[row+dy,col+dx]).filter(([y,x])=>y>=0&&y<5&&x>=0&&x<5)
      .map(([y,x])=>label(y,x)));
    return {
      ...schoolQuiz("Na którym polu skończy robot?", "Start C3 · " + plan.join("  "),
        answer, alternatives.slice(0,3), "Po wykonaniu poleceń robot kończy na " + answer + "."),
      robot: { start: label(...start) }
    };
  });
}

function showRobotBoard(robot) {
  const panel = get("robot-board");
  panel.hidden = !robot;
  panel.replaceChildren();
  if (!robot) return;
  for (let row=1; row<=5; row++) {
    for (const column of "ABCDE") {
      const cell = document.createElement("span");
      const label = column + row;
      cell.textContent = label;
      if (label === robot.start) {
        cell.className = "robot-start";
        cell.textContent += " 🤖";
      }
      panel.append(cell);
    }
  }
}

const fourthMusic = [
  ["Jak nazywa się szybkość wykonywania muzyki?", "", "Tempo", "Tempo mówi, jak szybko płynie utwór.", "Dynamika", "Melodia", "Barwa"],
  ["Który element muzyki opisuje jej głośność?", "", "Dynamika", "Dynamika dotyczy zmian natężenia dźwięku.", "Tempo", "Wysokość dźwięku", "Metrum"],
  ["Jaki znak oznacza «cicho»?", "", "p", "Litera p oznacza piano, czyli cicho.", "f", "ff", "mf"],
  ["Jaki znak oznacza «głośno»?", "", "f", "Litera f oznacza forte, czyli głośno.", "p", "pp", "mp"],
  ["Co pokazuje znak crescendo?", "", "Stopniowo coraz głośniej", "Crescendo jest zmianą dynamiki.", "Stopniowo coraz ciszej", "Zawsze coraz szybciej", "Brak dźwięku"],
  ["Która wartość jest krótsza od ćwierćnuty?", "", "Ósemka", "Dwie ósemki mają łącznie czas jednej ćwierćnuty.", "Półnuta", "Cała nuta", "Półnuta z kropką"],
  ["Ile ćwierćnut mieści się w półnucie?", "", "2", "Półnuta trwa tyle, co dwie ćwierćnuty.", "1", "3", "4"],
  ["Co oznacza pauza w zapisie muzycznym?", "", "Chwilę ciszy o określonym czasie", "Pauza jest częścią rytmu.", "Zawsze bardzo głośny dźwięk", "Zmianę wykonawcy", "Powrót do pierwszego taktu"],
  ["Co mieści się w takcie 2/4?", "", "Dwie ćwierćnuty", "Metrum 2/4 oznacza dwie wartości ćwierćnutowe w takcie.", "Cztery półnuty", "Pięć ćwierćnut", "Trzy całe nuty"],
  ["Który zestaw trwa tyle co trzy ćwierćnuty?", "", "Półnuta i ćwierćnuta", "Półnuta to dwie ćwierćnuty, więc razem trzy.", "Dwie ósemki", "Dwie półnuty", "Jedna ósemka i ćwierćnuta"],
  ["Co nazywamy melodią?", "", "Ciąg powiązanych dźwięków o określonej wysokości", "Melodię można np. zaśpiewać lub zagrać.", "Tylko prędkość utworu", "Wyłącznie znak pauzy", "Nazwa instrumentu perkusyjnego"],
  ["Które działanie tworzy regularny puls?", "", "Klaszcz w równych odstępach czasu.", "Możesz od razu wypróbować równy puls.", "Klaszcz tylko w przypadkowych chwilach.", "Zmieniaj długość każdej przerwy.", "Klaszcz raz i zakończ."]
];

const fourthArt = [
  ["Co oznacza kompozycja w plastyce?", "", "Układ elementów w pracy", "Kompozycja wpływa na to, dokąd kierujemy wzrok.", "Nazwa farby", "Rodzaj papieru", "Wyłącznie cena ramy"],
  ["Który przykład daje najsilniejszy kontrast jasności?", "", "Biała plama na czarnym tle", "Czerń i biel znacznie różnią się jasnością.", "Jasnoszara plama na prawie białym tle", "Dwie identyczne plamy", "Granatowa plama na prawie czarnym tle"],
  ["Co jest przykładem kompozycji przypominającej lustrzane odbicie?", "", "Dwie strony mają podobny układ względem osi.", "Tak działa symetria osiowa.", "Wszystkie elementy są po lewej.", "Każdy element ma własną oś w dowolnym miejscu.", "Na rysunku nie można wyznaczyć żadnej osi."],
  ["Co to jest kolaż?", "", "Praca z połączonych fragmentów różnych materiałów", "Kolaż może łączyć np. papier i zdjęcia.", "Tylko rysunek węglem", "Rzeźba o stałym materiale", "Nazwa gamy muzycznej"],
  ["Która technika polega na malowaniu farbą rozcieńczaną wodą i zwykle daje przejrzyste plamy?", "", "Akwarela", "Akwarela pozwala uzyskać przezroczyste warstwy.", "Wypalanie gliny", "Kolaż", "Rysowanie węglem"],
  ["Który element pomoże odbiorcy szybko przeczytać temat plakatu?", "", "Duży, wyraźny nagłówek", "Hierarchia informacji pomaga odczytać plakat.", "Najmniejsza czcionka użyta na dole", "Nieczytelne litery na pstrokatym tle", "Ukrycie tematu za ilustracją"],
  ["W obrazie przedmiot blisko widza jest zwykle przedstawiany jako…", "", "większy od takiego samego przedmiotu w oddali", "Zmiana wielkości to jeden ze sposobów pokazania głębi.", "zawsze niewidoczny", "zawsze zielony", "zawsze najmniejszy"],
  ["Jak nazywamy wygląd powierzchni, np. chropowatą albo gładką?", "", "Faktura", "Fakturę można obserwować lub pokazać w pracy plastycznej.", "Tempo", "Metrum", "Perspektywa"],
  ["Która z tych barw zwykle należy do barw ciepłych?", "", "Pomarańczowa", "Barwy ciepłe kojarzą się np. z ogniem i słońcem.", "Błękitna", "Granatowa", "Niebieskozielona"],
  ["Jak uzyskać zieleń w tradycyjnym szkolnym mieszaniu żółtej i niebieskiej farby?", "", "Zmieszać żółtą farbę z niebieską.", "W tym przykładzie chodzi o mieszanie farb, a nie światła.", "Zmieszać czerwień z czernią.", "Zmieszać tylko białą z białą.", "Wziąć samą czerwień."],
  ["Co umieścisz na pierwszym planie pracy przedstawiającej spacer?", "", "To, co znajduje się najbliżej patrzącego.", "Pierwszy plan znajduje się przed dalszymi planami.", "Wyłącznie linię horyzontu.", "Tylko obiekty w największej odległości.", "Jedynie tytuł pracy."],
  ["Jak dobrać technikę do pracy?", "", "Pomyśleć o efekcie i wybrać odpowiednie materiały.", "Dobór techniki jest częścią planowania pracy plastycznej.", "Zawsze losować materiał.", "Powtarzać jeden materiał niezależnie od celu.", "Nie sprawdzać, czy narzędzie pasuje do powierzchni."]
];

const fourthTech = [
  ["Co warto zrobić przed wykonaniem modelu?", "", "Narysować szkic i zaplanować kolejność kroków.", "Szkic pozwala wcześniej zobaczyć problemy z rozmiarem i kształtem.", "Od razu wyrzucić materiały.", "Rozpocząć bez ustalenia celu.", "Używać tylko niepasujących elementów."],
  ["Jak sprawdzić, czy wykonany pojemnik spełnia zadanie?", "", "Sprawdzić, czy mieści przedmioty i stoi stabilnie.", "Oceniaj wytwór według jego funkcji i kryteriów projektu.", "Policzyć wyłącznie litery w jego nazwie.", "Założyć, że działa bez sprawdzania.", "Zamknąć oczy i zgadywać."],
  ["Który materiał zwykle zginamy i składamy ręcznie najłatwiej?", "", "Cienki papier", "Dobór materiału zależy od jego właściwości i zadania.", "Grube szkło", "Stalowy pręt", "Kamienna płyta"],
  ["Który materiał pasuje do wielu elastycznych toreb na zakupy?", "", "Tkanina", "Elastyczna tkanina pozwala np. uszyć torbę wielokrotnego użytku.", "Szkło", "Zasuszona glina", "Gruba kamienna płyta"],
  ["Dlaczego warto ponownie użyć czystego kartonu do modelu?", "", "Pozwala wykorzystać materiał zamiast od razu tworzyć odpad.", "Ponowne użycie wydłuża życie materiału.", "Karton staje się przez to metalem.", "Model może wtedy powstać bez planu.", "To zawsze sprawia, że karton jest wodoodporny."],
  ["Jak podać komuś zamknięte nożyczki?", "", "Uchwytem w jego stronę, ostrożnie.", "Taki sposób zmniejsza ryzyko skaleczenia.", "Rzucić je z daleka.", "Ostrzami w jego stronę.", "Rozłożyć ostrza przed podaniem."],
  ["Co robisz, jeśli podczas zajęć narzędzie wygląda na uszkodzone?", "", "Odkładam je i informuję nauczyciela.", "Uszkodzone wyposażenie wymaga sprawdzenia przez dorosłego.", "Używam go szybciej.", "Przekazuję je innej osobie bez ostrzeżenia.", "Ukrywam je w plecaku."],
  ["Które kryterium jest ważne przy projektowaniu stojaka na książki?", "", "Stabilność pod obciążeniem", "Stojak musi utrzymać książki bez przewracania.", "Najdłuższa nazwa", "Dowolna liczba liter w opisie", "Kolor sukienki projektanta"],
  ["Na jakiej podstawie wybierasz jeden z dwóch projektów?", "", "Porównuję funkcję, wykonanie, bezpieczeństwo i koszt.", "Kryteria pozwalają uzasadnić wybór.", "Wybieram projekt z dłuższą nazwą.", "Losuję bez porównania.", "Oglądam wyłącznie nazwę pliku."],
  ["Jaki element zwiększa widoczność rowerzysty po zmroku?", "", "Sprawne oświetlenie i odblaski", "Dobre oświetlenie i odblaski ułatwiają zauważenie rowerzysty.", "Zasłonięte światła", "Ciemna naklejka na siodełku", "Wyłączona lampka"],
  ["Co może być prostym prototypem nowego opakowania?", "", "Papierowy model pozwalający sprawdzić kształt.", "Prototyp pomaga sprawdzić pomysł przed wykonaniem wersji końcowej.", "Paragon za dowolny zakup.", "Nazwa pliku bez projektu.", "Losowy kolor farby."],
  ["Co warto zanotować po pracy zespołowej nad modelem?", "", "Co zadziałało i co trzeba poprawić.", "Ocena po wykonaniu pomaga udoskonalić rozwiązanie.", "Tylko imiona kolegów.", "Wyłącznie datę bez wyników.", "Same kolory niezwiązane z zadaniem."]
];
