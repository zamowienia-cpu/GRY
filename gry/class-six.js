"use strict";

const classSixQuizModes = ["texts6", "integers6", "scale6", "history6", "animals6", "earth6", "europe6",
  "english6", "informatics6", "health6"];
schoolQuizModes.push(...classSixQuizModes);
Object.assign(puzzleGenerators, {
  texts6: sixthReading,
  integers6: sixthIntegers,
  scale6: sixthScale,
  history6: (size, hard) => fourthBank(sixthHistory, size, hard),
  animals6: (size, hard) => fourthBank(sixthAnimals, size, hard),
  earth6: sixthEarth,
  europe6: sixthEurope,
  english6: sixthEnglish,
  informatics6: sixthInformatics,
  health6: (size, hard) => fourthBank(sixthHealth, size, hard)
});
arcadeGames.writing6 = hard => playWriting(hard, ["writing6", sixthWriting(hard)]);

const sixthTexts = [
  ["W piątek uczniowie chcieli sprawdzić, czy przy szkole jest więcej ptaków przed lekcjami czy po nich. Przez dziesięć minut obserwowali ten sam fragment ogrodu. Rano naliczyli osiem ptaków, a po południu pięć. Hania zaproponowała powtórzenie obserwacji w następnych dniach, ponieważ w piątek po południu padało.", [
    ["Dlaczego Hania zaproponowała powtórzenie obserwacji?", "Warunki pogodowe mogły wpłynąć na wynik.", "Uczniowie zapomnieli policzyć ptaki rano.", "Rano nie wolno wchodzić do ogrodu.", "Chciała zmienić miejsce obserwacji."],
    ["Które zdanie jest informacją z tekstu?", "Rano naliczono osiem ptaków.", "W ogrodzie zawsze jest osiem ptaków.", "Ptaki nie znoszą szkoły.", "Po południu nigdy nie pada."],
    ["Co utrzymano bez zmian podczas porównania?", "Czas obserwacji i fragment ogrodu.", "Liczbę zauważonych ptaków.", "Pogodę.", "Porę dnia."]]],
  ["Kiedy ostatni prom odpłynął, na przystani zostałem sam. Słuchałem, jak liny uderzają o drewniany pomost. Po chwili pojawiła się w oddali mała łódź. Sterniczka pomachała do mnie, ale minęła przystań i popłynęła dalej. Wtedy zauważyłem, że w budynku wciąż pali się światło.", [
    ["Jak wypowiada się narrator?", "W pierwszej osobie.", "W drugiej osobie.", "Wyłącznie przez dialog.", "Tylko w formie poleceń."],
    ["Które zdarzenie nastąpiło najpóźniej?", "Narrator zauważył światło w budynku.", "Odpłynął prom.", "Pojawiła się łódź.", "Sterniczka pomachała."],
    ["Który szczegół odwołuje się do słuchu?", "Liny uderzają o pomost.", "W budynku pali się światło.", "Łódź jest w oddali.", "Sterniczka macha ręką."]]],
  ["Ogłoszenie: w sobotę od 11.00 do 14.00 na dziedzińcu szkoły odbędzie się wymiana gier planszowych. Przynieś kompletną grę i opisz ją na kartce. Możesz oglądać gry bez udziału w wymianie. Jeśli spadnie deszcz, wydarzenie przeniesiemy do sali gimnastycznej.", [
    ["Jaki jest cel ogłoszenia?", "Poinformować o zasadach i miejscu wymiany.", "Opowiedzieć historię jednej gry.", "Uzasadnić zakup nowych gier.", "Wytłumaczyć działanie deszczu."],
    ["Co się zmieni, jeśli spadnie deszcz?", "Miejsce wydarzenia.", "Godzina rozpoczęcia.", "Dzień wydarzenia.", "Wymaganie kompletności gry."],
    ["Czy można oglądać gry bez oddawania własnej?", "Tak, oglądanie nie wymaga udziału w wymianie.", "Nie, oglądanie jest zakazane.", "Tak, ale tylko po 14.00.", "Ogłoszenie tego nie rozstrzyga."]]],
  ["„Miasto obudziło się przed świtem. / Na mokrym chodniku drżały gwiazdy. / Konduktor zgasił małą latarnię, / a pierwszy tramwaj przeciął ciszę.”", [
    ["Gdzie narrator widzi odbicie gwiazd?", "Na mokrym chodniku.", "Na dachu tramwaju.", "Na szybie kabiny.", "Na krawędzi latarni."],
    ["Który fragment przypisuje miastu ludzką czynność?", "„Miasto obudziło się”", "„Na mokrym chodniku”", "„małą latarnię”", "„przed świtem”"],
    ["Co w wierszu przerwało ciszę?", "Pierwszy tramwaj.", "Deszcz.", "Rozmowa konduktorów.", "Spadająca gwiazda."]]],
  ["Maja nie wygrała konkursu na projekt. Zamiast schować model, zapytała jurorów, dlaczego jego podstawa przechyla się pod obciążeniem. Następnego dnia zapisała trzy uwagi w zeszycie, wzmocniła podstawę i ponownie sprawdziła model. Tym razem most utrzymał wszystkie odważniki.", [
    ["Która cecha Mai jest najlepiej widoczna?", "Wytrwałość.", "Obojętność.", "Pośpiech.", "Brak ciekawości."],
    ["Co pomogło poprawić model?", "Uwagi jurorów i powtórzenie próby.", "Schowanie modelu do szafy.", "Zmiana nazwy konkursu.", "Zmniejszenie liczby pytań."],
    ["Który tytuł najlepiej oddaje sens tekstu?", "Druga próba", "Tajemnica odważników", "Konkurs bez zasad", "Wycieczka po moście"]]],
  ["W dzienniku podróży zapisano: «W środę dotarliśmy do miasta po zmroku. Z wieży zobaczyliśmy rzekę i stare mury. Rano ruszyliśmy na targ, gdzie kupiec opowiedział nam o drodze przez przełęcz. Jutro sprawdzimy jego wskazówki na mapie.»", [
    ["Który fragment wskazuje na formę dziennika?", "Zapis kolejnych dni i doświadczeń podróżnych.", "Urzędowy zakaz wchodzenia na mury.", "Dokładna cena biletów.", "Definicja przełęczy."],
    ["Kto opowiedział o drodze przez przełęcz?", "Kupiec.", "Strażnik wieży.", "Podróżnik z pomostu.", "Kartograf."],
    ["Co podróżni zaplanowali na następny dzień?", "Sprawdzenie wskazówek na mapie.", "Powrót wieczorem na targ.", "Naprawę murów.", "Wejście na wieżę po zmroku."]]]
];

function sixthReading(size, hard) {
  const bank = sixthTexts.flatMap(([text, tasks]) => tasks.map(task => ({ text, task })));
  return shuffledRounds(bank, size).map(({ text, task: [prompt, answer, ...other] }) => ({
    ...schoolQuiz(prompt, "Przeczytaj lub odsłuchaj tekst, a potem znajdź podstawę odpowiedzi.", answer,
      shuffled(other).slice(0, hard ? 3 : 2), "Poprawna odpowiedź: " + answer),
    speech: text,
    openText: true
  }));
}

const sixthWritingTopics = [
  {
    title: "Napisz opis przeżyć.",
    points: ["Podaj sytuację i nazwij uczucia bohatera.", "Pokaż je też przez zachowanie albo reakcję ciała.", "Zakończ krótką refleksją."],
    prompts: [
      ["Opisz przeżycia przed debiutem na szkolnej scenie.", "Przed występem czułam napięcie. Ściskałam kartkę tak mocno, że się pogniotła. Gdy zobaczyłam uśmiech koleżanki, odetchnęłam i zaczęłam mówić. Po zejściu ze sceny poczułam ulgę."],
      ["Opisz uczucia po odczytaniu nieoczekiwanej wiadomości.", "Na widok wiadomości najpierw zamarłem. Kiedy zrozumiałem, że zaproszono mnie na wystawę, poczułem radość i pobiegłem powiedzieć o tym domownikom. Dopiero wieczorem pojąłem, jak wiele dla mnie znaczyła."],
      ["Opisz, co czuje bohater, który pomylił drogę na wycieczce.", "Kiedy znaki szlaku zniknęły, bohater poczuł niepokój. Zatrzymał się, odetchnął spokojnie i poprosił opiekuna o pomoc. Gdy wrócili na szlak, zrozumiał, że warto wcześniej pytać o drogę."]
    ]
  },
  {
    title: "Napisz opowiadanie twórcze.",
    points: ["Zacznij od bohatera i miejsca.", "Wprowadź problem, działanie i rozwiązanie.", "Dodaj dialog lub opis, który posuwa akcję do przodu."],
    prompts: [
      ["Bohater odkrywa, że zapis na mapie zmienia się o północy.", "O północy na mapie Antka zniknęła stara ścieżka. – Zobacz, pojawił się most – powiedziała Iga. Rano sprawdzili miejsce i odkryli skrzynkę z listem do dawnych mieszkańców. Oddali go do muzeum."],
      ["W klasie zepsuł się zegar tuż przed prezentacją.", "Kiedy wybiła dziesiąta, wskazówki stanęły. – Ustalmy kolejność bez zegara – zaproponował Kuba. Klasa podzieliła czas według liczby slajdów. Wszystkie grupy zdążyły wystąpić."],
      ["Dokończ historię o liście znalezionym w książce.", "Hania znalazła w książce list sprzed lat. Najpierw chciała go zatrzymać, lecz bibliotekarka zauważyła, że podpis należy do dawnej czytelniczki. Wspólnie wysłały jej kopię. Tydzień później przyszła odpowiedź."]
    ]
  },
  {
    title: "Napisz sprawozdanie lub tekst użytkowy.",
    points: ["Podaj temat, czas, miejsce i uczestników.", "W sprawozdaniu uporządkuj zdarzenia. W ogłoszeniu podaj potrzebne informacje.", "Oddziel opis faktów od własnej oceny."],
    prompts: [
      ["Napisz sprawozdanie z klasowej obserwacji ptaków.", "W środę klasa VI obserwowała ptaki w szkolnym ogrodzie. Najpierw podzieliliśmy się na zespoły, potem zapisaliśmy wyniki. Na lekcji porównaliśmy nasze zapisy. Moim zdaniem warto powtórzyć obserwację latem."],
      ["Napisz ogłoszenie o wymianie książek.", "Klasa VI zaprasza na wymianę książek w czwartek o 12.30 w bibliotece szkolnej. Przynieś jedną książkę w dobrym stanie i podpisz ją na kartce. Informacji udziela samorząd uczniowski."],
      ["Napisz sprawozdanie z wycieczki do muzeum.", "We wtorek klasa VI odwiedziła muzeum miejskie. Na początku przewodniczka pokazała źródła dotyczące miasta. Potem tworzyliśmy krótką oś czasu. Najciekawsza była dla mnie wystawa starych map."]
    ]
  }
];

function sixthWriting(hard) {
  const tasks = sixthWritingTopics.flatMap(topic => topic.prompts.map(([prompt, model]) => ({ topic, prompt, model })));
  return shuffledRounds(tasks, hard ? 30 : 20).map(task => ["composition", task]);
}

function sixthIntegers(size, hard) {
  return shuffledRounds(["temperature","operation","distance","opposite","compare","mixed"], size).map(type => {
    const a = randomInt(2, hard ? 29 : 14), b = randomInt(1, hard ? 24 : 10);
    switch (type) {
      case "temperature":
        return classThreeNumber("Jaka jest temperatura po zmianie?", `Było −${a}°C, potem temperatura wzrosła o ${b}°C.`,
          b-a, `−${a} + ${b} = ${b-a}.`);
      case "operation": {
        const subtract = hard && a % 2 === 0;
        return classThreeNumber("Oblicz działanie.", subtract ? `−${a} − (−${b})` : `−${a} + (−${b})`,
          subtract ? b-a : -a-b, subtract ? "Odjęcie liczby ujemnej oznacza dodanie jej liczby przeciwnej." : "Dodaj moduły i pozostaw znak minus.");
      }
      case "distance": {
        const negative = hard && a>b;
        return classThreeNumber("Jaka jest odległość między punktami na osi?", negative ? `−${a} i −${b}` : `−${a} i ${b}`,
          negative ? a-b : a+b, "Od większej liczby odejmij mniejszą. Odległość nie ma znaku minus.");
      }
      case "opposite":
        return classThreeNumber("Wskaż liczbę przeciwną.", hard && a % 2 ? String(a) : "−" + a,
          hard && a % 2 ? -a : a, "Liczby przeciwne są po różnych stronach zera w tej samej odległości od niego.");
      case "compare": {
        const sign = a===b ? "=" : a<b ? ">" : "<";
        return schoolQuiz("Wstaw właściwy znak.", `−${a} ? −${b}`, sign, ["=","<",">"].filter(value=>value!==sign),
          "Po lewej stronie zera liczby maleją, gdy oddalają się od zera.");
      }
      default: {
        const result = b * a - a;
        return classThreeNumber("Zachowaj kolejność działań.", `${b} × ${a} − ${a}`, result,
          `Najpierw ${b} × ${a} = ${b*a}, a potem odejmij ${a}.`);
      }
    }
  });
}

function sixthScale(size, hard) {
  return shuffledRounds(["scale","area","volume","angle","percent"], size).map(type => {
    const a = randomInt(2,hard ? 15 : 9), b = randomInt(2,hard ? 12 : 7);
    switch (type) {
      case "scale": {
        const step = (hard ? 25000 : 10000) * b;
        return classThreeNumber("Ile metrów w terenie przedstawia odcinek?", `Na mapie: ${a} cm. Skala 1 : ${step}.`,
          a*step/100, `W terenie to ${a*step} cm. Podziel przez 100, żeby otrzymać metry.`);
      }
      case "area":
        return classThreeNumber("Jakie pole ma równoległobok w cm²?", `Podstawa ${a} cm, odpowiadająca jej wysokość ${b} cm.`,
          a*b, `Podstawa × wysokość = ${a} × ${b}.`);
      case "volume": {
        const c=randomInt(2,8);
        return classThreeNumber("Jaka jest objętość w cm³?", `Prostopadłościan: ${a} cm × ${b} cm × ${c} cm.`,
          a*b*c, `Pomnóż długości trzech krawędzi: ${a} × ${b} × ${c}.`);
      }
      case "angle": {
        const angle = 5 * (a + b);
        return classThreeNumber("Jaką miarę ma kąt przyległy?", angle + "°", 180-angle, "Suma miar kątów przyległych wynosi 180°.");
      }
      default: {
        const percent = (hard ? [10,25,50,75] : [10,25,50])[randomInt(0, hard ? 3 : 2)];
        const whole = a*20;
        return classThreeNumber("Oblicz procent liczby.", `${percent}% z ${whole}`, whole*percent/100,
          `${percent}% to ${percent}/100. Pomnóż ${whole} przez ten ułamek.`);
      }
    }
  });
}

const sixthHistory = [
  ["Co ułatwiało europejskim żeglarzom odbywanie dalekich wypraw?", "", "Rozwój narzędzi nawigacyjnych i żeglugi", "Mapy, kompas i statki przystosowane do żeglugi oceanicznej pomagały pokonywać długie trasy.", "Budowanie nowych dróg lądowych na oceanie", "Wyłącznie zmiany w rolnictwie", "Ograniczenie użycia map"],
  ["Która podróż doprowadziła do dotarcia wyprawy Kolumba do Karaibów?", "", "Wyprawa z 1492 r.", "W 1492 r. wyprawa Kolumba dotarła na wyspy Karaibów.", "Wyprawa z 1569 r.", "Wyprawa z 1655 r.", "Wyprawa z 1791 r."],
  ["Co opisuje renesans?", "", "Wzrost zainteresowania kulturą antyczną i możliwościami człowieka.", "Twórcy renesansu czerpali z dorobku starożytnej Grecji i Rzymu.", "Początek kolei parowej.", "Odrzucenie sztuki antycznej.", "Wynalezienie radia."],
  ["Która postać zapoczątkowała reformację w XVI w.?", "", "Marcin Luter", "Wystąpienie Lutra w 1517 r. jest jedną z umownych dat początku reformacji.", "Ludwik XIV", "Tadeusz Kościuszko", "Stanisław August Poniatowski"],
  ["Jak nazywała się unia z 1569 roku?", "", "Unia lubelska", "Polska i Litwa utworzyły Rzeczpospolitą Obojga Narodów.", "Unia w Krewie", "Unia w Horodle", "Unia w Kiejdanach"],
  ["Co wyrażała konfederacja warszawska z 1573 r.?", "", "Zobowiązanie do zachowania pokoju między różniącymi się w wierze.", "Akt miał chronić pokój wyznaniowy w wielowyznaniowej Rzeczypospolitej.", "Nakaz zmiany religii przez wszystkich.", "Zgodę na rozbiór państwa.", "Zniesienie wolnej elekcji."],
  ["Co oznaczała wolna elekcja?", "", "Wybór króla przez szlachtę.", "Po wygaśnięciu dynastii Jagiellonów król był wybierany w elekcji.", "Dziedziczenie władzy przez najstarszego syna.", "Wybór wyłącznie przez duchownych.", "Losowanie króla przez obce państwa."],
  ["Z którym państwem łączy się potop z lat 1655–1660?", "", "Ze Szwecją", "Potop szwedzki spowodował znaczne zniszczenia w Rzeczypospolitej.", "Z Francją", "Z Hiszpanią", "Z Portugalią"],
  ["Który styl kojarzy się z bogatą dekoracją i dynamicznymi formami w XVII wieku?", "", "Barok", "Barok często wykorzystywał przepych, kontrast i wrażenie ruchu.", "Klasycyzm", "Romantyzm", "Konstruktywizm"],
  ["Jaką zasadę szczególnie podkreślali twórcy oświecenia?", "", "Znaczenie rozumu, wiedzy i edukacji.", "Oświecenie sprzyjało reformom i dyskusji o prawach oraz ustroju.", "Zakaz prowadzenia obserwacji.", "Całkowite odrzucenie badań.", "Zastąpienie szkół sądami."],
  ["Która instytucja, powołana w 1773 roku, zajęła się reformą szkolnictwa?", "", "Komisja Edukacji Narodowej", "Komisja organizowała i reformowała szkoły.", "Sejm Wielki", "Konfederacja warszawska", "Rada Regencyjna"],
  ["Kiedy uchwalono Konstytucję 3 maja?", "", "W 1791 r.", "Konstytucja z 1791 r. wprowadzała reformy ustroju Rzeczypospolitej.", "W 1772 r.", "W 1795 r.", "W 1918 r."],
  ["W którym roku rozpoczęło się powstanie kościuszkowskie?", "", "W 1794 r.", "Powstanie było próbą ocalenia państwa przed ostatecznym rozbiorem.", "W 1791 r.", "W 1773 r.", "W 1807 r."],
  ["Wskaż właściwą kolejność rozbiorów.", "", "1772 → 1793 → 1795", "Po trzecim rozbiorze Rzeczpospolita przestała istnieć jako niepodległe państwo.", "1795 → 1793 → 1772", "1793 → 1772 → 1795", "1772 → 1795 → 1793"],
  ["Które wydarzenie nastąpiło najwcześniej?", "", "Unia lubelska", "Unię zawarto w 1569 r., wcześniej niż potop, Sejm Wielki i powstanie kościuszkowskie.", "Potop szwedzki", "Sejm Wielki", "Powstanie kościuszkowskie"],
  ["Kiedy ogłoszono Deklarację Niepodległości Stanów Zjednoczonych?", "", "W 1776 r.", "Dokument ogłoszono 4 lipca 1776 roku.", "W 1688 r.", "W 1789 r.", "W 1815 r."],
  ["Co wydarzyło się we Francji w 1789 roku?", "", "Rozpoczęła się rewolucja francuska.", "Rok 1789 otwiera okres wielkich zmian ustrojowych we Francji.", "Zawarto unię lubelską.", "Wybuchło powstanie kościuszkowskie.", "Ogłoszono trzeci rozbiór."]
];

const sixthAnimals = [
  ["Który organizm należy do parzydełkowców?", "", "Meduza", "Meduzy mają komórki parzydełkowe wykorzystywane m.in. do zdobywania pokarmu.", "Dżdżownica", "Pająk", "Ślimak"],
  ["Co pomaga rozpoznać pierścienice, takie jak dżdżownica?", "", "Ciało podzielone na powtarzające się odcinki.", "Odcinki ciała dżdżownicy przypominają pierścienie.", "Obecność liści.", "Cztery pary skrzydeł.", "Pióra i dziób."],
  ["Ile par odnóży krocznych mają dorosłe owady?", "", "Trzy", "Dorosłe owady mają sześć nóg, czyli trzy pary.", "Dwie", "Cztery", "Pięć"],
  ["Ile par odnóży krocznych mają pająki?", "", "Cztery", "Pająki są pajęczakami i mają osiem nóg.", "Trzy", "Dwie", "Pięć"],
  ["Który organizm należy do skorupiaków?", "", "Rak", "Raki są skorupiakami, jedną z grup stawonogów.", "Mucha", "Ślimak", "Pająk"],
  ["Wskaż mięczaka.", "", "Ślimak", "Ślimaki, małże i głowonogi należą do mięczaków.", "Biedronka", "Żaba", "Pszczoła"],
  ["Co odróżnia kręgowce od omawianych bezkręgowców?", "", "Mają kręgosłup.", "Kręgosłup jest częścią wewnętrznego szkieletu kręgowców.", "Wszystkie mają skrzydła.", "Każdy żyje na lądzie.", "Wszystkie składają jaja."],
  ["Czym większość ryb pobiera tlen rozpuszczony w wodzie?", "", "Skrzelami", "Przez skrzela ryby wymieniają gazy z wodą.", "Łuskami", "Piórami", "Pazurami"],
  ["Które zwierzę jest płazem?", "", "Ropucha", "Ropuchy są płazami, podobnie jak żaby i traszki.", "Jaszczurka", "Bocian", "Karp"],
  ["Która cecha skóry pomaga gadom ograniczać utratę wody?", "", "Suche łuski lub tarczki", "Sucha skóra gadów jest przystosowaniem do życia na lądzie.", "Cienka warstwa wilgotnego śluzu", "Pióra", "Włosy"],
  ["Która cecha występuje u ptaków?", "", "Pióra", "Pióra wyróżniają ptaki, także te, które nie latają.", "Cztery pary nóg", "Skrzela u dorosłych", "Chitynowy pancerz"],
  ["Co wspólnego mają ssaki, takie jak jeż i nietoperz?", "", "Karmią młode mlekiem.", "Wytwarzanie mleka do karmienia młodych jest cechą ssaków.", "Zawsze mają pióra.", "Oddychają skrzelami.", "Zawsze prowadzą wodny tryb życia."],
  ["Dlaczego delfin należy do ssaków, choć żyje w wodzie?", "", "Oddycha płucami i karmi młode mlekiem.", "Środowisko życia nie decyduje samo o przynależności do grupy.", "Należy do ssaków, ponieważ ma łuski.", "Jest rybą, bo pływa.", "Ma skrzela typowe dla ryb."],
  ["Które zwierzę jest przykładem płazińca?", "", "Tasiemiec", "Tasiemce zaliczamy do płazińców.", "Rak", "Ślimak", "Dżdżownica"],
  ["Dlaczego warto chronić miejsca rozrodu płazów?", "", "Wiele płazów potrzebuje zbiorników wodnych do rozwoju młodych.", "Małe stawy i oczka wodne mogą być ważnymi siedliskami.", "Płazy rozmnażają się wyłącznie w koronach drzew.", "Płazy nie potrzebują odpowiedniego siedliska.", "Woda zastępuje im wszystkie źródła pokarmu."],
  ["Które zwierzę może tworzyć w glebie korytarze i mieszać jej warstwy?", "", "Dżdżownica", "Dżdżownice wpływają na strukturę gleby i obieg materii.", "Karp", "Meduza", "Bocian"],
  ["Który zestaw zawiera wyłącznie kręgowce?", "", "Ryba, żaba i jeż", "Ryby, płazy i ssaki należą do kręgowców.", "Jeż, ślimak i mucha", "Żaba, pająk i rak", "Meduza, karp i pszczoła"]
];

const earthFacts = [
  ["Co powoduje następstwo dnia i nocy?", "", "Obrót Ziemi wokół osi", "Ziemia obraca się, przez co z różnych miejsc widać oświetloną stronę przez różny czas.", "Obieg Ziemi wokół Słońca", "Fazy Księżyca", "Zmiana odległości od Księżyca"],
  ["Ile trwa w przybliżeniu jeden obrót Ziemi względem Słońca?", "", "24 godziny", "Doba słoneczna trwa średnio 24 godziny.", "7 dni", "30 dni", "365 dni"],
  ["Jaki ruch Ziemi trwa około roku?", "", "Obieg wokół Słońca", "Jeden obieg Ziemi wokół Słońca trwa około 365 dni.", "Obrót wokół własnej osi", "Ruch chmur nad Ziemią", "Ruch Księżyca względem Ziemi"],
  ["Dlaczego na Ziemi występują pory roku?", "", "Z powodu nachylenia osi Ziemi i jej obiegu wokół Słońca.", "W ciągu roku zmienia się sposób oświetlenia każdej półkuli.", "Z powodu obrotu Ziemi wokół osi w czasie doby.", "Z powodu zmiany kształtu orbity każdego miesiąca.", "Wyłącznie z powodu różnicy odległości od Słońca."],
  ["Gdzie w czerwcu jest astronomiczne lato?", "", "Na półkuli północnej", "Czerwcowe przesilenie rozpoczyna lato na półkuli północnej i zimę na południowej.", "Na obu półkulach naraz", "Wyłącznie na półkuli południowej", "Wyłącznie na biegunie południowym"],
  ["Co oznacza szerokość geograficzna 0°?", "", "Położenie na równiku", "Szerokość geograficzną mierzy się od równika.", "Położenie na południku zerowym", "Położenie na biegunie północnym", "Położenie na biegunie południowym"],
  ["Na jakiej półkuli leży punkt 25°W?", "", "Zachodniej", "W oznacza długość zachodnią.", "Wschodniej", "Nie da się wyznaczyć kierunku od południka 0°", "Na południku 0°"],
  ["Który opis pasuje do współrzędnych 40°N, 20°E?", "", "Na północ od równika i na wschód od południka zerowego.", "N określa północną szerokość, E wschodnią długość.", "Na południe i zachód.", "Na północ i zachód.", "Na południe i wschód."]
];

function sixthEarth(size, hard) {
  const facts = fourthBank(earthFacts, size, hard);
  return shuffledRounds(["facts","coordinates","solar"], size).map((type, index) => {
    if (type === "facts") return facts[index];
    if (type === "coordinates") {
      const north = randomInt(0,1) === 1, east = randomInt(0,1) === 1;
      const lat = randomInt(10,75), lng = randomInt(10,150);
      const candidate = (n,e) => `${lat}°${n ? "N" : "S"}, ${lng}°${e ? "E" : "W"}`;
      return schoolQuiz("Zapisz współrzędne.", `${lat}° na ${north ? "północ" : "południe"} od równika, ${lng}° na ${east ? "wschód" : "zachód"} od południka 0°.`,
        candidate(north,east), [candidate(!north,east),candidate(north,!east),candidate(!north,!east)],
        "Najpierw podaj szerokość geograficzną, a potem długość.");
    }
    const step = randomInt(1,hard ? 5 : 3);
    const east = randomInt(0,1) === 1;
    const hour = 12 + (east ? step : -step);
    const time = value => String(value).padStart(2,"0") + ":00";
    return schoolQuiz("Jaki jest przybliżony miejscowy czas słoneczny w punkcie B?",
      `W punkcie A jest 12:00. Punkt B leży ${step*15}° na ${east ? "wschód" : "zachód"} od punktu A.`,
      time(hour), [time(24-hour),time(hour + (east ? 1 : -1)),time(12)],
      "Różnica 15° długości geograficznej odpowiada około jednej godzinie. Na wschodzie czas jest późniejszy.");
  });
}

const europePlaces = [
  ["Islandia",-19.1,64.9,"Wyspa w północnej części Atlantyku, na granicy płyt litosfery."],
  ["Norwegia",9.6,61.1,"Państwo w zachodniej części Półwyspu Skandynawskiego."],
  ["Francja",2.4,46.6,"Państwo w Europie Zachodniej, sięgające Atlantyku i Morza Śródziemnego."],
  ["Hiszpania",-3.7,40.5,"Państwo na Półwyspie Iberyjskim."],
  ["Grecja",22.2,39.5,"Państwo w południowej części Bałkanów z licznymi wyspami."],
  ["Włochy",12.5,42.1,"Państwo na Półwyspie Apenińskim."],
  ["Niemcy",10.0,51.3,"Zachodni sąsiad Polski."],
  ["Czechy",15.6,49.8,"Państwo na południe od Polski, bez dostępu do morza."],
  ["Litwa",23.9,55.3,"Państwo nad Bałtykiem, na północny wschód od Polski."],
  ["Ukraina",30.3,49.6,"Państwo na wschód od Polski, graniczące z Morzem Czarnym."],
  ["Słowacja",19.3,48.7,"Państwo na południe od Polski, po drugiej stronie Tatr."],
  ["Wielka Brytania",-2.8,53.8,"Duża wyspa na zachód od kontynentalnej Europy."]
];

const europeFacts = [
  ["Co wpływa na częstsze występowanie wulkanizmu na Islandii?", "", "Położenie na granicy płyt litosfery.", "Islandia leży na Grzbiecie Śródatlantyckim, w strefie rozchodzenia się płyt.", "Duża liczba miast.", "Niewielka powierzchnia wyspy.", "Bliskość Alp."],
  ["Która cecha klimatu jest typowa dla zachodniej Europy nad Atlantykiem?", "", "Na ogół łagodniejsze zimy niż na tej samej szerokości w głębi kontynentu.", "Ocean łagodzi roczne wahania temperatury.", "Zawsze mroźna pogoda przez cały rok.", "Brak wpływu wody na klimat.", "Stałe upały w każdym miesiącu."],
  ["Która para miast leży nad rzekami Tamizą i Sekwaną?", "", "Londyn i Paryż", "Tamiza przepływa przez Londyn, a Sekwana przez Paryż.", "Berlin i Rzym", "Warszawa i Ateny", "Madryt i Praga"],
  ["Co sprzyja turystyce w Europie Południowej?", "", "Ciepłe lata oraz zabytki kultury śródziemnomorskiej.", "Walory przyrodnicze i kulturowe są ważne dla ruchu turystycznego.", "Brak dostępu do morza w całym regionie.", "Długa noc polarna w każdym kraju.", "Brak znanych miejscowości."],
  ["Który kraj ma liczne fiordy?", "", "Norwegia", "Fiordy to długie, wąskie zatoki, zwykle o stromych brzegach.", "Węgry", "Czechy", "Białoruś"],
  ["Które góry rozdzielają w dużej części Hiszpanię i Francję?", "", "Pireneje", "Pireneje leżą między Półwyspem Iberyjskim a resztą kontynentu.", "Tatry", "Sudety", "Apeniny"],
  ["W którym z tych państw hydroenergetyka ma dobre warunki dzięki górom i licznym rzekom?", "", "W Norwegii", "Spadki górskich rzek ułatwiają wykorzystanie energii przepływającej wody.", "Wyłącznie na Malcie", "Na żadnym obszarze górskim", "W każdym z państw dokładnie w takim samym stopniu"],
  ["Co jest przykładem migracji?", "", "Przeprowadzka z jednego kraju do drugiego.", "Migracja to zmiana miejsca zamieszkania.", "Wyjście na przerwę.", "Jednorazowy spacer.", "Zmiana nazwy ulicy."],
  ["Która organizacja łączy wiele państw Europy w ramach współpracy gospodarczej i politycznej?", "", "Unia Europejska", "Do UE należy m.in. Polska, lecz nie wszystkie państwa europejskie.", "ONZ jako organizacja wyłącznie europejska", "Rzeczpospolita Obojga Narodów", "Żadna organizacja"],
  ["Który sąsiad Polski ma dostęp do Morza Czarnego?", "", "Ukraina", "Ukraina leży na wschód od Polski i ma wybrzeże nad Morzem Czarnym.", "Czechy", "Litwa", "Słowacja"]
];

function sixthEurope(size, hard) {
  const sources = [...europePlaces.map(place => ({ place })), ...europeFacts.map(fact => ({ fact }))];
  return shuffledRounds(sources, size).map(({place, fact}) => {
    if (fact) {
      const [prompt, clue, answer, explanation, ...others] = fact;
      return schoolQuiz(prompt, clue, answer, shuffled(others).slice(0,hard ? 3 : 2), explanation);
    }
    const [name, longitude, latitude, hint] = place;
    const alternatives = shuffled(europePlaces.map(([label]) => label).filter(label => label !== name));
    return {
      ...schoolQuiz("Rozpoznaj miejsce zaznaczone na mapie Europy.", hard ? "" : hint, name,
        alternatives.slice(0, hard ? 3 : 2), name + ". " + hint),
      map: { image: "images/europa-mapa.png", label: "Mapa Europy",
        x: 5 + 90 * (longitude + 27) / 71, y: 5.5 + 89 * (72 - latitude) / 39, hint }
    };
  });
}

const sixthEnglishRows = [
  ["Kiedy przewidywany jest odjazd?", "The train is delayed. It will leave at quarter past six.", "O 6:15.", "O 5:45.", "O 6:45.", "O 6:00."],
  ["Co trzeba zrobić przed wejściem?", "Before you enter the laboratory, put on your safety glasses.", "Założyć okulary ochronne.", "Zdjąć buty.", "Otworzyć wszystkie okna.", "Włączyć wszystkie urządzenia."],
  ["Dlaczego turystka wróciła do hotelu?", "I went back to the hotel because I had left my passport in the room.", "Zostawiła w pokoju paszport.", "Spóźniła się na pociąg.", "Czekała na znajomego.", "Znalazła mapę w plecaku."],
  ["Która odpowiedź pasuje do pytania o drogę?", "Could you tell me how to get to the station?", "Go straight and turn right after the bridge.", "It costs ten pounds.", "I usually go home at five.", "The book is very interesting."],
  ["Co robią teraz uczniowie?", "Some students are preparing slides while the others are checking their notes.", "Jedni przygotowują slajdy, inni sprawdzają notatki.", "Wszyscy pakują plecaki.", "Jedni czytają ogłoszenie, inni biegną.", "Wszyscy słuchają muzyki."],
  ["Jakie jest porównanie w tym zdaniu?", "This route is shorter but steeper than the other one.", "Ta trasa jest krótsza, lecz bardziej stroma.", "Ta trasa jest dłuższa i mniej stroma.", "Obie trasy są równie długie.", "Ta trasa jest szersza, lecz krótsza."],
  ["Co zaplanowano na sobotę?", "We're going to visit the science museum if it rains on Saturday.", "W razie deszczu pójdą do muzeum nauki.", "W razie deszczu zostaną na basenie.", "Na pewno pójdą do parku.", "W piątek odwiedzą muzeum."],
  ["Jaki przedmiot znajduje się na dolnej półce?", "The map is on the bottom shelf, next to the dictionaries.", "Mapa.", "Słownik.", "Zeszyt.", "Latarka."],
  ["Jaką radę daje rozmówca?", "You should take a jacket. It's colder in the mountains.", "Weź kurtkę.", "Zostaw kurtkę.", "Kup mapę morza.", "Odłóż wycieczkę na zimę."],
  ["Co oznacza ten napis?", "Tickets are available online until Friday.", "Bilety kupisz online do piątku.", "Sprzedaż zaczyna się w sobotę.", "Bilety są tylko w kasie.", "W piątki bilety są darmowe."],
  ["Jaką prośbę wyraża rozmówca?", "Could you repeat the question more slowly, please?", "Prosi, by wolniej powtórzyć pytanie.", "Prosi o szybszą odpowiedź.", "Prosi o zadanie innego pytania.", "Prosi o wcześniejsze wyjście."],
  ["Co wczoraj zrobił rozmówca?", "I didn't finish the model yesterday, but I painted the base.", "Pomalował podstawę, lecz nie skończył modelu.", "Skończył model bez malowania.", "Nie zaczął pracy.", "Rozmontował gotowy model."],
  ["Jak rodzina pojedzie na lotnisko?", "We will take the bus because our car is at the garage.", "Autobusem.", "Samochodem.", "Pociągiem.", "Rowerem."],
  ["Który wyraz pasuje do luki jako przeczenie w czasie przeszłym?", "She ___ buy a new atlas yesterday.", "didn't", "doesn't", "isn't", "aren't"],
  ["Co wybrała osoba mówiąca?", "I chose the smaller bag because it was lighter.", "Mniejszą i lżejszą torbę.", "Większą i cięższą torbę.", "Lżejszą kurtkę.", "Największą walizkę."]
];

function sixthEnglish(size, hard) {
  return shuffledRounds(sixthEnglishRows, size).map(([prompt, clue, answer, ...other]) => ({
    ...schoolQuiz(prompt, clue, answer, shuffled(other).slice(0,hard ? 3 : 2), "Poprawna odpowiedź: " + answer),
    speech: clue.includes("___") ? undefined : clue, speechLanguage: "en-GB"
  }));
}

const sixthInformation = [
  ["Co zrobi formuła =SUMA(B2:B5)?", "", "Doda wartości z B2, B3, B4 i B5.", "Dwukropek wskazuje ciągły zakres komórek.", "Doda wyłącznie B2 i B5.", "Zsumuje cały wiersz B.", "Pokaże tylko najniższą wartość."],
  ["Która formuła policzy średnią liczb z A1, A2 i A3?", "", "=ŚREDNIA(A1:A3)", "ŚREDNIA dzieli sumę wartości przez ich liczbę.", "=SUMA(A1:A3)", "=A1+A2+A3", "=MAX(A1:A3)"],
  ["Jaki wykres ułatwia porównanie liczby książek przeczytanych w czterech klasach?", "", "Wykres kolumnowy", "Wysokości słupków można porównać dla poszczególnych klas.", "Wykres bez opisów osi", "Mapa pogody", "Dowolne zdjęcie książki"],
  ["Jaki zapis pomoże każdemu współpracownikowi odnaleźć właściwy plik?", "", "Czytelna nazwa z tematem i wersją", "Przejrzyste nazwy pomagają znaleźć i odróżnić wersje.", "Każdy plik nazwany «nowy»", "Losowy symbol w każdej nazwie", "Rozsyłanie bez nazwy i opisu"],
  ["Jak sprawdzić, czy algorytm sortuje duplikaty poprawnie?", "", "Przetestować listę, w której ta sama liczba występuje kilka razy.", "Dane testowe powinny sprawdzać przypadki, w których łatwo popełnić błąd.", "Wybrać tylko pusty plik graficzny.", "Zmienić kolor tekstu.", "Testować wyłącznie różne liczby."],
  ["Po co tworzy się kopię zapasową?", "", "Aby móc odzyskać dane po utracie głównego pliku.", "Kopia w innej lokalizacji zmniejsza ryzyko utraty pracy.", "Żeby pliki same się mnożyły.", "Żeby zmienić hasło w serwisie.", "Żeby wykluczyć potrzebę zapisywania postępu."],
  ["Co robisz, gdy chcesz użyć cudzej ilustracji w prezentacji?", "", "Sprawdzam licencję i podaję autora zgodnie z jej warunkami.", "Dostęp do obrazu w sieci nie daje automatycznie prawa do dowolnej publikacji.", "Ukrywam podpis twórcy.", "Zawsze podpisuję ilustrację swoim imieniem.", "Sprawdzam wyłącznie datę pobrania."]
];

function sixthInformatics(size, hard) {
  const theory = fourthBank(sixthInformation, size, hard);
  return shuffledRounds(["loop", "conditional", "theory"], size).map((type, index) => {
    if (type === "theory") return theory[index];
    const start = randomInt(2,7), step = randomInt(2,5), count = randomInt(2,hard ? 6 : 4);
    if (type === "loop") return classThreeNumber("Jaka wartość x będzie po wykonaniu pętli?",
      `x = ${start}; powtórz ${count} razy: zwiększ x o ${step}.`, start+count*step,
      `Po ${count} powtórzeniach: ${start} + ${count} × ${step} = ${start+count*step}.`);
    const value = start > 4 ? start*step : start+step;
    return classThreeNumber("Jaki wynik pokaże program?", `x = ${start}. Jeśli x > 4, pomnóż x przez ${step}. W przeciwnym razie dodaj ${step}.`,
      value, start>4 ? "Warunek jest prawdziwy, więc używamy mnożenia." : "Warunek jest fałszywy, więc używamy dodawania.");
  });
}

const sixthHealth = [
  ["Która strategia pomaga dbać o sen, gdy jutro wstajesz wcześnie?", "", "Zaplanowanie stałej pory snu i spokojnego wyciszenia.", "Regularność i spokojny wieczór wspierają higienę snu.", "Pozostawienie głośnej gry włączonej w nocy.", "Picie wieczorem napojów energetycznych.", "Pomijanie snu przed każdym sprawdzianem."],
  ["Jak pracować z ekranem przez dłuższy czas?", "", "Robić regularne przerwy i zmieniać pozycję.", "Ruch i odpoczynek od ekranu pomagają ograniczyć przeciążenie.", "Nie ruszać się przez wiele godzin.", "Przybliżyć ekran do oczu jak najbardziej.", "W przerwie od razu przejść na drugi ekran."],
  ["Co jest dobrym przykładem urozmaiconego drugiego śniadania?", "", "Kanapka z warzywem, owoc i woda.", "Różne produkty i woda są dobrym punktem wyjścia do planowania posiłku.", "Wyłącznie cukierki.", "Tylko energetyk.", "Wyłącznie słone przekąski."],
  ["Jak zareagować na presję, by podać cudze hasło?", "", "Odmówić i poprosić zaufaną osobę o wsparcie.", "Odmowa pozwala chronić prywatność swoją i innych.", "Podać hasło, żeby uniknąć rozmowy.", "Rozesłać hasło wszystkim.", "Ujawnić także własne hasło."],
  ["Co możesz zrobić, gdy stresuje Cię duża liczba zadań?", "", "Podzielić pracę na kroki i poprosić o pomoc.", "Zaplanowanie małych kroków pomaga zacząć i dostrzec postęp.", "Ukryć problem przed wszystkimi.", "Zrezygnować z snu na kilka dni.", "Zastąpić odpoczynek napojem energetycznym."],
  ["Co pomaga rozwiązać spór w grupie?", "", "Wysłuchać różnych zdań i wspólnie ustalić następny krok.", "Rozmowa pozwala zrozumieć potrzeby innych.", "Przerywać, żeby zakończyć rozmowę.", "Oceniać osoby zamiast ich pomysłów.", "Rozpowszechniać plotki."],
  ["Po czym poznasz wiarygodniejszą informację o zdrowiu?", "", "Podaje autora lub instytucję i opiera się na sprawdzalnych źródłach.", "Sprawdź pochodzenie informacji zamiast polegać na samej popularności materiału.", "Ma koniecznie najwięcej reklam.", "Obiecuje natychmiastowy efekt wszystkim.", "Nie można ustalić autora."],
  ["Co zaplanować przed dłuższą aktywnością na zewnątrz?", "", "Ubiór dobrany do pogody, wodę i przerwy.", "Przygotowanie można dopasować do warunków i własnych możliwości.", "Zawsze rezygnację z picia.", "Ubiór zupełnie niezależny od pogody.", "Pomijanie odpoczynku."],
  ["Jak możesz odpowiedzieć, kiedy ktoś obraża Cię w sieci?", "", "Przerwać kontakt, zachować dowód i zwrócić się do zaufanego dorosłego.", "Nie trzeba odpowiadać agresją. Dorosły może pomóc zgłosić problem.", "Natychmiast podać adres domowy.", "Odpowiedzieć groźbą.", "Umówić się samodzielnie z obcą osobą."],
  ["Która odpowiedź jest przykładem spokojnego stawiania granicy?", "", "«Nie zgadzam się na publikowanie mojego zdjęcia».", "Jasny komunikat może określić granicę bez atakowania innych.", "«Wstawię Twoje zdjęcie bez pytania».", "«Nikt nie ma prawa odmówić».", "«Opublikuję też Twoją rozmowę»."]
];
