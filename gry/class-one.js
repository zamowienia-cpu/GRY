"use strict";

const schoolQuizModes = ["reading", "language", "listening", "numbers", "shapes", "measures", "nature", "safety", "community"];

Object.assign(puzzleGenerators, {
  reading: readingPuzzles,
  language: (size, hard) => schoolBank(languageTasks, size, hard),
  listening: listeningPuzzles,
  numbers: numberPuzzles,
  shapes: (size, hard) => schoolBank(shapeTasks, size, hard),
  measures: measurementPuzzles,
  nature: (size, hard) => schoolBank(natureTasks, size, hard),
  safety: (size, hard) => schoolBank(safetyTasks, size, hard),
  community: (size, hard) => schoolBank(communityTasks, size, hard)
});
arcadeGames.writing = playWriting;

function schoolQuiz(prompt, clue, answer, alternatives, explanation = "") {
  return {
    prompt, clue, explanation, example: [],
    options: shuffled([answer, ...alternatives]).map(text => choice(text, text, null, text === answer))
  };
}

function schoolBank(groups, size, hard) {
  return shuffledRounds(groups.flat(), size).map(([prompt, clue, answer, ...alternatives]) =>
    schoolQuiz(prompt, clue, answer, shuffled(alternatives).slice(0, hard ? 3 : 2), "Poprawna odpowiedź: " + answer));
}

const polishLetters = [..."AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ"];
const syllableWords = [
  ["mama", "ma-ma"], ["tata", "ta-ta"], ["lato", "la-to"], ["mapa", "ma-pa"],
  ["woda", "wo-da"], ["sowa", "so-wa"], ["ryba", "ry-ba"], ["lala", "la-la"],
  ["malina", "ma-li-na"], ["papuga", "pa-pu-ga"], ["cebula", "ce-bu-la"],
  ["samolot", "sa-mo-lot"], ["korona", "ko-ro-na"], ["zabawa", "za-ba-wa"]
];
const soundWords = [
  ["las", "l – a – s"], ["dom", "d – o – m"], ["kot", "k – o – t"], ["mak", "m – a – k"],
  ["sok", "s – o – k"], ["rak", "r – a – k"], ["żuk", "ż – u – k"], ["but", "b – u – t"]
];

function readingPuzzles(size, hard) {
  const types = ["letter", "divide", "join", "sounds", "blend"];
  const words = hard ? syllableWords : syllableWords.slice(0, 8);
  return shuffledRounds(types, size).map((type, index) => {
    if (type === "letter") {
      const letter = polishLetters[index % polishLetters.length];
      const answer = hard ? letter.toLowerCase() : letter;
      return {
        ...schoolQuiz(hard ? "Wskaż małą literę drukowaną." : "Wskaż wielką literę drukowaną.",
          hard ? letter : letter.toLowerCase(), answer,
          shuffled(polishLetters.filter(other => other !== letter)).slice(0, 3).map(other => hard ? other.toLowerCase() : other)),
        written: true
      };
    }
    const bank = type === "sounds" || type === "blend" ? soundWords : words;
    const [word, parts] = bank[index % bank.length];
    const split = type === "divide" || type === "sounds";
    const prompt = {
      divide: "Jak podzielisz wyraz na sylaby?", join: "Złóż sylaby i przeczytaj wyraz.",
      sounds: "Rozłóż wyraz na głoski.", blend: "Połącz głoski i przeczytaj wyraz."
    }[type];
    const distractors = shuffled(bank.filter(([other]) => other !== word)).slice(0, hard ? 3 : 2);
    return schoolQuiz(prompt, split ? word : parts, split ? parts : word,
      distractors.map(pair => pair[split ? 1 : 0]), word + " → " + parts + ".");
  });
}

const languageTasks = [
  [
    ["Wskaż dwuznak.", "", "sz", "s", "z", "a"],
    ["Wskaż dwuznak.", "", "cz", "c", "k", "t"],
    ["Który zapis to jedna litera?", "", "ż", "rz", "ch", "sz"],
    ["Który zapis oddaje jedną głoskę dwiema literami?", "", "ch", "ka", "ma", "do"],
    ["Ile liter ma wyraz „szum”?", "", "4", "3", "2", "1"],
    ["Ile głosek słyszysz w wyrazie „szum”?", "", "3", "4", "2", "1"],
    ["Wskaż zapis jednej głoski.", "", "dż", "pa", "oko", "kot"]
  ],
  [
    ["Wskaż jedną sylabę.", "", "ma", "mama", "m", "Ala ma kota."],
    ["Wskaż wyraz.", "", "dom", "d", "do-mek i kot", "To dom."],
    ["Wskaż zdanie.", "", "Ola ma psa.", "pies", "ps", "p"],
    ["Ile wyrazów ma zdanie „Ania czyta książkę”?", "", "3", "2", "4", "5"],
    ["Ile sylab ma wyraz „ma-li-na”?", "", "3", "2", "4", "5"],
    ["Wskaż jedną sylabę wyrazu „pa-pu-ga”.", "", "pu", "p", "papuga", "pug"]
  ],
  [
    ["Wskaż poprawny początek zdania.", "", "Dzisiaj pada.", "dzisiaj pada.", "dzisiaj Pada.", "dzisiaj pAda."],
    ["Wskaż imię zapisane poprawnie.", "", "Kasia", "kasia", "kaSia", "kasiA"],
    ["Wskaż poprawnie zapisane zdanie.", "", "Ola ma kota.", "ola ma kota.", "ola Ma kota.", "ola ma Kota."],
    ["Który wyraz po „To jest” wymaga wielkiej litery, bo jest imieniem?", "", "Tomek", "rower", "pies", "dom"],
    ["Zapisz imię pośrodku zdania wielką literą. Wskaż poprawną wersję.", "", "Tutaj jest Ania.", "Tutaj jest ania.", "tutaj jest Ania.", "tutaj jest ania."]
  ]
];

const readingTexts = [
  ["Ola włożyła kredki do plecaka, a zeszyt położyła na biurku.", "Gdzie Ola włożyła kredki?", "Ola włożyła kredki do plecaka.", "Na biurko.", "Do pudełka."],
  ["Kuba najpierw umył ręce, a potem zjadł kanapkę.", "Co Kuba zrobił najpierw?", "Kuba najpierw umył ręce.", "Zjadł kanapkę.", "Umył kubek."],
  ["Weź ołówek i narysuj koło nad kwadratem.", "Gdzie powinno być koło?", "Koło powinno być nad kwadratem.", "Pod kwadratem.", "W kwadracie."],
  ["Mela posadziła fasolę. Codziennie sprawdzała, czy ziemia potrzebuje wody.", "Co posadziła Mela?", "Mela posadziła fasolę.", "Rzodkiewkę.", "Słonecznik."],
  ["Antek znalazł mokrego ptaka pod krzakiem. Zawołał dorosłego.", "Kogo zawołał Antek?", "Antek zawołał dorosłego.", "Psa.", "Kolegę z opowieści."],
  ["Najpierw połóż zeszyt na ławce. Potem otwórz go na pierwszej stronie.", "Co zrobisz po położeniu zeszytu?", "Otworzę go na pierwszej stronie.", "Schowam go.", "Położę go jeszcze raz."],
  ["W opowieści o Stefku Burczymusze chłopiec przechwalał się odwagą, lecz przestraszył się małego zwierzęcia.", "Co robił Stefek na początku?", "Przechwalał się odwagą.", "Czytał książkę.", "Szukał psa."],
  ["W bajce Ignacego Krasickiego sprytny lis pochwalił kruka. Kruk otworzył dziób i upuścił ser.", "Co upuścił kruk?", "Kruk upuścił ser.", "Pióro.", "Chleb."],
  ["Iga zgubiła rękawiczkę. Basia znalazła ją obok ławki i oddała Idze.", "Gdzie była rękawiczka?", "Rękawiczka była obok ławki.", "W kieszeni.", "Na półce."],
  ["Na tablicy zapisano polecenie: połącz dwa koła i postaw kropkę pod trójkątem.", "Pod którą figurą ma być kropka?", "Kropka ma być pod trójkątem.", "Pod kołem.", "Pod kwadratem."],
  ["Zuzia poszła do biblioteki po książkę o pszczołach, bo chciała dowiedzieć się, skąd bierze się miód.", "Czego chciała się dowiedzieć Zuzia?", "Zuzia chciała wiedzieć, skąd bierze się miód.", "Jak zrobić karmnik.", "Gdzie jest park."],
  ["Bartek przygotował trzy szklanki. Jedną dał bratu, jedną siostrze, a ostatnią zostawił dla siebie.", "Dla kogo Bartek zostawił ostatnią szklankę?", "Bartek zostawił szklankę dla siebie.", "Dla brata.", "Dla siostry."]
];

function listeningPuzzles(size, hard) {
  return shuffledRounds(hard ? readingTexts : readingTexts.slice(0, 8), size).map(([text, prompt, answer, ...others]) => ({
    ...schoolQuiz(prompt, "Najpierw powiedz odpowiedź pełnym zdaniem, a potem ją wybierz.",
      answer, others, "Przykładowa odpowiedź: " + answer),
    speech: text
  }));
}

const numberNames = ["zero", "jeden", "dwa", "trzy", "cztery", "pięć", "sześć", "siedem", "osiem", "dziewięć", "dziesięć"];

function numberPuzzles(size, hard) {
  const maximum = hard ? 20 : 10;
  return shuffledRounds(["forward", "back", "digit", "compare", "sum", "subtract"], size).map(type => {
    const end = randomInt(3, maximum);
    const part = randomInt(1, end - 1);
    const near = value => [Math.max(0, value - 1), value + 1, value + 2];
    if (type === "digit") {
      const digit = randomInt(0, 10);
      const puzzle = numericPuzzle("Zapisz podaną liczbę cyframi.", numberNames[digit], digit,
        shuffled(numberNames.map((_, index) => index).filter(index => index !== digit)), "Zapis liczbowy: " + digit + ".");
      return { ...puzzle, typed: true };
    }
    if (type === "forward" || type === "back") {
      const n = randomInt(4, 20);
      const values = type === "forward" ? [n - 3, n - 2, n - 1] : [n, n - 1, n - 2];
      const answer = type === "forward" ? n : n - 3;
      return numericPuzzle("Uzupełnij liczenie " + (type === "forward" ? "w przód." : "wspak."),
        values.join(", ") + ", ?", answer, near(answer), "Kolejna liczba to " + answer + ".");
    }
    if (type === "compare") {
      const left = randomInt(2, maximum), right = randomInt(2, maximum);
      const sign = left === right ? "=" : left > right ? ">" : "<";
      return schoolQuiz("Porównaj liczebność zbiorów.", `A: ${"●".repeat(left)}   B: ${"●".repeat(right)}`,
        "A " + sign + " B", ["A < B", "A = B", "A > B"].filter(value => value !== "A " + sign + " B"),
        `Zbiór A ma ${left} elementów, a zbiór B ma ${right}.`);
    }
    const sum = type === "sum";
    const answer = sum ? end : end - part;
    const calculation = sum ? `${part} + ${end - part}` : `${end} − ${part}`;
    return numericPuzzle("Oblicz.", calculation, answer, near(answer), calculation + " = " + answer + ".");
  });
}

const shapeTasks = [
  [
    ["W którą stronę wskazuje strzałka?", "←", "W lewo", "W prawo", "W górę", "W dół"],
    ["W którą stronę wskazuje strzałka?", "→", "W prawo", "W lewo", "W górę", "W dół"],
    ["W którą stronę wskazuje strzałka?", "↑", "W górę", "W dół", "W lewo", "W prawo"],
    ["W którą stronę wskazuje strzałka?", "↓", "W dół", "W górę", "W lewo", "W prawo"],
    ["Co jest po prawej stronie trójkąta?", "○ △ □", "Kwadrat", "Koło", "Trójkąt", "Prostokąt"]
  ],
  [
    ["Nazwij figurę.", "○", "Koło", "Kwadrat", "Prostokąt", "Trójkąt"],
    ["Nazwij figurę.", "□", "Kwadrat", "Koło", "Trójkąt", "Owal"],
    ["Nazwij figurę.", "▭", "Prostokąt", "Trójkąt", "Koło", "Owal"],
    ["Nazwij figurę.", "△", "Trójkąt", "Kwadrat", "Prostokąt", "Koło"],
    ["Która figura ma trzy boki?", "○   □   ▭   △", "Trójkąt", "Kwadrat", "Prostokąt", "Koło"]
  ],
  [
    ["Uzupełnij prawą stronę, aby była lustrzanym odbiciem lewej.", "○ △ | ?", "△ ○", "○ △", "△ △", "○ ○"],
    ["Uzupełnij prawą stronę, aby była lustrzanym odbiciem lewej.", "□ ○ | ?", "○ □", "□ ○", "□ □", "○ ○"],
    ["Uzupełnij prawą stronę, aby była lustrzanym odbiciem lewej.", "○ □ △ | ?", "△ □ ○", "○ □ △", "△ ○ □", "□ △ ○"],
    ["Który znak ma równe lewą i prawą połowę jak w lustrze?", "", "○", "↗", "↘", "→"],
    ["Która para strzałek jest symetryczna względem pionowej kreski?", "", "← | →", "← | ←", "→ | →", "← | ↑"]
  ]
];

const clockFaces = ["🕛", "🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚"];
const weekdays = ["poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota", "niedziela"];
const months = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"];

function measurementPuzzles(size, hard) {
  return shuffledRounds(["ruler", "weight", "money", "hour", "weekday", "month"], size).map(type => {
    const n = randomInt(2, 10);
    if (type === "ruler") {
      const start = hard ? randomInt(1, n - 1) : 0;
      const length = n - start;
      return {
        ...numericPuzzle("Zmierz czerwony odcinek linijką. Ile ma centymetrów?", "", length,
          [n, length + 1, length + 2], `Odcinek ma ${length} cm. Odejmij ${start} cm od ${n} cm.`),
        ruler: [start, n]
      };
    }
    if (type === "weight") {
      const other = hard ? randomInt(1, n - 1) : 1;
      const lighter = hard && n % 2 === 0;
      return schoolQuiz(lighter ? "Co waży mniej?" : "Co waży więcej?", `Plecak: ${n} kg. Torba: ${other} kg.`,
        lighter ? "Torba" : "Plecak", [lighter ? "Plecak" : "Torba", "Ważą tyle samo"], `${n} kg to więcej niż ${other} kg.`);
    }
    if (type === "money") {
      const coins = shuffled([[1, 1], [1, 2], [2, 2], [5, 1], [5, 2], [5, 5], [2, 2, 5]])[0];
      const total = coins.reduce((sum, value) => sum + value, 0);
      return numericPuzzle("Ile złotych masz razem?", coins.map(value => value + " zł").join(" + "), total,
        [total - 1, total + 1, total + 2], "Razem: " + total + " zł.");
    }
    if (type === "hour") {
      const hour = randomInt(1, 12);
      const format = value => String(value).padStart(2, "0") + ":00";
      return schoolQuiz("Którą pełną godzinę pokazuje zegar?", clockFaces[hour % 12], format(hour),
        shuffled(Array.from({ length: 12 }, (_, index) => index + 1).filter(value => value !== hour)).slice(0, 3).map(format),
        "Długa wskazówka jest na 12, a krótka pokazuje " + hour + ".");
    }
    const names = type === "weekday" ? weekdays : months;
    const index = randomInt(0, names.length - 1);
    const step = hard && index % 2 === 0 ? -1 : 1;
    const answer = names[(index + step + names.length) % names.length];
    const topic = type === "weekday" ? "dzień tygodnia" : "miesiąc";
    return schoolQuiz(`Jaki ${topic} jest ${step === 1 ? "po" : "przed"} podanym?`, names[index], answer,
      shuffled(names.filter(value => value !== answer)).slice(0, 3), "Poprawna odpowiedź: " + answer + ".");
  });
}

const natureTasks = [
  [
    ["Które zwierzę zbiera żołędzie i często skacze po drzewach?", "", "Wiewiórka", "Żaba", "Bocian", "Kret"],
    ["Które zwierzę można spotkać w lesie?", "", "Sarna", "Delfin", "Rekin", "Wieloryb"],
    ["Które zwierzę ma kolce?", "", "Jeż", "Wróbel", "Sowa", "Wiewiórka"],
    ["Na którym drzewie rosną żołędzie?", "", "Na dębie", "Na brzozie", "Na sośnie", "Na jabłoni"],
    ["Którą roślinę często uprawia się w ogrodzie warzywnym?", "", "Marchew", "Dąb", "Świerk", "Sosnę"],
    ["Co często można zobaczyć na stawie w parku?", "", "Kaczkę", "Rekina", "Delfina", "Fokę"],
    ["Kto zapyla wiele kwiatów w ogrodzie?", "", "Pszczoła", "Kret", "Jeż", "Zając"]
  ],
  [
    ["Która pora roku następuje po zimie?", "", "Wiosna", "Jesień", "Zima", "Lato"],
    ["Kiedy drzewa liściaste zwykle zrzucają najwięcej liści?", "", "Jesienią", "Wiosną", "Latem", "W środku zimy"],
    ["W którą porę roku przypada lipiec w Polsce?", "", "Lato", "Zima", "Jesień", "Wiosna"],
    ["Czym mierzymy temperaturę powietrza?", "", "Termometrem", "Linijką", "Wagą", "Zegarem"],
    ["Który znak pasuje do deszczowej pogody?", "", "🌧️", "☀️", "❄️", "🌙"],
    ["Co widzisz, gdy krople wody spadają z chmur?", "", "Deszcz", "Wiatr", "Cień", "Mróz"]
  ],
  [
    ["Gdzie wyrzucisz czystą gazetę?", "", "Do pojemnika na papier", "Do pojemnika na szkło", "Do pojemnika na bioodpady", "Do pojemnika na metale i tworzywa"],
    ["Gdzie wyrzucisz pustą plastikową butelkę bez kaucji?", "", "Do żółtego pojemnika", "Do niebieskiego pojemnika", "Do zielonego pojemnika", "Do brązowego pojemnika"],
    ["Do którego pojemnika pasuje pusty szklany słoik bez nakrętki?", "", "Do pojemnika na szkło", "Do pojemnika na papier", "Do pojemnika na bioodpady", "Do pojemnika na metale i tworzywa"],
    ["Co zrobić ze swoim papierkiem podczas spaceru w lesie?", "", "Zabrać go do kosza", "Zostawić na ścieżce", "Włożyć pod kamień", "Rzucić do strumienia"],
    ["Jak oszczędzasz wodę podczas mycia zębów?", "", "Zakręcam kran na czas szczotkowania", "Odkręcam kran mocniej", "Napełniam wannę", "Zostawiam otwarty kran"]
  ]
];

const safetyTasks = [
  [
    ["Pod jaki wspólny numer dzwonisz w nagłym zagrożeniu w Polsce?", "", "112", "123", "110", "211"],
    ["Kiedy można zadzwonić pod 112?", "", "Gdy ktoś potrzebuje pilnej pomocy", "Dla żartu", "Żeby zamówić jedzenie", "Żeby zapytać o godzinę"],
    ["Co warto powiedzieć dyspozytorowi na początku rozmowy?", "", "Gdzie i co się stało", "Jaki mam ulubiony kolor", "Jaka muzyka gra w radiu", "Co jadłem na śniadanie"],
    ["Co robisz po połączeniu z numerem 112?", "", "Spokojnie odpowiadam na pytania", "Od razu się rozłączam", "Udaję, że to żart", "Przekazuję telefon przypadkowej osobie"]
  ],
  [
    ["Jaki napis jest na czerwonym znaku w kształcie ośmiokąta?", "", "STOP", "START", "META", "PARK"],
    ["Co oznacza niebieski znak z białym trójkątem i rysunkiem pieszego na pasach?", "", "Przejście dla pieszych", "Autostradę", "Plac zabaw", "Parking"],
    ["Co oznacza czerwone światło dla pieszego?", "", "Czekaj", "Przechodź", "Biegnij", "Idź tylko wtedy, gdy pada"],
    ["Co oznacza znak z rowerem na niebieskim kole?", "", "Drogę dla rowerów", "Przejście dla pieszych", "Szkołę", "Przystanek tramwajowy"],
    ["Co oznacza biały poziomy pasek na czerwonym kole?", "", "Zakaz wjazdu", "Parking", "Drogę jednokierunkową", "Przystanek"]
  ],
  [
    ["Gdzie najlepiej przejść przez jezdnię?", "", "Na przejściu dla pieszych", "Między zaparkowanymi autami", "Na środku zakrętu", "W miejscu zasłoniętym krzakami"],
    ["Jak patrzysz przed przejściem przez zwykłą jezdnię dwukierunkową?", "", "W lewo, w prawo i znów w lewo", "Tylko w lewo", "Tylko za siebie", "Tylko przed siebie"],
    ["Co pomaga kierowcy zauważyć pieszego po zmroku?", "", "Element odblaskowy", "Wyłączona latarka w kieszeni", "Ciemny plecak bez odblasku", "Czarne rękawiczki"],
    ["Co zrobić z telefonem przed przejściem przez jezdnię?", "", "Schować go i obserwować drogę", "Patrzeć w ekran", "Zacząć nagrywać", "Pisać wiadomość podczas przechodzenia"],
    ["Zapaliło się zielone światło dla pieszych. Co robisz przed wejściem?", "", "Rozglądam się i upewniam, że można przejść", "Od razu wybiegam na jezdnię", "Patrzę tylko w telefon", "Zamykam oczy"]
  ]
];

const communityTasks = [
  [
    ["Koleżanka odpowiada na pytanie. Co robisz?", "", "Słucham i czekam na swoją kolej", "Przerywam jej", "Krzyczę odpowiedź", "Odwracam się i hałasuję"],
    ["Jak zachęcić nową osobę do wspólnej zabawy?", "", "Zapytać, czy chce dołączyć", "Ukryć przed nią zabawki", "Śmiać się z niej", "Zabronić jej podejść"],
    ["Co możesz zrobić, gdy popełnisz błąd i komuś sprawisz przykrość?", "", "Przeprosić i spróbować naprawić sytuację", "Obwinić kolegę", "Wyśmiać tę osobę", "Udawać, że to jej wina"],
    ["Macie w grupie kilka zadań. Jak zacząć?", "", "Ustalić, kto co zrobi", "Zabrać wszystkie przybory", "Każdy robi wszystko naraz", "Jedna osoba decyduje bez rozmowy"]
  ],
  [
    ["Jak możesz pomóc rodzinie po wspólnym posiłku?", "", "Odnieść swój talerz", "Zostawić bałagan", "Schować sztućce pod stołem", "Rozlać wodę"],
    ["Co robi opiekun, gdy dziecko potrzebuje pomocy?", "", "Wspiera je i dba o nie", "Udaje, że nic się nie stało", "Chowa potrzebne rzeczy", "Zawsze je wyśmiewa"],
    ["Do kogo możesz się zwrócić, gdy coś Cię martwi?", "", "Do zaufanego dorosłego", "Tylko do nieznajomego w sieci", "Do nikogo przez cały czas", "Do przypadkowego kierowcy"],
    ["Co pomaga rozwiązać spór w domu?", "", "Wysłuchanie drugiej osoby", "Krzyczenie coraz głośniej", "Chowanie cudzych rzeczy", "Obrażanie drugiej osoby"]
  ],
  [
    ["Jakie kolory ma polska flaga od góry?", "", "Biały, potem czerwony", "Czerwony, potem biały", "Biały, potem niebieski", "Żółty, potem czerwony"],
    ["Co przedstawia godło Polski?", "", "Białego orła w koronie na czerwonym tle", "Czarnego bociana na białym tle", "Czerwonego lwa na złotym tle", "Białego niedźwiedzia na niebieskim tle"],
    ["Jak nazywa się hymn Polski?", "", "Mazurek Dąbrowskiego", "Panie Janie", "Sto lat", "Hej, sokoły"],
    ["Jak zaczyna się hymn Polski?", "", "Jeszcze Polska nie zginęła", "Wlazł kotek na płotek", "Pada śnieg", "Była sobie żabka mała"],
    ["Który zestaw przedstawia polskie symbole narodowe?", "", "Biało-czerwona flaga, godło i hymn", "Mapa, zegar i kompas", "Piłka, rower i łyżwy", "Las, rzeka i góry"]
  ]
];

const copyWords = ["mama", "dom", "sowa", "mapa", "Ola ma kota.", "Tata czyta.", "To jest dom.",
  "Ania ma psa.", "Kuba lubi las.", "Pies pije wodę.", "Ola rysuje mapę.", "Kotek śpi.",
  "Rano pada deszcz.", "Pola ma zielony zeszyt.", "W ogrodzie rośnie fasola."];

function playWriting(hard, activity) {
  const panel = get("arcade");
  panel.classList.add("writing-panel");
  const total = levelSize(get("difficulty").value);
  const letters = shuffled(polishLetters.flatMap(letter => [letter, letter.toLowerCase()]));
  const words = shuffled(copyWords);
  const [gameId, tasks] = activity || ["writing", hard
    ? [...letters.slice(0, 10).map(text => ["free", text]),
       ...words.slice(0, 5).map(text => ["copy", text]),
       ...shuffledRounds(copyWords, 15).map(text => ["memory", text])]
    : [...letters.slice(0, 10).map(text => ["trace", text]),
       ...letters.slice(10, 15).map(text => ["free", text]),
       ...words.slice(0, 5).map(text => ["copy", text])]];
  let index = 0;
  let completed = false;

  function accept(message) {
    if (completed) return;
    completed = true;
    if (index + 1 === total) {
      finishArcade(gameId, message + " Wszystkie zadania ukończone.");
      return;
    }
    get("feedback").textContent = message;
    advance.textContent = "Następna runda";
    advance.hidden = false;
    advance.onclick = () => {
      index++;
      show();
      get("prompt").focus();
    };
    advance.focus();
  }

  function show() {
    completed = false;
    advance.hidden = true;
    get("feedback").textContent = "";
    get("progress").textContent = `Runda ${index + 1} z ${total}`;
    const [mode, text] = tasks[index];
    if (mode === "composition") {
      renderComposition(panel, text, hard ? 70 : 45, accept);
      return;
    }
    const model = document.createElement("p");
    model.className = "writing-model";
    model.textContent = text;
    if (mode === "trace" || mode === "free") {
      get("prompt").textContent = mode === "trace" ? "Napisz literę po jasnym śladzie." : "Napisz literę samodzielnie w liniaturze.";
      const guide = document.createElement("div");
      guide.className = "writing-paper";
      const shadow = document.createElement("span");
      shadow.textContent = mode === "trace" ? text : "";
      shadow.setAttribute("aria-hidden", "true");
      const canvas = document.createElement("canvas");
      canvas.width = 720;
      canvas.height = 240;
      canvas.setAttribute("aria-label", "Liniatura do przećwiczenia litery " + text);
      guide.append(shadow, canvas);
      const context = canvas.getContext("2d");
      context.strokeStyle = "#392560";
      context.fillStyle = "#392560";
      context.lineWidth = 6;
      context.lineCap = "round";
      let pointer = null;
      let marked = false;
      const clean = document.createElement("button");
      clean.className = "outline";
      clean.textContent = "Wyczyść";
      const done = document.createElement("button");
      done.className = "primary";
      done.textContent = "Zapis gotowy";
      done.disabled = true;
      const actions = document.createElement("div");
      actions.className = "writing-actions";
      actions.append(clean, done);
      function point(event) {
        const bounds = canvas.getBoundingClientRect();
        return [(event.clientX - bounds.left) * canvas.width / bounds.width,
          (event.clientY - bounds.top) * canvas.height / bounds.height];
      }
      canvas.onpointerdown = event => {
        if (completed || pointer !== null) return;
        pointer = event.pointerId;
        canvas.setPointerCapture(pointer);
        const [x, y] = point(event);
        context.beginPath();
        context.arc(x, y, 3, 0, Math.PI * 2);
        context.fill();
        context.beginPath();
        context.moveTo(x, y);
      };
      canvas.onpointermove = event => {
        if (event.pointerId !== pointer) return;
        context.lineTo(...point(event));
        context.stroke();
        marked = true;
        done.disabled = false;
      };
      canvas.onpointerup = canvas.onpointercancel = event => {
        if (event.pointerId === pointer) pointer = null;
      };
      clean.onclick = () => {
        if (completed) return;
        context.clearRect(0, 0, canvas.width, canvas.height);
        marked = false;
        done.disabled = true;
      };
      done.onclick = () => {
        if (!marked) return;
        clean.disabled = done.disabled = true;
        accept("Porównaj swój zapis z wzorem.");
      };
      panel.replaceChildren(model, guide, actions);
      return;
    }

    get("prompt").textContent = mode === "copy"
      ? "Przepisz wyraz lub zdanie. Zwróć uwagę na wielkie litery i kropkę."
      : mode === "dictation" ? "Odsłuchaj zdanie i zapisz je ze słuchu."
        : "Przeczytaj wzór, ukryj go i zapisz tekst z pamięci.";
    const form = document.createElement("form");
    form.className = "writing-actions";
    const input = document.createElement("input");
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("aria-label", "Twój zapis");
    input.required = true;
    input.disabled = mode === "memory";
    const check = document.createElement("button");
    check.className = "primary";
    check.textContent = "Sprawdź";
    check.disabled = input.disabled;
    form.append(input, check);
    const hide = document.createElement("button");
    hide.className = "outline";
    hide.textContent = "Ukryj wzór";
    hide.hidden = mode !== "memory";
    hide.onclick = () => {
      model.hidden = hide.hidden = true;
      input.disabled = check.disabled = false;
      input.focus();
    };
    form.onsubmit = event => {
      event.preventDefault();
      if (completed || input.disabled) return;
      if (input.value.trim().normalize("NFC") !== text) {
        get("feedback").textContent = "Sprawdź litery, odstępy i znaki. Spróbuj jeszcze raz.";
        return;
      }
      model.hidden = false;
      input.disabled = check.disabled = true;
      accept("Brawo! Zapis jest poprawny.");
    };
    if (mode === "dictation") {
      model.hidden = true;
      const audio = document.createElement("button");
      audio.className = "outline";
      audio.type = "button";
      audio.textContent = "Odsłuchaj zdanie";
      audio.hidden = !("speechSynthesis" in window);
      audio.onclick = () => say(text);
      const reveal = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "Pokaż tekst zamiast odsłuchu";
      const transcript = document.createElement("p");
      transcript.textContent = text;
      reveal.append(summary, transcript);
      panel.replaceChildren(model, audio, reveal, form);
    } else {
      panel.replaceChildren(model, hide, form);
    }
  }

  show();
}


function showRuler(range) {
  const panel = get("ruler");
  panel.hidden = !range;
  if (!range) return;
  const [start, end] = range;
  const line = document.createElement("span");
  line.className = "ruler-line";
  line.style.left = `${start * 10}%`;
  line.style.width = `${(end - start) * 10}%`;
  const scale = document.createElement("div");
  scale.className = "ruler-scale";
  for (let tick = 0; tick <= 10; tick++) {
    const label = document.createElement("span");
    label.textContent = tick;
    label.style.left = `${tick * 10}%`;
    scale.append(label);
  }
  panel.setAttribute("aria-label", `Linijka. Czerwony odcinek od ${start} do ${end} centymetrów.`);
  panel.replaceChildren(line, scale);
}
