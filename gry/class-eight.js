"use strict";

const classEightQuizzes = {
  literature8: (size, hard) => fourthBank(eighthLiterature, size, hard),
  geometry8: eighthGeometry,
  history8: (size, hard) => fourthBank(eighthHistory, size, hard),
  world8: (size, hard) => fourthBank(eighthWorld, size, hard),
  genetics8: eighthGenetics,
  physics8: eighthPhysics,
  chemistry8: (size, hard) => fourthBank(eighthChemistry, size, hard),
  citizens8: (size, hard) => fourthBank(eighthCitizens, size, hard),
  safety8: (size, hard) => fourthBank(eighthSafety, size, hard),
  english8: (size, hard) => fourthBank(eighthEnglish, size, hard).map(question => ({
    ...question, speech: question.clue, speechLanguage: "en-GB"
  })),
  data8: eighthData,
  health8: (size, hard) => fourthBank(eighthHealth, size, hard)
};
schoolQuizModes.push(...Object.keys(classEightQuizzes));
Object.assign(puzzleGenerators, classEightQuizzes);

function eighthGeometry(size, hard) {
  return shuffledRounds(["triangle", "rectangle", "prism", "probability"], size).map(type => {
    const k = randomInt(2, hard ? 12 : 7);
    const [a, b, c] = shuffled([[3, 4, 5], [5, 12, 13], [8, 15, 17]])[0].map(side => side * k);
    if (type === "triangle") {
      return hard
        ? classThreeNumber("Podaj długość brakującej przyprostokątnej w cm.", `Trójkąt prostokątny. Jedna przyprostokątna ma ${a} cm, przeciwprostokątna ma ${c} cm.`,
          b, `Brakujący bok to √(${c}² − ${a}²) = ${b} cm.`)
        : classThreeNumber("Ile centymetrów ma przeciwprostokątna?", `Przyprostokątne mają ${a} cm i ${b} cm.`,
          c, `Z twierdzenia Pitagorasa: √(${a}² + ${b}²) = ${c} cm.`);
    }
    if (type === "rectangle") {
      return classThreeNumber("Ile centymetrów ma przekątna prostokąta?", `Boki prostokąta: ${a} cm i ${b} cm.`,
        c, "Dwa boki i przekątna tworzą trójkąt prostokątny.");
    }
    if (type === "prism") {
      const height = randomInt(3, 12);
      return hard
        ? classThreeNumber("Oblicz pole powierzchni prostopadłościanu w cm².", `Wymiary: ${k} cm, ${height} cm, ${k + 2} cm.`,
          2 * (k * height + k * (k + 2) + height * (k + 2)), "Dodaj pola trzech różnych ścian i pomnóż przez dwa.")
        : classThreeNumber("Oblicz objętość graniastosłupa w cm³.", `Pole podstawy: ${k * 5} cm². Wysokość: ${height} cm.`,
          k * 5 * height, "Pomnóż pole podstawy przez wysokość bryły.");
    }
    const blue = randomInt(1, 4), total = blue + randomInt(2, 8);
    return schoolQuiz("Jakie jest prawdopodobieństwo wylosowania niebieskiej kulki?",
      `Spośród ${total} jednakowo dostępnych kulek ${blue} to kulki niebieskie, a reszta jest zielona.`, `${blue}/${total}`,
      [`${blue - 1}/${total}`, `${blue + 1}/${total}`, `${blue}/${total + 1}`],
      "Podziel liczbę wyników sprzyjających przez liczbę wszystkich wyników.");
  });
}

function eighthGenetics(size, hard) {
  const count = Math.floor(size / 3);
  const pairs = [["AA", "aa", 0], ["Aa", "Aa", 25], ["Aa", "aa", 50], ["aa", "aa", 100], ["AA", "Aa", 0]];
  const crosses = shuffledRounds(pairs, count).map(([first, second, recessive]) => {
    const [parentA, parentB] = shuffled([first, second]);
    return numericPuzzle("Jakie jest prawdopodobieństwo wskazanego wyniku?",
      `Krzyżówka ${parentA} × ${parentB}. Jedna para alleli, pełna dominacja A nad a. Podaj w procentach szansę ${hard ? "ujawnienia cechy dominującej" : "otrzymania genotypu aa"}.`,
      hard ? 100 - recessive : recessive, [0, 25, 50, 75, 100],
      `Genotyp aa stanowi ${recessive}% możliwych wyników. Cecha dominująca występuje przy AA albo Aa.`);
  });
  return shuffled([...crosses, ...fourthBank(eighthGeneticsFacts, size - count, hard)]);
}

function eighthPhysics(size, hard) {
  const facts = fourthBank(eighthPhysicsFacts, size, hard);
  return shuffledRounds(["current", "power", "wave", "facts", "facts"], size).map((type, i) => {
    const a = randomInt(2, 9), b = randomInt(2, hard ? 14 : 8);
    if (type === "current") {
      return hard
        ? classThreeNumber("Oblicz opór w omach.", `Napięcie ${a * b} V, natężenie ${a} A.`, b, "R = U ÷ I.")
        : classThreeNumber("Oblicz napięcie w woltach.", `Natężenie ${a} A, opór ${b} Ω.`, a * b, "U = I · R.");
    }
    if (type === "power") {
      return classThreeNumber("Oblicz moc w watach.", `Urządzenie pracuje przy napięciu ${a * 3} V i natężeniu ${b} A.`,
        a * 3 * b, "Moc to iloczyn napięcia i natężenia.");
    }
    if (type === "wave") {
      return classThreeNumber("Podaj częstotliwość w hercach.", `W ${a} s zaszło ${a * b} pełnych drgań.`,
        b, "Częstotliwość to liczba drgań podzielona przez czas w sekundach.");
    }
    return facts[i];
  });
}

function eighthData(size, hard) {
  return shuffledRounds(["count", "sort", "average", "search", "condition"], size).map(type => {
    const values = shuffled(Array.from({ length: 10 }, (_, n) => n + 1)).slice(0, 5);
    const [a, b, c] = values;
    if (type === "count") {
      const divisor = hard ? 3 : 2;
      return classThreeNumber("Ile liczb spełnia warunek?", `Lista: ${values.join(", ")}. Zlicz liczby podzielne przez ${divisor}.`,
        values.filter(value => value % divisor === 0).length, "Sprawdź, dla ilu liczb reszta z dzielenia jest równa zero.");
    }
    if (type === "sort") {
      const sorted = [...values].sort((first, second) => hard ? second - first : first - second);
      return classThreeNumber("Podaj drugi element po sortowaniu.", `Lista: ${values.join(", ")}. Posortuj ${hard ? "malejąco" : "rosnąco"}.`,
        sorted[1], `Po sortowaniu: ${sorted.join(", ")}.`);
    }
    if (type === "average") {
      return classThreeNumber("Ile wynosi średnia w arkuszu?", `A1 = ${a}, A2 = ${b}, A3 = ${2 * a + 2 * b}. Oblicz =ŚREDNIA(A1:A3).`,
        a + b, "Dodaj liczby z trzech komórek i podziel przez 3.");
    }
    if (type === "search") {
      const sorted = [...values].sort((first, second) => first - second);
      const target = sorted[hard ? 0 : 4];
      return schoolQuiz("Którą część listy sprawdzi wyszukiwanie binarne po pierwszym porównaniu?",
        `Lista rosnąca: ${sorted.join(", ")}. Szukasz ${target}. Najpierw porównujesz ją z ${sorted[2]}.`,
        hard ? "Część po lewej" : "Część po prawej", [hard ? "Część po prawej" : "Część po lewej", "Wyłącznie element środkowy", "Całą listę od nowa"],
        "Liczby mniejsze od elementu środkowego są po lewej, a większe po prawej.");
    }
    return classThreeNumber("Jaki wynik wypisze program?", `a = ${a}, b = ${b}. Jeśli a > b, wypisz a + ${c}; w przeciwnym razie wypisz b + ${c}.`,
      Math.max(a, b) + c, `Warunek a > b jest ${a > b ? "spełniony" : "niespełniony"}.`);
  });
}

const eighthLiterature = [
  ["Co lis tłumaczy Małemu Księciu, mówiąc o oswajaniu?", "", "Tworzenie więzi wymaga czasu i odpowiedzialności.", "Lis pomaga bohaterowi zrozumieć relację z różą.", "Wystarczy poznać czyjeś imię.", "Każda przyjaźń zaczyna się od podróży.", "Ważne jest wyłącznie to, co widać."],
  ["Co wpływa na przemianę Scrooge’a w „Opowieści wigilijnej”?", "", "Podróże z duchami przez przeszłość, teraźniejszość i możliwą przyszłość.", "Bohater dostrzega konsekwencje dotychczasowych wyborów.", "Niespodziewany spadek po pracowniku.", "Wyjazd do szkockiej wsi.", "Wygrana w zgodnym współzawodnictwie z siostrzeńcem."],
  ["Co powoduje, że Skawiński zaniedbuje obowiązki w „Latarniku”?", "", "Czytanie „Pana Tadeusza” budzi w nim tęsknotę za ojczyzną.", "Pogrążony w lekturze nie zapala latarni.", "Gubi klucz do latarni podczas podróży.", "Wraca do wojska jeszcze przed rozpoczęciem służby.", "Otrzymuje list nakazujący ewakuację."],
  ["Który temat łączy treny VII i VIII Jana Kochanowskiego?", "", "Żałoba po śmierci Urszulki.", "Ubrania i cisza w domu przywołują pamięć o córce.", "Opis życia na dworze królewskim.", "Pochwała podróży i odkryć.", "Spór o podział majątku."],
  ["Jaki kontrast buduje „Tren VIII”?", "", "Dawna obecność córki i obecna pustka w domu.", "Zmiana zachowania domu pozwala opisać doświadczenie żałoby.", "Tęsknota w mieście i radość na wsi.", "Latarnie w porcie i gwiazdy nad morzem.", "Spór ojca z sąsiadem o granicę."],
  ["Które zdanie może pełnić funkcję tezy rozprawki?", "", "Przyjaźń pomaga bohaterom zachować nadzieję w trudnych sytuacjach.", "Teza wyraża stanowisko, które autor będzie uzasadniać.", "W pierwszym akapicie omówię bohatera.", "Na końcu książki pojawia się lis.", "Kto według Was jest głównym bohaterem?"],
  ["Która odpowiedź jest argumentem, a nie samym przykładem?", "Teza: lektura może zmieniać sposób patrzenia na świat.", "Lektura pozwala spojrzeć na sytuację z perspektywy bohatera.", "Argument wyjaśnia, dlaczego teza jest zasadna.", "Przykładem lektury jest „Mały Książę”.", "Przeczytałam tę książkę w piątek.", "Bohater odwiedza różne planety."],
  ["Które zdanie jest parafrazą, zachowującą sens oryginału?", "„W ostatnim tygodniu wzrosła liczba osób korzystających z biblioteki”.", "W minionym tygodniu więcej osób skorzystało z biblioteki.", "Parafraza ujmuje tę samą treść innymi słowami.", "W ostatnim tygodniu bibliotekę zamknięto.", "W minionym tygodniu spadła liczba wypożyczeń.", "W zeszłym roku więcej osób odwiedziło bibliotekę."],
  ["Który fragment jest apostrofą?", "", "„O ciszo, zostań jeszcze chwilę!”", "Apostrofa to bezpośredni zwrot do osoby, pojęcia lub zjawiska.", "„Na biurku leżą zeszyty i książki.”", "„Brzdęk rozległ się na korytarzu.”", "„Półka była jasna jak śnieg.”"],
  ["W którym zdaniu użyto pytania retorycznego?", "", "„Czy można wymagać szacunku, odmawiając go innym?” – pyta mówca, oczekując namysłu.", "Pytanie wzmacnia stanowisko mówiącego i ma skłonić do refleksji.", "„O której zamykacie bibliotekę?” – pyta czytelniczka.", "„Który autobus jedzie do centrum?” – pyta turysta.", "„Czy masz zapasowy długopis?” – pyta koleżanka."],
  ["Które zdanie nadaje się na wniosek argumentacji?", "W tekście wykazano, że obie postacie dojrzewają dzięki przyjaźni.", "Dlatego przyjaźń staje się dla obu bohaterów okazją do zmiany i dojrzewania.", "Wniosek wynika z ocenionych przykładów i zbiera myśl wywodu.", "Na początku tytuł zapisano większą czcionką.", "Trzeba jeszcze wybrać lekturę.", "W powieści są też rozdziały krótsze."],
  ["Które zdanie oddziela opinię od informacji o tekście?", "", "„Utwór kończy się podróżą bohatera. Moim zdaniem ta scena jest poruszająca”.", "Pierwsze zdanie opisuje zdarzenie, drugie otwarcie przedstawia ocenę.", "„Podróż jest bezdyskusyjnie najciekawszą rzeczą na świecie”.", "„Wszyscy muszą zgodzić się z moją interpretacją”.", "„Publikacja jest nudna, więc powstała dawno temu”."]
];

const eighthHistory = [
  ["Które wydarzenie nastąpiło najwcześniej?", "", "Uchwalenie Konstytucji marcowej", "Uchwalono ją w 1921 r., przed przewrotem majowym, Konstytucją kwietniową i wybuchem wojny.", "Przewrót majowy", "Uchwalenie Konstytucji kwietniowej", "Wybuch II wojny światowej"],
  ["Który projekt II Rzeczypospolitej rozbudował dostęp do handlu morskiego?", "", "Budowa portu w Gdyni", "Port w Gdyni stał się ważnym ośrodkiem polskiej gospodarki morskiej.", "Budowa Nowej Huty", "Plan Marshalla", "Budowa metra w Warszawie"],
  ["Które kraje napadły na Polskę we wrześniu 1939 r.?", "", "Niemcy i ZSRR", "Niemcy zaatakowały 1 września, ZSRR 17 września.", "Niemcy i Japonia", "ZSRR i Włochy", "Francja i Wielka Brytania"],
  ["Co oznacza pojęcie Holokaust?", "", "Zagładę europejskich Żydów dokonaną przez nazistowskie Niemcy i ich współsprawców.", "Było to ludobójstwo, którego ofiarami stało się około sześciu milionów Żydów.", "Wysiedlenie Niemców po II wojnie światowej.", "Podział Niemiec na strefy okupacyjne.", "Plan odbudowy Europy."],
  ["Co stanowiło element Polskiego Państwa Podziemnego?", "", "Tajne nauczanie", "Oświata podziemna podtrzymywała naukę podczas okupacji.", "Jawne podporządkowanie szkół okupantom", "Europejska Wspólnota Węgla i Stali", "Rada Wzajemnej Pomocy Gospodarczej"],
  ["Jak odróżnić powstanie w getcie warszawskim od powstania warszawskiego?", "", "Pierwsze wybuchło w 1943 r., drugie w 1944 r.", "Były to dwa osobne wydarzenia w okupowanej Warszawie.", "Oba wybuchły w sierpniu 1944 r.", "Pierwsze zaczęło się po zakończeniu wojny.", "Drugie odbyło się w 1939 r."],
  ["Jaki był cel planu Marshalla?", "", "Wspieranie odbudowy gospodarczej Europy po wojnie.", "Program pomocy zaproponowały Stany Zjednoczone.", "Rozwiązanie ONZ.", "Wprowadzenie stanu wojennego w Polsce.", "Odbudowanie granic Rzeczypospolitej sprzed rozbiorów."],
  ["Co oznacza „zimna wojna”?", "", "Rywalizację polityczną i ideologiczną bloków skupionych wokół USA i ZSRR.", "Obejmowała m.in. wyścig zbrojeń i rywalizację w innych państwach.", "Krótkie starcie wojsk USA i ZSRR na ich granicy.", "Okres wyłącznie współpracy ekonomicznej.", "Całkowity brak napięć po 1945 r."],
  ["Co powstało w Polsce w 1980 r. w następstwie strajków i porozumień sierpniowych?", "", "NSZZ „Solidarność”", "Niezależny związek zawodowy stał się masowym ruchem społecznym.", "Organizacja Narodów Zjednoczonych", "Komitet Obrony Robotników", "Unia Europejska"],
  ["Co było jednym z efektów obrad Okrągłego Stołu?", "", "Uzgodnienie zasad częściowo wolnych wyborów do Sejmu w 1989 r.", "Wybory były ważnym etapem przemian ustrojowych.", "Wprowadzenie stanu wojennego.", "Przyjęcie Polski do UE w tym samym roku.", "Budowa portu w Gdyni."],
  ["Co symbolizował upadek muru berlińskiego w 1989 r.?", "", "Załamywanie się podziału Europy na dwa bloki.", "Wydarzenie poprzedziło zjednoczenie Niemiec.", "Początek I wojny światowej.", "Powstanie obu państw niemieckich po II wojnie światowej.", "Wprowadzenie Konstytucji marcowej."],
  ["Która kolejność po 1989 r. jest poprawna?", "", "Konstytucja RP → członkostwo w NATO → członkostwo w UE", "Wydarzenia miały miejsce odpowiednio w 1997, 1999 i 2004 r.", "NATO → UE → Konstytucja RP", "UE → Konstytucja RP → NATO", "Konstytucja RP → UE → NATO"]
];

const eighthWorld = [
  ["Co zwiększa ryzyko trzęsień ziemi w Japonii?", "", "Położenie w strefie kontaktu płyt litosfery.", "Od ruchów płyt zależy duża aktywność sejsmiczna regionu.", "Położenie w środku jednej nieruchomej płyty.", "Wysoka gęstość zaludnienia.", "Występowanie monsunów."],
  ["Co często przynosi letni monsun w Azji Południowej?", "", "Wilgotne powietrze znad oceanu i obfite opady.", "Latem ląd mocno się nagrzewa, a wilgotne powietrze przemieszcza się nad kontynent.", "Długotrwały napływ suchego powietrza z lądu nad ocean.", "Stałe mrozy i opady śniegu na nizinach.", "Ustanie wszelkich opadów."],
  ["Dlaczego w Azji Wschodniej i Południowej na wielu nizinach uprawia się ryż?", "", "Ciepło i dostęp do wody sprzyjają uprawie wielu odmian ryżu.", "Ważne są warunki klimatyczne, nawadnianie i doświadczenie rolników.", "Ryż wymaga trwałej zmarzliny.", "Uprawa ryżu zależy wyłącznie od długości geograficznej.", "Ryż rośnie jedynie na pustyniach."],
  ["Co najlepiej opisuje Sahel?", "", "Pas na południe od Sahary, wrażliwy na susze.", "Sahel jest strefą przejściową między pustynią a wilgotniejszymi obszarami.", "Obszar lasów równikowych w dorzeczu Amazonki.", "Granicę między dwoma oceanami.", "Górzysty obszar we wschodniej Azji."],
  ["Co może sprzyjać pustynnieniu?", "", "Długotrwała susza połączona z nadmiernym wypasem.", "Utrata roślinności zwiększa podatność gleby na degradację.", "Odtwarzanie roślinności odpornej na suszę.", "Zwiększanie retencji wody.", "Ochrona gleby przed erozją."],
  ["Które działania zwiększają presję na lasy Amazonii?", "", "Wylesianie pod pastwiska, uprawy i infrastrukturę.", "Zmiana użytkowania ziemi prowadzi do utraty siedlisk.", "Odtwarzanie lasu na zdegradowanych terenach.", "Wyłącznie ochrona obszarów leśnych.", "Tworzenie korytarzy ekologicznych."],
  ["Dlaczego zachodnie wybrzeża części Ameryk są narażone na trzęsienia ziemi?", "", "W pobliżu przebiegają granice płyt litosfery.", "Strefy kontaktu płyt pomagają wyjaśnić sejsmiczność.", "Leżą wyłącznie w centrum nieruchomej płyty.", "Decydują o tym wyłącznie opady.", "Ich gęstość zaludnienia wywołuje wstrząsy tektoniczne."],
  ["Co stanowi ważny powód skupienia ludności Australii na wschodnich i południowo-wschodnich wybrzeżach?", "", "Dogodniejsze warunki klimatyczne i rozwój ośrodków miejskich.", "Znaczna część wnętrza kraju jest sucha i słabo zaludniona.", "Wnętrze kontynentu pokrywa lądolód.", "Wszystkie miasta muszą leżeć dokładnie na zwrotniku.", "Sieć portowa znajduje się głównie w centrum kraju."],
  ["Czym przede wszystkim różni się Antarktyda od Arktyki?", "", "Antarktyda jest kontynentem, a w centrum Arktyki leży ocean.", "Antarktydę pokrywa lądolód, a Arktyka obejmuje Ocean Arktyczny i otaczające lądy.", "Obie są wyłącznie oceanami.", "Arktyka jest kontynentem, a Antarktyda oceanem.", "Obie mają tę samą powierzchnię i klimat."],
  ["Dlaczego mapy świata zniekształcają niektóre odległości lub powierzchnie?", "", "Przenoszą zakrzywioną powierzchnię na płaszczyznę.", "Różne odwzorowania zachowują różne właściwości mapy.", "Równik nie ma długości.", "Kontynenty stale zmieniają rozmiar w ciągu dnia.", "Północ zawsze jest po lewej stronie każdej mapy."]
];

const eighthGeneticsFacts = [
  ["Czym jest allel?", "", "Jedną z wersji danego genu.", "Allele tego samego genu mogą różnić się swoją sekwencją.", "Całym jądrem komórkowym.", "Rodzajem chromosomu o zawsze tej samej wielkości.", "Komórką rozrodczą."],
  ["Który zapis oznacza heterozygotę?", "", "Aa", "Heterozygota ma dwa różne allele rozpatrywanego genu.", "AA", "aa", "A"],
  ["Czym jest fenotyp?", "", "Zespołem obserwowalnych cech organizmu.", "Wpływ na fenotyp mogą mieć zarówno geny, jak i środowisko.", "Wyłącznie listą genów bez cech.", "Procesem podziału komórki.", "Pojedynczym monomerem DNA."],
  ["Ile zestawów chromosomów mają typowe ludzkie komórki rozrodcze?", "", "Jeden", "Po zapłodnieniu spotykają się dwa pojedyncze zestawy.", "Dwa", "Trzy", "Cztery"],
  ["Gdzie u człowieka znajduje się większość DNA w komórce posiadającej jądro?", "", "W jądrze komórkowym", "Niewielka część DNA występuje też w mitochondriach.", "Wyłącznie na błonie komórkowej", "Wyłącznie w cytoplazmie w postaci białka", "W ścianie komórkowej"],
  ["Co zachodzi przed podziałem komórki w trakcie cyklu komórkowego?", "", "Podwojenie DNA", "Skopiowanie materiału genetycznego umożliwia jego rozdział.", "Utrata całego DNA", "Zamiana DNA na tłuszcze", "Podwojenie liczby zestawów w każdej gamecie po mejozie"],
  ["Co jest mutacją?", "", "Zmiana materiału genetycznego.", "Skutek mutacji zależy od tego, czego i jakiej komórki dotyczy.", "Każda zmiana ubrania.", "Przejściowy głód.", "Zwykła zmiana tętna podczas ruchu."],
  ["Co jest przykładem zmienności zależnej od środowiska?", "", "Różnice we wzroście podobnych sadzonek podlewanych z różną częstotliwością.", "Warunki wzrostu mogą wpływać na cechy.", "Odczytanie alleli obecnych w zygocie.", "Rozdzielenie alleli podczas mejozy.", "Liczba zestawów chromosomów w plemniku."],
  ["Co najlepiej opisuje dobór naturalny?", "", "Dziedziczne cechy mogą stać się częstsze, gdy ich nosiciele pozostawiają więcej potomstwa.", "Zmiana dotyczy populacji na przestrzeni pokoleń.", "Każdy osobnik świadomie zmienia geny, gdy chce.", "Każda cecha zanika w jednym pokoleniu.", "Potomstwo dziedziczy wyłącznie nabyte umiejętności."],
  ["Który organizm jest producentem w typowym łańcuchu pokarmowym łąki?", "", "Trawa", "Wytwarza związki organiczne w procesie fotosyntezy.", "Zając", "Lis", "Sowa"],
  ["Gdzie w łańcuchu «trawa → konik polny → żaba» znajduje się konsument pierwszego rzędu?", "", "Konik polny", "Odżywia się producentem, czyli trawą.", "Trawa", "Żaba", "Żaden z wymienionych"],
  ["Co opisuje populacja?", "", "Osobniki jednego gatunku żyjące na danym obszarze w danym czasie.", "Przykładem jest populacja żab jednego gatunku nad określonym stawem.", "Wszystkie gatunki całego świata.", "Wyłącznie nieożywione składniki środowiska.", "Jedno dowolne zwierzę bez odniesienia do miejsca."]
];

const eighthPhysicsFacts = [
  ["Co mierzy woltomierz?", "", "Napięcie elektryczne.", "Napięcie mierzy się w woltach.", "Natężenie prądu.", "Opór elektryczny bezpośrednio.", "Czas przepływu prądu."],
  ["Jak w modelu obwodu włącza się amperomierz?", "", "Szeregowo z badanym elementem.", "Przez amperomierz powinien płynąć ten sam prąd co przez element.", "Równolegle z samym źródłem.", "Zawsze poza obwodem.", "Wyłącznie przez umieszczenie obok przewodu."],
  ["Co dzieje się z natężeniem prądu, gdy napięcie wzrasta przy stałym oporze?", "", "Rośnie.", "Prawo Ohma mówi, że I = U ÷ R.", "Maleje do zera.", "Zawsze pozostaje bez zmian.", "Zależy wyłącznie od długości czasu."],
  ["Jak oddziałują dwa magnesy zwrócone ku sobie biegunami północnymi?", "", "Odpychają się.", "Jednoimienne bieguny magnesów się odpychają.", "Przyciągają się.", "Zawsze tracą własności magnetyczne.", "Oddziałują wyłącznie w wodzie."],
  ["Czy dźwięk rozchodzi się w próżni?", "", "Nie, potrzebuje ośrodka materialnego.", "Dźwięk jest falą mechaniczną.", "Tak, zawsze tak szybko jak światło.", "Tak, lecz wyłącznie na wysokich częstotliwościach.", "Tak, jeśli źródło jest nieruchome."],
  ["Co dzieje się z częstotliwością, gdy okres drgań się wydłuża?", "", "Maleje.", "Częstotliwość jest odwrotnością okresu.", "Rośnie liniowo.", "Nie zmienia się.", "Zależy wyłącznie od koloru obiektu."],
  ["Jak porównać kąty padania i odbicia od płaskiego lustra?", "", "Są równe, jeśli mierzy się je od normalnej.", "Normalna jest prostopadła do powierzchni lustra.", "Kąt odbicia jest zawsze równy 90°.", "Kąt padania mierzy się od normalnej, a odbicia od powierzchni.", "Kąt odbicia jest zawsze dwa razy większy."],
  ["Co składa się na białe światło?", "", "Składowe o różnych długościach fali widzialnej.", "Pryzmat może rozdzielić białe światło na barwy widma.", "Wyłącznie fale podczerwone.", "Jedna składowa o dowolnej długości fali.", "Wyłącznie fale dźwiękowe."],
  ["Jaki obraz daje lustro płaskie?", "", "Pozorny, prosty i tej samej wielkości co przedmiot.", "Obraz wydaje się leżeć za lustrem w takiej odległości, w jakiej przedmiot leży przed nim.", "Rzeczywisty i zawsze powiększony.", "Pozorny i zawsze odwrócony pionowo.", "Wytwarza wyłącznie cień."],
  ["Co opisuje załamanie światła?", "", "Zmianę kierunku przy ukośnym przejściu między ośrodkami o różnych współczynnikach załamania.", "Zmienia się prędkość światła w ośrodku.", "Zmianę każdego światła w dźwięk.", "Odbicie od ekranu bez przejścia przez granicę.", "Wyłącznie rozchodzenie się światła w próżni."]
];

const eighthChemistry = [
  ["Z jakich pierwiastków składają się węglowodory?", "", "Z węgla i wodoru.", "Związki zawierające inne pierwiastki nie są węglowodorami.", "Z wodoru i tlenu.", "Z węgla i azotu.", "Z węgla, wodoru i tlenu."],
  ["Który wzór należy do metanu?", "", "CH₄", "To najprostszy alkan, z jednym atomem węgla.", "C₂H₄", "CH₃OH", "CO₂"],
  ["Który wzór sumaryczny ma etan?", "", "C₂H₆", "Etan zawiera dwa atomy węgla i sześć atomów wodoru.", "C₂H₄", "C₂H₂", "C₃H₈"],
  ["Jaki typ wiązania między atomami węgla występuje w etenie?", "", "Podwójne.", "Eten jest alkenem.", "Potrójne.", "Wyłącznie jonowe.", "Nie ma wiązania między atomami węgla."],
  ["Który związek zawiera grupę hydroksylową –OH?", "", "Etanol.", "Etanol jest alkoholem.", "Metan.", "Eten.", "Etyn."],
  ["Który związek odpowiada za kwaśny smak octu spożywczego?", "", "Kwas octowy.", "Jego nazwa systematyczna to kwas etanowy.", "Metan.", "Chlorek sodu.", "Etanol."],
  ["Jaka grupa jest charakterystyczna dla kwasów karboksylowych?", "", "–COOH", "To grupa karboksylowa.", "–CH₃", "–Cl", "–NH₂"],
  ["Jaki związek zalicza się do cukrów prostych?", "", "Glukozę.", "Glukoza jest monosacharydem.", "Sacharozę.", "Skrobię.", "Celulozę."],
  ["Co łączy skrobię i celulozę?", "", "Obie są wielocukrami z jednostek glukozy.", "Różnią się budową połączeń między jednostkami glukozy i właściwościami.", "Obie są alkoholami jednowodorotlenowymi.", "Obie są cukrami prostymi.", "Obie są czystymi pierwiastkami."],
  ["Z czego zbudowane są białka?", "", "Z reszt aminokwasowych.", "Aminokwasy są połączone wiązaniami peptydowymi.", "Wyłącznie z atomów węgla.", "Z samych cząsteczek glukozy.", "Z atomów sodu i chloru."],
  ["Co oznacza denaturacja białka?", "", "Zmianę jego uporządkowanej struktury przestrzennej.", "Przykładem jest ścinanie białka jaja podczas ogrzewania.", "Zawsze rozpad na pojedyncze pierwiastki.", "Powstanie DNA z glukozy.", "Wytworzenie dodatkowych atomów węgla."],
  ["Co mówi wzór C₂H₅OH o cząsteczce etanolu?", "", "Zawiera dwa atomy węgla, sześć wodoru i jeden tlenu.", "Atom wodoru przy grupie –OH też wlicza się do sumy.", "Zawiera pięć atomów tlenu.", "Zawiera dwa wodory i sześć atomów węgla.", "Nie zawiera atomów tlenu."]
];

const eighthCitizens = [
  ["Jaki akt ma najwyższą moc prawną w Polsce?", "", "Konstytucja RP.", "Wszystkie akty niższego rzędu muszą być z nią zgodne.", "Uchwała rady gminy.", "Rozporządzenie ministra.", "Statut szkoły."],
  ["Które organy sprawują władzę ustawodawczą w Polsce?", "", "Sejm i Senat.", "Obie izby tworzą parlament.", "Rada Ministrów i wojewodowie.", "Sądy powszechne i Trybunał Stanu.", "Prezydent i marszałkowie województw."],
  ["Który zestaw należy do władzy wykonawczej w Polsce?", "", "Prezydent RP i Rada Ministrów.", "Tak rozdziela władzę Konstytucja RP.", "Sejm i Senat.", "Sądy i trybunały.", "Rada gminy i rada powiatu."],
  ["Kto stanowi prawo miejscowe w formie uchwał rady gminy?", "", "Rada gminy.", "Rada jest organem stanowiącym i kontrolnym gminy.", "Dyrektor każdej szkoły.", "Rzecznik Praw Obywatelskich.", "Marszałek Sejmu."],
  ["Do kogo można skierować sprawę dotyczącą naruszenia praw i wolności człowieka i obywatela przez organ publiczny?", "", "Do Rzecznika Praw Obywatelskich.", "Rzecznik może zbadać sprawę w zakresie swoich kompetencji.", "Do dyrektora lokalnego sklepu.", "Do prezesa prywatnego banku.", "Do dowolnego klubu sportowego."],
  ["Co oznacza, że wybory są tajne?", "", "Nikt nie powinien móc przypisać wyborcy treści jego głosu.", "Tajność chroni swobodę decyzji wyborcy.", "Wyników wyborów się nie podaje.", "Nikt nie wie, kiedy odbędą się wybory.", "Jedynie komisja zna listę kandydatów."],
  ["Która wypowiedź odróżnia fakt od opinii?", "", "„Na zebraniu było 18 osób. Moim zdaniem dyskusja przebiegła dobrze”.", "Liczbę osób można zweryfikować, jakość rozmowy jest oceną.", "„Moim zdaniem każdy wynik głosowania ma taki sam sens”.", "„Wszyscy zdecydowanie uznali wynik za dobry”.", "„Według mnie zebranie było najlepsze w kraju”."],
  ["Co jest typową formą udziału mieszkańców w kształtowaniu działań gminy?", "", "Udział w konsultacjach społecznych.", "Mieszkańcy mogą zgłaszać uwagi do planowanych rozwiązań.", "Samodzielne ustanowienie ustawy w Sejmie.", "Zmiana Konstytucji uchwałą sąsiedzką.", "Wydawanie wyroków w sądzie przez radnych."],
  ["Która instytucja jest wybierana bezpośrednio przez obywateli państw UE?", "", "Parlament Europejski.", "Mandaty obsadza się w wyborach europejskich.", "Komisja Europejska.", "Trybunał Sprawiedliwości UE.", "Rada Europejska."],
  ["Które działanie odpowiada idei działania organizacji pozarządowej?", "", "Stowarzyszenie organizuje pomoc w nauce w ramach swojej działalności społecznej.", "Organizacje społeczne mogą realizować takie cele dobrowolnie.", "Sejm uchwala ustawę budżetową.", "Rada Ministrów przyjmuje rozporządzenie.", "Sąd wydaje wyrok."],
  ["Który dokument Organizacji Narodów Zjednoczonych ogłoszono w 1948 r.?", "", "Powszechną deklarację praw człowieka.", "Dokument wyznacza uniwersalne standardy praw człowieka.", "Traktat o Unii Europejskiej.", "Konstytucję RP.", "Traktat Północnoatlantycki."],
  ["Co służy rozwiązaniu sporu bez narzucania decyzji stronom?", "", "Mediacja.", "Mediator pomaga stronom rozmawiać i poszukać porozumienia.", "Jednostronne ogłoszenie zwycięzcy.", "Zerwanie kontaktu bez ustaleń.", "Napisanie ustawy krajowej."]
];

const eighthSafety = [
  ["Jaki numer alarmowy jest wspólny dla państw Unii Europejskiej?", "", "112", "Numer 112 służy do zgłoszeń wymagających pilnej pomocy.", "118", "122", "911"],
  ["Co podać operatorowi numeru alarmowego?", "", "Dokładne miejsce, rodzaj zdarzenia i informacje o poszkodowanych.", "Podaj też inne informacje, o które poprosi operator.", "Wyłącznie swoje imię.", "Nazwę najbliższego kraju.", "Tylko przewidywaną przyczynę zdarzenia."],
  ["Co robisz po połączeniu z numerem 112?", "", "Odpowiadasz na pytania i wykonujesz polecenia operatora.", "Pozostań na linii do chwili, gdy operator powie, że możesz się rozłączyć.", "Rozłączasz się natychmiast po nazwaniu miasta.", "Czekasz, aż ktoś inny złoży zgłoszenie.", "Rozmawiasz tylko o tym, kto zawinił."],
  ["Jaka jest pierwsza czynność świadka, który chce pomóc poszkodowanemu?", "", "Sprawdza, czy miejsce jest bezpieczne.", "Zagrożenia w otoczeniu mogą narazić ratownika i inne osoby.", "Natychmiast przenosi poszkodowanego niezależnie od sytuacji.", "Zaczyna nagrywać zdarzenie.", "Czeka na zgodę przechodniów mimo bezpiecznych warunków."],
  ["Widzisz osobę, która jest nieprzytomna i nie oddycha normalnie. Miejsce jest bezpieczne. Co robisz?", "", "Natychmiast wzywasz pomoc i rozpoczynasz resuscytację zgodnie z instrukcją operatora.", "Jeśli ktoś jest obok, poproś konkretną osobę o telefon i przyniesienie AED.", "Podajesz wodę do picia.", "Czekasz, aż osoba sama się obudzi.", "Szukasz przyczyny w internecie przed wezwaniem pomocy."],
  ["Do czego służy AED?", "", "Analizuje rytm serca i zaleca wyładowanie, gdy jest wskazane.", "Po uruchomieniu AED postępuj zgodnie z jego komunikatami.", "Mierzy temperaturę ciała.", "Podaje leki na alergię.", "Zastępuje telefon alarmowy."],
  ["Co pomaga przy silnym krwawieniu z rany bez tkwiącego w niej przedmiotu?", "", "Bezpośredni ucisk rany przez opatrunek lub czystą tkaninę i wezwanie pomocy.", "Ucisk może ograniczyć utratę krwi. Korzystaj z rękawiczek, jeśli są dostępne.", "Czekanie, aż krwawienie samo ustanie.", "Smarowanie rany tłuszczem.", "Uniesienie opatrunku co kilka sekund w celu oglądania rany."],
  ["Jak postąpić przy niewielkim oparzeniu termicznym?", "", "Chłodzić oparzone miejsce chłodną bieżącą wodą.", "Chłodzenie ogranicza działanie ciepła. Przy poważnym oparzeniu wezwij pomoc.", "Przykładać lód bezpośrednio do skóry.", "Smarować oparzenie masłem.", "Przekłuwać pęcherze."],
  ["Co robisz, gdy podczas ewakuacji szkoły słyszysz polecenie opuszczenia klasy?", "", "Idziesz wyznaczoną drogą do miejsca zbiórki zgodnie z poleceniami.", "W miejscu zbiórki można sprawdzić, czy wszyscy wyszli.", "Wracasz po plecak przed opuszczeniem budynku.", "Wybierasz windę mimo poleceń ewakuacyjnych.", "Opuszczasz miejsce zbiórki bez zgłoszenia."],
  ["Co przydaje się podczas udzielania pomocy, jeśli masz dostęp do apteczki?", "", "Jednorazowe rękawiczki i jałowe lub czyste opatrunki.", "Rękawiczki ograniczają kontakt z krwią, a opatrunek pozwala osłonić ranę.", "Wyłącznie płyn do mycia okien.", "Ostre narzędzie do otwierania ran.", "Metalowa biżuteria."],
  ["Co robisz, gdy ktoś zakrztusił się, ale może skutecznie kaszleć i oddychać?", "", "Zachęcasz do kaszlu i obserwujesz jego stan.", "Skuteczny kaszel może usunąć przeszkodę. Jeśli staje się nieskuteczny, potrzebna jest pilna pomoc.", "Natychmiast podajesz jedzenie.", "Każesz powstrzymać kaszel.", "Prosisz, żeby się położył i zasnął."],
  ["Które działanie pomaga służbom znaleźć miejsce zdarzenia?", "", "Podanie adresu albo rozpoznawalnego punktu i wskazówek dojazdu.", "Przy braku adresu użyj informacji takich jak skrzyżowanie, nazwa szlaku lub numer drogi.", "Opis wyłącznie koloru ubrania zgłaszającego.", "Podanie starego adresu miejsca.", "Przekazanie operatorowi nazwy miejscowości z innego powiatu."]
];

const eighthEnglish = [
  ["Co wynika z wiadomości?", "Although the main hall is closed, today's workshop will still take place in room 12.", "The workshop is going ahead in a different room.", "Although wprowadza kontrast, a still take place oznacza, że warsztaty się odbędą.", "The workshop has been cancelled.", "Room 12 is closed for the whole day.", "The workshop will take place in the main hall."],
  ["Która odpowiedź uprzejmie zmienia termin?", "Could we meet at four?", "I can't make it at four. Would five work for you?", "Would five work for you? pozwala zaproponować inną godzinę.", "I met him four years ago.", "Four is an even number.", "I don't know how to count to five."],
  ["Co ma zrobić uczeń według wiadomości?", "Please send your draft by Thursday. We will discuss it in class on Friday.", "Send a draft no later than Thursday.", "By Thursday określa termin graniczny.", "Send the final version on Friday evening.", "Discuss the text on Thursday at home.", "Wait until Friday to start writing."],
  ["Które zdanie opisuje skutek warunku?", "The football pitch might be too wet tomorrow.", "If it rains tonight, we'll practise indoors.", "Po if użyto czasu teraźniejszego, a skutek wskazuje will.", "We practised indoors last Tuesday.", "The pitch was dry in July.", "We always turn left at the sports centre."],
  ["Jak najlepiej zareagować na reklamację?", "I'm sorry, but these headphones don't work.", "Could I exchange them for a working pair?", "Exchange oznacza wymianę, a forma could jest uprzejma.", "I listen to music every morning.", "They were closed last Sunday.", "Headphones are often made in several colours."],
  ["Która odpowiedź wyraża niepewność?", "Do you know why Marta missed practice?", "She might have forgotten about it.", "Might have forgotten wskazuje przypuszczenie o przeszłości.", "She is definitely here right now.", "She certainly wrote her name here.", "She never misses any appointments."],
  ["Co wynika z krótkiej recenzji?", "The film was slower than I expected at first, but the ending made it worth watching.", "The reviewer liked the ending despite the slow start.", "But sygnalizuje zmianę oceny w drugiej części zdania.", "The reviewer left before the ending.", "The reviewer thought the ending was the weakest part.", "The film was faster than expected from the beginning."],
  ["Która odpowiedź jest uzasadnioną opinią?", "Should we organise our class trip by train?", "I think so, because we can travel together without several cars.", "Because wprowadza uzasadnienie opinii.", "We took a train last year.", "The station opens at six.", "The train is on platform two."],
  ["Kto ma zabrać prowiant?", "Lunch is included for all participants except those joining only the afternoon session.", "People who only attend the afternoon session.", "Except wprowadza wyjątek od zasady.", "Only people who come in the morning.", "Every participant.", "No participants."],
  ["Co oznacza komunikat na dworcu?", "The 10:15 train has been delayed by 25 minutes.", "It is now expected at 10:40.", "Delayed by oznacza opóźnienie o podany czas.", "It left at 09:50.", "It is now expected at 10:25.", "It has been cancelled."],
  ["Jak poprosisz o wyjaśnienie instrukcji?", "You don't understand the final step.", "Could you explain the last step again, please?", "Prośba wskazuje, której części instrukcji nie rozumiesz.", "I finished the whole project last week.", "I'll explain it to you later.", "How much did the ticket cost?"],
  ["Jakie jest główne przesłanie ogłoszenia?", "Bring an old book, take a different one home, and help us give books a second life.", "The event is a book exchange.", "Ogłoszenie zachęca do wymiany zamiast kupowania nowych egzemplarzy.", "The event is a writing competition.", "Every visitor must buy a book.", "The library will no longer lend books."]
];

const eighthHealth = [
  ["Który plan wspiera sen w tygodniu sprawdzianów?", "", "Wyznaczyć godziny nauki, czas na wyciszenie i stałą porę snu.", "Regularność ułatwia odpoczynek oraz koncentrację w ciągu dnia.", "Zarwać każdą noc, by powtórzyć materiał.", "Zastąpić odpoczynek napojami energetycznymi.", "Przestawiać porę snu o kilka godzin każdej nocy."],
  ["Jak zareagować na internetową poradę obiecującą natychmiastowe wyleczenie każdego?", "", "Sprawdzić źródło, dowody i porównać poradę z wiarygodnymi zaleceniami.", "Obietnica działania u wszystkich nie zastępuje badań i oceny specjalisty.", "Wypróbować poradę, zanim sprawdzisz źródło.", "Zaufać reklamie ze względu na liczbę komentarzy.", "Udostępnić poradę bez czytania."],
  ["Co zrobić, jeśli presja rówieśnicza utrudnia Ci odmowę?", "", "Wyrazić odmowę, odejść z sytuacji i poprosić zaufaną osobę o wsparcie.", "Masz prawo wyznaczyć własne granice.", "Zgodzić się z każdą prośbą.", "Odmówić tylko wtedy, gdy zgodzi się cała grupa.", "Ukryć niebezpieczną sytuację przed dorosłymi."],
  ["Jak możesz wesprzeć osobę, która zgłasza uporczywe nękanie?", "", "Wysłuchać jej, potraktować jej słowa poważnie i pomóc skontaktować się z zaufanym dorosłym.", "Rozmowa i zgłoszenie pomagają zaplanować ochronę i dalsze kroki.", "Zażartować z sytuacji przy całej klasie.", "Udostępnić prywatne wiadomości publicznie.", "Przekonać ją, że rozmowa o tym zawsze pogarsza sprawę."],
  ["Co pomaga wprowadzić regularny ruch do planu dnia?", "", "Wybrać aktywność dostosowaną do możliwości i zaplanować realistyczne pory.", "Aktywność łatwiej utrzymać w bezpiecznym i wykonalnym planie.", "Wykonywać wysiłek mimo ostrego bólu.", "Oceniać każdy trening wyłącznie przez porównanie z innymi.", "Planować tylko ćwiczenia, których nie da się wykonać."],
  ["Co sprzyja zdrowym nawykom żywieniowym?", "", "Regularne, urozmaicone posiłki i odpowiednie nawodnienie.", "Różnorodność ułatwia dostarczanie potrzebnych składników odżywczych.", "Opieranie diety na jednym produkcie.", "Pomijanie wody w dni z aktywnością.", "Zastępowanie posiłków napojami energetycznymi."],
  ["Co można zrobić, gdy napięcie i przygnębienie od dłuższego czasu utrudniają codzienne funkcjonowanie?", "", "Porozmawiać z zaufanym dorosłym i skorzystać ze wsparcia specjalisty.", "Wsparcia można szukać m.in. u pedagoga, psychologa lub lekarza.", "Przestać spać, by znaleźć więcej czasu na zadania.", "Przerwać kontakt ze wszystkimi zaufanymi osobami.", "Opierać decyzję wyłącznie na anonimowym komentarzu."],
  ["Który komunikat wyznacza granicę w rozmowie?", "", "„Nie zgadzam się na takie komentarze. Wrócę do rozmowy, gdy przestaną”.", "Jasne określenie granicy pozwala przedstawić własne potrzeby.", "„Jeśli nie zgadzasz się ze mną, jesteś głupi”.", "„Pokażę całej klasie twoje wiadomości”.", "„Zgadzam się, choć wiem, że później będę żałować”."],
  ["Dlaczego warto robić przerwy podczas długiej nauki przy ekranie?", "", "Przerwy pomagają odpocząć oczom, zmienić pozycję i wrócić do pracy.", "Zmiana obciążenia wspiera komfort i koncentrację.", "Przerwy całkowicie zastępują sen.", "Przerwy uniemożliwiają zapamiętanie materiału.", "Jedynym celem przerwy jest korzystanie z drugiego ekranu."],
  ["Jak ograniczyć wpływ powiadomień na odpoczynek?", "", "Ustawić okres bez powiadomień, zwłaszcza przed snem.", "Ustawienia urządzeń pozwalają chronić wybrany czas odpoczynku.", "Zwiększyć głośność powiadomień po zmroku.", "Sprawdzać telefon po każdym dźwięku.", "Zrezygnować z przerw, gdy powiadomień jest dużo."],
  ["Który przykład pokazuje dobrowolną zgodę na publikację zdjęcia?", "", "Osoba wie, gdzie zdjęcie trafi, i swobodnie się na to zgadza.", "Zgodę warto uzyskać przed udostępnieniem i uszanować odmowę.", "Osoba milczy, a grupa uznaje to za zgodę.", "Ktoś grozi wykluczeniem, jeśli osoba się nie zgodzi.", "Zdjęcie trafia do sieci przed zadaniem pytania."],
  ["Jak rozmawiać z osobą, która opiniuje własne ciało bardzo surowo?", "", "Wysłuchać z szacunkiem i pomóc jej dotrzeć do wsparcia, jeśli doświadcza trudności.", "Życzliwa rozmowa może ułatwić szukanie pomocy bez nacisku i oceniania.", "Porównać ją z wyretuszowanymi zdjęciami.", "Ocenić jej wygląd przy grupie.", "Zachęcić do prób niesprawdzonych diet."]
];
