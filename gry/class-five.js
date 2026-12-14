"use strict";

const classFiveQuizModes = ["myths5", "decimals5", "geometry5", "history5", "biology5", "poland5", "world5",
  "english5", "informatics5", "health5"];
schoolQuizModes.push(...classFiveQuizModes);
Object.assign(puzzleGenerators, {
  myths5: fifthMyths,
  decimals5: fifthDecimals,
  geometry5: fifthGeometry,
  history5: (size, hard) => fourthBank(fifthHistory, size, hard),
  biology5: (size, hard) => fourthBank(fifthBiology, size, hard),
  poland5: fifthPoland,
  world5: (size, hard) => fourthBank(fifthWorld, size, hard),
  english5: fifthEnglish,
  informatics5: fifthInformatics,
  health5: (size, hard) => fourthBank(fifthHealth, size, hard)
});
arcadeGames.writing5 = hard => playWriting(hard, ["writing5", fifthWriting(hard)]);

const fifthMythTexts = [
  ["Dedal zbudował z piór i wosku skrzydła dla siebie i Ikara. Ostrzegł syna, żeby nie wznosił się zbyt blisko słońca. Ikar zachwycił się lotem i poleciał wyżej. Wosk się stopił, a Ikar spadł do morza.", [
    ["Przed czym ostrzegł Dedal?", "Przed lotem zbyt blisko słońca.", "Przed budową skrzydeł.", "Przed wyprawą do lasu.", "Przed rozmową z żeglarzami."],
    ["Co bezpośrednio sprawiło, że Ikar stracił skrzydła?", "Roztopił się wosk spajający pióra.", "Dedal przeciął sznur.", "Ikar oddał skrzydła rybakowi.", "Morze porwało je przed lotem."],
    ["Który motyw pasuje do mitu?", "Zachwyt i lekceważenie przestrogi", "Skrupulatne trzymanie się każdego polecenia", "Budowa mostu przez rzekę", "Poszukiwanie skarbu w ziemi."],
    ["Który element jest fantastyczny?", "Lot człowieka dzięki skrzydłom z piór i wosku.", "Występowanie morza.", "Obecność słońca.", "Rozmowa ojca z synem."]]],
  ["Tezeusz zgłosił się, by zmierzyć się z Minotaurem w labiryncie. Ariadna dała mu kłębek nici. Tezeusz przywiązał koniec nici przy wejściu i rozwijał ją po drodze. Po wyjściu z labiryntu mógł wrócić do pozostałych.", [
    ["Jaką rolę pełniła nić?", "Wyznaczała drogę powrotną.", "Wskazywała mijające godziny.", "Otwierała wszystkie drzwi.", "Miała zastąpić miecz."],
    ["Kto pomógł Tezeuszowi?", "Ariadna", "Ikar", "Syzyf", "Midas"],
    ["Co zrobił przed wejściem w głąb labiryntu?", "Przywiązał koniec nici przy wejściu.", "Wrócił do pozostałych.", "Zapomniał, gdzie jest wejście.", "Zostawił nić przy Minotaurze."],
    ["Co może dziś oznaczać «nić Ariadny»?", "Wskazówkę pomagającą wyjść z trudnej sytuacji.", "Niewykonalną pracę bez końca.", "Nagły wybuch złości.", "Pustą obietnicę."]]],
  ["Syzyf musiał wtaczać ciężki głaz na szczyt góry. Za każdym razem, gdy szczyt był blisko, głaz staczał się na dół. Syzyf wracał po kamień i zaczynał pracę od nowa.", [
    ["Co uniemożliwiało zakończenie pracy?", "Głaz przed szczytem staczał się w dół.", "Syzyf nie miał siły zejść z góry.", "Góra znikała o świcie.", "Ktoś zabierał głaz w południe."],
    ["Co oznacza «syzyfowa praca»?", "Wysiłek, który stale trzeba zaczynać od nowa i który nie daje efektu.", "Przyjemne zajęcie wykonywane wspólnie.", "Pracę nagradzaną od razu.", "Krótki odpoczynek po zadaniu."],
    ["Jak pokazano czas w tej historii?", "To samo zdarzenie powtarza się bez końca.", "Dzieje się dokładnie o jednej określonej godzinie.", "Autor podaje datę zakończenia.", "Czytelnik poznaje dzień urodzin bohatera."],
    ["Gdzie odbywa się główne zdarzenie?", "Na zboczu góry", "W labiryncie", "Na morzu", "Na targu"]]],
  ["W legendzie o smoku wawelskim mieszkańcy Krakowa bali się smoka. W jednej z wersji sprytny szewczyk znalazł sposób, by przechytrzyć stworzenie. Legenda łączy znane miejsce, Wawel, z niezwykłą opowieścią o smoku.", [
    ["Co jest elementem fantastycznym?", "Smok", "Kraków", "Wzgórze Wawel", "Rzemiosło szewskie"],
    ["Co łączy historię z konkretnym miejscem?", "Nazwa Wawel", "Pojawienie się smoka", "Zaskakujący pomysł szewczyka", "Brak dokładnego wieku postaci"],
    ["Dlaczego to legenda?", "Łączy rzeczywiste miejsce z fantastyczną opowieścią.", "Zawiera wyniki pomiarów smoka.", "Jest rozkładem jazdy.", "Opisano w niej wyłącznie dowiedzione zdarzenia."],
    ["Jaką cechę przypisuje się szewczykowi?", "Pomysłowość", "Roztargnienie", "Nieśmiałość", "Obojętność"]]]
];

function fifthMyths(size, hard) {
  const bank = fifthMythTexts.flatMap(([text, tasks]) => tasks.map(task => ({ text, task })));
  return shuffledRounds(bank, size).map(({ text, task: [prompt, answer, ...other] }) => ({
    ...schoolQuiz(prompt, "Przeczytaj lub odsłuchaj opowieść.", answer, other.slice(0, hard ? 3 : 2), "Odpowiedź: " + answer),
    speech: text,
    openText: true
  }));
}

const fifthWritingTopics = [
  {
    title: "Napisz opis postaci.",
    points: ["Przedstaw postać i okoliczności, w których ją poznajesz.", "Nazwij co najmniej dwie cechy i uzasadnij jedną przykładem zachowania.", "Zachowaj kolejność od wyglądu do zachowania albo od ogółu do szczegółu."],
    prompts: [
      ["Opisz Ariadnę z opowieści o labiryncie.", "Ariadna jest bohaterką mitu o Tezeuszu. Jest zaradna i uważna. Przewiduje, że powrót z labiryntu będzie trudny, dlatego daje Tezeuszowi kłębek nici. Jej pomysł pomaga mu odnaleźć wyjście."],
      ["Opisz wynalazcę Dedala.", "Dedal to ojciec Ikara i zdolny wynalazca. Jest pomysłowy, bo buduje skrzydła, i ostrożny, bo uprzedza syna o niebezpieczeństwie. Jego plan wymagał przestrzegania zasad."],
      ["Opisz wybraną postać z własnej historii o wyprawie.", "Przewodniczka w czerwonej kurtce jest spostrzegawcza i spokojna. Kiedy grupa gubi drogę, szuka znaków na drzewach i porównuje je z mapą. Dzięki temu znajduje właściwą ścieżkę."]
    ]
  },
  {
    title: "Napisz opowiadanie z dialogiem.",
    points: ["Ustal miejsce, czas i bohatera.", "Dodaj wypowiedzi przynajmniej dwóch osób.", "Pokaż, jak zdarzenia doprowadziły do zakończenia."],
    prompts: [
      ["Dwie osoby odkrywają dziwną wiadomość w atlasie.", "Po lekcjach Lena i Filip znaleźli kartkę w atlasie.\n– To wygląda jak wskazówka – powiedział Filip.\n– Sprawdźmy nazwę ulicy na mapie – odparła Lena.\nOkazało się, że kartkę zostawiła biblioteka jako zaproszenie do gry terenowej."],
      ["Na szkolnej wystawie zabrakło najważniejszego podpisu.", "Rano Tomek zauważył pustą kartkę przy modelu.\n– Gdzie jest podpis? – zapytała Hania.\n– Napiszmy nowy, zanim przyjdą goście – odpowiedział Tomek.\nPo chwili na stole znów było widać nazwę pracy."],
      ["Bohater musi wybrać drogę przez tajemnicze drzwi.", "W starym domu Iga znalazła dwie pary drzwi.\n– Z lewej słychać kroki – szepnął Janek.\n– Zaczekajmy i zapytajmy, kto tam jest – odpowiedziała.\nZa drzwiami odezwała się opiekunka muzeum."]
    ]
  },
  {
    title: "Napisz ogłoszenie lub zaproszenie.",
    points: ["Podaj cel tekstu, datę, godzinę i miejsce.", "Pisz krótko i jasno.", "Zakończ informacją, kto zaprasza lub organizuje wydarzenie."],
    prompts: [
      ["Zaproś koleżanki i kolegów na grę terenową.", "Zapraszamy klasę V na grę terenową w piątek o 15.30. Spotkanie odbędzie się przy wejściu do szkolnego ogrodu. Weźcie ołówek i notes. Organizatorzy: koło przyrodnicze."],
      ["Ogłoś, że w szkolnej bibliotece odbędzie się wymiana książek.", "W środę o 12.30 w szkolnej bibliotece odbędzie się wymiana książek. Przynieś jedną książkę w dobrym stanie i wybierz inną. Organizuje samorząd uczniowski."],
      ["Zaproś rodzinę na wystawę prac plastycznych.", "Zapraszam rodzinę na wystawę prac klasy V w sobotę o 11.00 w sali 12. Będą prace o krajobrazach świata. Organizatorem jest koło plastyczne."]
    ]
  }
];

function fifthWriting(hard) {
  const tasks = fifthWritingTopics.flatMap(topic => topic.prompts.map(([prompt, model]) => ({ topic, prompt, model })));
  return shuffledRounds(tasks, hard ? 30 : 20).map(task => ["composition", task]);
}

const fifthNumberFormat = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 3 });

function fifthDecimals(size, hard) {
  const format = value => fifthNumberFormat.format(value);
  return shuffledRounds(["ordinary", "decimal", "compare", "of", "mixed"], size).map(type => {
    const denominator = (hard ? [8,20,25,100] : [2,4,5,10])[randomInt(0,3)];
    const numerator = randomInt(1, denominator - 1);
    const a = randomInt(14, hard ? 950 : 99);
    const b = randomInt(2, hard ? 450 : 39);
    const scale = hard ? 100 : 10;
    const decimalQuiz = (prompt, clue, value, others, explanation) => schoolQuiz(prompt, clue, format(value),
      [...new Set(others.filter(other => other !== value).map(format))].slice(0,3), explanation);
    switch (type) {
      case "ordinary":
        return decimalQuiz("Zapisz ułamek w postaci dziesiętnej.", `${numerator}/${denominator}`, numerator / denominator,
          [numerator / denominator * 10, numerator / denominator / 10, numerator / denominator + .1],
          "Rozszerz ułamek do mianownika 10, 100 albo 1000.");
      case "decimal": {
        const subtract = hard && a > b && a % 2 === 0;
        const value = (subtract ? a - b : a + b) / scale;
        return decimalQuiz("Oblicz działanie na ułamkach dziesiętnych.", `${format(a/scale)} ${subtract ? "−" : "+"} ${format(b/scale)}`, value,
          [value * 10, value + .1, value + .01], "Wyrównaj przecinki i licz cyfry na odpowiadających sobie miejscach.");
      }
      case "compare": {
        const left = numerator / denominator, right = b / scale;
        const sign = left === right ? "=" : left < right ? "<" : ">";
        return schoolQuiz("Wstaw właściwy znak.", `${numerator}/${denominator} ? ${format(right)}`, sign,
          ["<",">","="].filter(value => value !== sign), `${numerator}/${denominator} = ${format(left)}.`);
      }
      case "of": {
        const count = denominator * randomInt(2, hard ? 12 : 5);
        const value = count / denominator * numerator;
        return classThreeNumber("Oblicz ułamek danej liczby.", `${numerator}/${denominator} z ${count}`, value,
          `Podziel ${count} przez ${denominator}, a wynik pomnóż przez ${numerator}.`);
      }
      default: {
        const whole = randomInt(1, hard ? 9 : 5);
        const answer = `${whole * denominator + numerator}/${denominator}`;
        return schoolQuiz("Zapisz liczbę mieszaną jako jeden ułamek.", `${whole} i ${numerator}/${denominator}`, answer,
          [`${whole + numerator}/${denominator}`,`${whole * denominator}/${denominator}`,`${whole * denominator + numerator + 1}/${denominator}`],
          `Każda całość to ${denominator}/${denominator}. Dodaj ${numerator}/${denominator}.`);
      }
    }
  });
}

function fifthGeometry(size, hard) {
  return shuffledRounds(["angle","triangle","area","perimeter","box"], size).map(type => {
    const a = randomInt(4, hard ? 20 : 10), b = randomInt(2, hard ? 14 : 8);
    switch (type) {
      case "angle": {
        const values = [30,45,60,90,105,120,150,180];
        const angle = values[randomInt(0,values.length-1)];
        const labels = ["Ostry", "Prosty", "Rozwarty", "Półpełny"];
        const name = labels[angle<90 ? 0 : angle===90 ? 1 : angle<180 ? 2 : 3];
        return schoolQuiz("Jaki to kąt?", angle + "°", name, labels.filter(label => label !== name), `Miara ${angle}° oznacza kąt ${name.toLowerCase()}.`);
      }
      case "triangle": {
        const alpha = randomInt(25,70), beta = randomInt(30,75);
        return classThreeNumber("Ile stopni ma trzeci kąt trójkąta?", `α = ${alpha}°, β = ${beta}°`, 180-alpha-beta,
          `Suma kątów to 180°. Trzeci kąt ma ${180-alpha-beta}°.`);
      }
      case "area":
        return classThreeNumber("Ile cm² wynosi pole?", hard ? `Trójkąt: podstawa ${2*a} cm, wysokość ${b} cm.`
          : `Prostokąt: boki ${a} cm i ${b} cm.`, a*b, hard ? "Pole trójkąta to połowa iloczynu podstawy i wysokości." : "Pomnóż długości boków.");
      case "perimeter":
        return classThreeNumber("Ile cm ma obwód prostokąta?", `Boki: ${a} cm i ${b} cm.`, 2*(a+b), `Dodaj wszystkie cztery boki: 2 × (${a} + ${b}).`);
      default: {
        const c = randomInt(2,6);
        return classThreeNumber("Ile cm³ ma pudełko w kształcie prostopadłościanu?", `Krawędzie: ${a} cm, ${b} cm, ${c} cm.`, a*b*c,
          `Objętość to ${a} × ${b} × ${c} = ${a*b*c} cm³.`);
      }
    }
  });
}

const fifthHistory = [
  ["Dlaczego starożytni Egipcjanie osiedlali się blisko Nilu?", "", "Woda i żyzne gleby pomagały w uprawie.", "Okresowe wylewy rzeki dostarczały wodę i pozostawiały żyzny osad.", "Wokół rzeki nie było wody.", "Nil oddzielał Egipt od oceanu.", "Rzeka służyła wyłącznie do świętowania."],
  ["Jak nazywamy system pisma obrazkowego starożytnego Egiptu?", "", "Hieroglify", "Hieroglify stosowano m.in. w inskrypcjach na świątyniach.", "Alfabet łaciński", "Cyfry rzymskie", "Nutowy zapis muzyczny"],
  ["Która z rzek płynęła przez starożytną Mezopotamię?", "", "Eufrat", "Mezopotamia leżała między Tygrysem i Eufratem.", "Wisła", "Nil", "Dunaj"],
  ["Czym była grecka polis?", "", "Miastem-państwem", "Polis była samodzielną wspólnotą polityczną z ośrodkiem miejskim.", "Nazwą wyłącznie jednego sportu", "Cesarstwem większym niż Rzym", "Wyłącznie budynkiem teatru"],
  ["Z którym miastem łączymy demokrację w starożytnej Grecji?", "", "Ateny", "Obywatele Aten mogli uczestniczyć w zgromadzeniu. Prawa te nie obejmowały wszystkich mieszkańców.", "Sparta", "Rzym", "Aleksandria"],
  ["Gdzie odbywały się starożytne igrzyska olimpijskie?", "", "W Olimpii", "Igrzyska nazwano od miejsca ich rozgrywania.", "W każdym z miast jednocześnie", "W Rzymie", "W Gizie"],
  ["Który wynalazek pomagał Rzymianom doprowadzać wodę do miast?", "", "Akwedukt", "Akwedukty prowadziły wodę z odległych ujęć.", "Piramida", "Amfiteatr", "Sarkofag"],
  ["Jaki język był używany w rzymskiej administracji na zachodzie imperium?", "", "Łacina", "Łacina była językiem prawa i administracji na zachodzie.", "Polski", "Arabski", "Angielski"],
  ["Kogo nazywano seniorem w zależnościach lennych?", "", "Tego, kto nadawał lenno wasalowi.", "Wasal otrzymywał lenno w zamian za określone zobowiązania.", "Tego, kto dostawał złotą koronę za wyścig.", "Tylko mnicha przepisującego księgi.", "Każdego kupca w mieście."],
  ["Czym zajmowali się skrybowie w średniowiecznych klasztorach?", "", "Przepisywaniem ksiąg", "Zanim upowszechnił się druk, wiele ksiąg powstawało przez ręczne przepisywanie.", "Drukowaniem codziennych gazet na maszynach parowych", "Naprawą samochodów", "Żeglugą po oceanie"],
  ["Co ułatwiał cech w średniowiecznym mieście?", "", "Współpracę i organizację pracy rzemieślników.", "Cech zrzeszał rzemieślników wykonujących dany zawód.", "Koronowanie króla.", "Budowę piramid w Egipcie.", "Wydawanie prawa wszystkim państwom."],
  ["Kto przyjął chrzest w 966 roku?", "", "Mieszko I", "Rok 966 jest tradycyjnie przyjmowany jako data chrztu Polski.", "Bolesław Krzywousty", "Kazimierz Wielki", "Władysław Jagiełło"],
  ["Kto został koronowany na pierwszego króla Polski w 1025 roku?", "", "Bolesław Chrobry", "Bolesław Chrobry był pierwszym koronowanym królem Polski.", "Mieszko I", "Władysław Łokietek", "Kazimierz Wielki"],
  ["Który władca założył Akademię Krakowską w 1364 r.?", "", "Kazimierz Wielki", "Założona w 1364 r. akademia dała początek Uniwersytetowi Jagiellońskiemu.", "Bolesław Chrobry", "Mieszko I", "Bolesław Krzywousty"],
  ["Co wydarzyło się wcześniej?", "", "Chrzest Polski w 966 r.", "Rok 966 jest wcześniejszy niż 1025, 1364 i 1410.", "Koronacja Bolesława Chrobrego w 1025 r.", "Założenie Akademii Krakowskiej w 1364 r.", "Bitwa pod Grunwaldem w 1410 r."],
  ["Co wiąże się z rokiem 1410?", "", "Bitwa pod Grunwaldem", "Wojska polsko-litewskie pokonały w tej bitwie armię zakonu krzyżackiego.", "Chrzest Mieszka I", "Konstytucja 3 maja", "Koronacja Bolesława Chrobrego"]
];

const fifthBiology = [
  ["Co odgradza wnętrze komórki od otoczenia?", "", "Błona komórkowa", "Błona otacza komórkę i kontroluje wymianę substancji.", "Cały korzeń", "Kwiat", "Szyszka"],
  ["Która struktura komórki roślinnej jest miejscem fotosyntezy?", "", "Chloroplast", "Chloroplasty zawierają chlorofil, który pochłania energię światła.", "Błona komórkowa", "Ściana komórkowa", "Wodniczka"],
  ["Co wzmacnia komórkę roślinną od zewnątrz?", "", "Ściana komórkowa", "Ściana komórkowa leży na zewnątrz błony i pomaga utrzymać kształt.", "Liść", "Jądro komórkowe", "Wodniczka"],
  ["Jakich substancji roślina potrzebuje do fotosyntezy?", "", "Wody i dwutlenku węgla", "Do fotosyntezy potrzebna jest też energia światła.", "Tylko tlenu i soli", "Wyłącznie cukru", "Piasku i ozonu"],
  ["Co roślina wydziela przy fotosyntezie?", "", "Tlen", "Podczas fotosyntezy roślina wytwarza związki organiczne i wydziela tlen.", "Sól", "Azot w stanie stałym", "Piasek"],
  ["Jaki narząd pobiera wodę z gleby u większości roślin nasiennych?", "", "Korzeń", "Korzenie pobierają wodę i sole mineralne oraz umocowują roślinę.", "Kwiat", "Owoc", "Nasienie"],
  ["Co osłania nasiona u roślin okrytonasiennych?", "", "Owoc", "Owoc rozwija się z zalążni kwiatu i zawiera nasiona.", "Wyłącznie pyłek", "Korzeń palowy", "Każda szyszka w lesie"],
  ["Wskaż roślinę nagonasienną.", "", "Sosna", "Sosna jest rośliną nagonasienną. Jej nasiona dojrzewają na łuskach szyszki.", "Jabłoń", "Fasola", "Tulipan"],
  ["Jak rozmnażają się paprocie w poznawanym cyklu?", "", "Wytwarzają zarodniki.", "U wielu paproci zarodnie widać od spodniej strony liścia.", "Mają owoce z pestkami.", "Dojrzewają w szyszkach.", "Rozmnażają się przez zapylanie kwiatów."],
  ["Który organizm należy do grzybów?", "", "Drożdże", "Drożdże to przykłady grzybów jednokomórkowych.", "Paproć", "Sosna", "Stokrotka"],
  ["Który proces drożdży jest wykorzystywany przy rośnięciu ciasta?", "", "Fermentacja", "W czasie fermentacji powstaje dwutlenek węgla, który tworzy pęcherzyki w cieście.", "Fotosynteza", "Zapylenie", "Kiełkowanie nasion"],
  ["Jak grzyby uzyskują pokarm?", "", "Pobierają związki organiczne z otoczenia.", "Grzyby są cudzożywne.", "Wytwarzają pokarm w chloroplastach.", "Pobierają tylko wodę.", "Wszystkie polują jak drapieżne ptaki."],
  ["Co wspólnego mają komórki roślinne i zwierzęce?", "", "Mają błonę komórkową.", "Błona komórkowa występuje zarówno u roślin, jak i u zwierząt.", "Zawsze mają chloroplasty.", "Zawsze mają ścianę komórkową.", "Wszystkie tworzą węgiel z kamienia."],
  ["Co pomaga rozpoznać mech w terenie?", "", "Niskie kępki z drobnymi listkami", "Mchy bywają niskie i tworzą zwarte skupiska, szczególnie w wilgotnych miejscach.", "Duże owoce z pestką", "Wysokie pnie z szyszkami", "Duże kwiaty z płatkami"],
  ["Które działanie ułatwia przyjrzenie się komórkom pod mikroskopem?", "", "Przygotowanie cienkiego preparatu", "Cienki preparat ułatwia przejście światła przez oglądany materiał.", "Włożenie pod obiektyw całego drzewa", "Zakrycie źródła światła kartonem", "Oglądanie tylko obudowy mikroskopu"]
];

const fifthPolandLocations = [
  ["Tatry",19.96,49.27,"Wysokie szczyty, strome stoki i piętra roślinne."],
  ["Wyżyna Krakowsko-Częstochowska",19.35,50.43,"Wapienne skały, jaskinie i zamki na szlaku Orlich Gniazd."],
  ["Nizina Mazowiecka",21.00,52.46,"Przeważnie płaskie tereny środkowej Polski."],
  ["Pojezierze Mazurskie",21.57,53.91,"Krajobraz licznych jezior polodowcowych na północnym wschodzie."],
  ["Pobrzeże Słowińskie",17.25,54.72,"Mierzeje, jeziora przybrzeżne i ruchome wydmy."],
  ["Warszawa",21.01,52.23,"Wielkomiejski krajobraz stolicy nad Wisłą."],
  ["Wyżyna Śląska",18.98,50.29,"Miejsko-przemysłowy krajobraz aglomeracji śląskiej."],
  ["Wyżyna Lubelska",22.91,51.10,"Krajobraz rolniczy, żyzne gleby i wąwozy lessowe."]
];

function fifthPoland(size, hard) {
  const formats = ["map","description"];
  const bank = fifthPolandLocations.flatMap(location => formats.map(format => ({ location, format })));
  return shuffledRounds(bank, size).map(({ location:[name, longitude, latitude, hint], format }) => {
    const alternatives = shuffled(fifthPolandLocations.map(([label]) => label).filter(label => label !== name));
    const geographicalHint = "Miejsce w " + (latitude > 53 ? "północnej" : latitude < 51 ? "południowej" : "środkowej")
      + (longitude > 21.4 ? " i wschodniej" : longitude < 18.6 ? " i zachodniej" : "") + " części Polski.";
    const puzzle = schoolQuiz(format === "map" ? "Rozpoznaj miejsce zaznaczone na mapie." : "Dopasuj obszar do opisu.",
      format === "description" || !hard ? hint : "", name, alternatives.slice(0, hard ? 3 : 2), name + ". " + hint);
    return format === "map" ? { ...puzzle, map: { longitude, latitude, hint: geographicalHint } } : puzzle;
  });
}

const fifthWorld = [
  ["Jak nazywa się linia dzieląca Ziemię na półkulę północną i południową?", "", "Równik", "Równik ma szerokość geograficzną 0°.", "Południk zerowy", "Zwrotnik Raka", "Koło podbiegunowe"],
  ["Która linia przechodzi przez Greenwich i ma długość geograficzną 0°?", "", "Południk zerowy", "Od tego południka liczymy długość geograficzną.", "Równik", "Zwrotnik Koziorożca", "Koło podbiegunowe"],
  ["Na jakiej półkuli leży punkt o szerokości 35°S?", "", "Południowej", "S to skrót od angielskiego «south», czyli południe.", "Północnej", "Na równiku", "Nie da się tego określić"],
  ["Który ocean leży między Europą i Ameryką Północną?", "", "Ocean Atlantycki", "Atlantyk oddziela Europę od Ameryki Północnej.", "Ocean Indyjski", "Ocean Spokojny", "Ocean Południowy"],
  ["Który kontynent leży wokół bieguna południowego?", "", "Antarktyda", "Antarktydę otacza Ocean Południowy.", "Europa", "Afryka", "Australia"],
  ["Na jakim kontynencie znajdują się Andy?", "", "W Ameryce Południowej", "Andy biegną wzdłuż zachodniej części Ameryki Południowej.", "W Afryce", "W Europie", "W Australii"],
  ["Co opisuje wilgotny las równikowy?", "", "Wysokie temperatury i obfite opady przez cały rok.", "Stałe ciepło i wilgoć sprzyjają bujnej roślinności.", "Długa polarna noc i trwały lód.", "Jedna krótka pora deszczowa i stały brak drzew.", "Wieczny śnieg na całej powierzchni."],
  ["Co wyróżnia sawannę?", "", "Trawy, rozproszone drzewa, pora deszczowa i sucha.", "Sawanny są typowe dla obszarów z wyraźną sezonowością opadów.", "Zawsze gęsty las iglasty.", "Stała pokrywa lodowa.", "Brak roślin przez cały rok."],
  ["Który krajobraz ma rozległe lasy iglaste i występuje na północy Eurazji?", "", "Tajga", "Tajga to strefa lasów borealnych.", "Pustynia gorąca", "Sawanna", "Las równikowy"],
  ["Co najczęściej rośnie w tundrze?", "", "Mchy, porosty i niskie krzewy", "Krótki okres wegetacyjny ogranicza wzrost wysokich drzew.", "Wysokie palmy", "Gęste rośliny lasu równikowego", "Gaje oliwne"],
  ["Która cecha najlepiej pasuje do gorącej pustyni?", "", "Bardzo małe i nieregularne opady", "Niedobór wody jest ważną cechą klimatu pustynnego.", "Codzienne ulewy", "Całoroczny mróz", "Bujny las na całym obszarze"],
  ["Jaki typowy przebieg pogody ma klimat śródziemnomorski?", "", "Gorące, suche lato i łagodniejsza, wilgotna zima", "W tej strefie większość opadów często przypada na chłodniejszą część roku.", "Wszystkie miesiące są jednakowo mroźne.", "Opady występują wyłącznie w lecie.", "Latem i zimą nie ma różnicy temperatur."],
  ["Co zazwyczaj dzieje się z temperaturą przy wchodzeniu wysoko w Himalaje?", "", "Spada wraz ze wzrostem wysokości.", "Wysokość wpływa na warunki i piętrowość roślinności.", "Rośnie bez końca.", "Zawsze pozostaje jednakowa.", "Zależy tylko od długości nazwy szczytu."],
  ["W którym miesiącu w uproszczonych danych spadło najwięcej deszczu?", "Maj: 45 mm · czerwiec: 70 mm · lipiec: 65 mm · sierpień: 52 mm", "W czerwcu", "70 mm jest najwyższą z podanych wartości.", "W maju", "W lipcu", "W sierpniu"],
  ["Które miejsce ma większe opady, jeśli A otrzymuje 1200 mm rocznie, a B 150 mm?", "", "Miejsce A", "Porównaj roczne sumy opadów liczone w tych samych jednostkach.", "Miejsce B", "Oba tyle samo", "Nie da się porównać dwóch wartości w mm"]
];

const fifthEnglishRows = [
  ["Jak często rozmówca chodzi do biblioteki?", "I usually go to the library on Tuesdays.", "Zwykle we wtorki.", "Codziennie rano.", "Nigdy.", "Tylko w soboty."],
  ["Co robią teraz dzieci?", "The children are waiting for the bus.", "Czekają na autobus.", "Jedzą podwieczorek.", "Czytają książkę.", "Grają w domu."],
  ["Które zdanie mówi o codziennej czynności?", "She plays tennis every Friday.", "Ona gra w tenisa w każdy piątek.", "Ona gra teraz w tenisa.", "Ona nie lubi tenisa.", "Ona ogląda piątkowy mecz."],
  ["Dlaczego osoba odmawia zaproszenia?", "I'd love to come, but I have a music lesson.", "Ma lekcję muzyki.", "Nie lubi muzyki.", "Chce kupić instrument.", "Nie słyszy zaproszenia."],
  ["Co oznacza wskazówka dotycząca drogi?", "Go straight on, then turn left at the park.", "Idź prosto, potem skręć w lewo przy parku.", "Skręć w prawo przed szkołą.", "Zawróć przed parkiem.", "Skręć w lewo od razu."],
  ["Ile kosztuje koszulka?", "The T-shirt costs twelve pounds.", "Dwanaście funtów.", "Dwa funty.", "Dwadzieścia funtów.", "Trzydzieści funtów."],
  ["Co chce zamówić rozmówca?", "I'd like a bowl of soup and some water, please.", "Miskę zupy i wodę.", "Dwie szklanki soku.", "Tylko sałatkę.", "Kanapkę i herbatę."],
  ["Na kiedy planują wyjazd?", "We are going on a school trip next Monday.", "Na przyszły poniedziałek.", "Na miniony poniedziałek.", "Na ten piątek.", "Na sobotę."],
  ["Co było wczoraj otwarte do szóstej?", "The museum was open until six yesterday.", "Muzeum.", "Szkoła.", "Basen.", "Piekarnia."],
  ["Który opis pasuje do zdania?", "My brother is taller than me.", "Mój brat jest ode mnie wyższy.", "Jestem wyższy od brata.", "Mój brat jest niższy ode mnie.", "Jesteśmy tego samego wzrostu."],
  ["O której ma zacząć się film?", "The film starts at a quarter to five.", "O 4:45.", "O 5:15.", "O 4:15.", "O 5:45."],
  ["Co trzeba zabrać?", "Bring warm clothes and a bottle of water.", "Ciepłe ubrania i butelkę wody.", "Skakankę i książkę.", "Tylko zeszyt.", "Farby i parasol."],
  ["Co oznacza ogłoszenie?", "Please keep the door closed.", "Zostaw drzwi zamknięte.", "Otwórz drzwi.", "Wymień drzwi.", "Pomaluj drzwi."],
  ["Co proponuje pytanie?", "Shall we meet after school?", "Spotkanie po szkole.", "Spotkanie tylko w wakacje.", "Kupno zeszytu.", "Odrabianie testu dziś wieczorem."]
];

function fifthEnglish(size, hard) {
  return shuffledRounds(fifthEnglishRows, size).map(([prompt, speech, answer, ...other]) => ({
    ...schoolQuiz(prompt, speech, answer, shuffled(other).slice(0, hard ? 3 : 2), "Poprawna odpowiedź: " + answer),
    speech, speechLanguage: "en-GB"
  }));
}

const fifthInformaticsRows = [
  ["Kiedy pętla «powtórz 4 razy» kończy działanie?", "", "Po czterech wykonaniach zawartości.", "Pętla zastępuje przepisanie tych samych poleceń.", "Po pierwszym wykonaniu.", "Po pięciu wykonaniach.", "Nigdy."],
  ["Po co w programie używa się warunku?", "", "Żeby wybrać działanie zależnie od sytuacji.", "Warunek może być spełniony lub niespełniony.", "Żeby zmienić kolor klawiatury.", "Żeby wszystkie polecenia były losowe.", "Żeby nie testować programu."],
  ["Co dobrze sprawdzić w programie wybierającym liczby większe od 10?", "", "Co zwraca dla 9, 10 i 11.", "Przykłady po obu stronach granicy ujawniają typowe błędy.", "Tylko kolor napisu.", "Czy działa dla jednej przypadkowej dużej liczby.", "Tylko nazwę pliku."],
  ["Która formuła oblicza sumę liczb w komórkach A1 i A2?", "", "=A1+A2", "Formułę zaczyna znak =, a znak + dodaje wartości.", "A1+A2 bez znaku =", "=A1-A2", "=A1*A2"],
  ["Co zwykle oznacza adres B3 w arkuszu?", "", "Kolumna B, wiersz 3", "Litera oznacza kolumnę, a liczba wiersz.", "Kolumna 3, wiersz B", "Trzeci arkusz w folderze", "Wiersz 2, kolumna 3"],
  ["Po co uporządkować pliki w folderach?", "", "Żeby łatwiej je znajdować i rozróżniać.", "Nazwy i przejrzysta struktura folderów pomagają w pracy.", "Żeby pliki automatycznie zniknęły.", "Żeby otwierać wyłącznie zdjęcia.", "Żeby wszystkie pliki miały jedną nazwę."],
  ["Co ułatwia czytanie prezentacji?", "", "Krótki tekst, czytelna czcionka i odpowiedni kontrast.", "Czytelność zależy m.in. od wielkości pisma i kontrastu.", "Bardzo drobny tekst.", "Dziesięć jaskrawych czcionek.", "Ukrycie tytułu."],
  ["Co zrobić z wiadomością, która prosi o hasło w linku?", "", "Nie otwierać linku i pokazać wiadomość zaufanemu dorosłemu.", "Taka wiadomość może próbować wyłudzić dane.", "Wpisać w linku hasło od razu.", "Przesłać hasło w odpowiedzi.", "Opublikować hasło, żeby je zweryfikować."],
  ["Co sprawdzasz przed użyciem cudzej grafiki?", "", "Licencję i warunki podania autora.", "Licencja określa, w jakim zakresie wolno użyć materiału.", "Wyłącznie nazwę formatu pliku.", "Tylko numer strony w wyszukiwarce.", "Wyłącznie rozmiar obrazka."]
];

function fifthInformatics(size, hard) {
  const theory = fourthBank(fifthInformaticsRows, size, hard);
  return shuffledRounds(["loop","condition","theory"], size).map((type, index) => {
    const start = randomInt(1,8), step = randomInt(2,5), rounds = randomInt(2,hard ? 6 : 4);
    if (type === "loop") return classThreeNumber("Jaka wartość zostanie w zmiennej x?",
      `x = ${start}; powtórz ${rounds} razy: zwiększ x o ${step}.`, start + rounds * step,
      `${start} + ${rounds} × ${step} = ${start + rounds * step}.`);
    if (type === "condition") {
      const limit = randomInt(3,8);
      const value = start > limit ? start + step : start - 1;
      return classThreeNumber("Jaka będzie wartość x po wykonaniu instrukcji?",
        `x = ${start}. Jeśli x > ${limit}, dodaj ${step}; w przeciwnym razie odejmij 1.`, value,
        start > limit ? "Warunek jest spełniony, więc dodajemy." : "Warunek nie jest spełniony, więc odejmujemy 1.");
    }
    return theory[index];
  });
}

const fifthHealth = [
  ["Który wybór dobrze uzupełnia ruch w ciągu dnia?", "", "Spacer, zabawa w ruchu lub jazda na rowerze stosownie do możliwości", "Regularny ruch może mieć wiele form i warto dobierać go do swoich potrzeb.", "Rezygnacja ze wszystkich przerw", "Zastąpienie aktywności napojem energetycznym", "Spędzenie całego dnia w jednej pozycji"],
  ["Który nawyk sprzyja regularnemu zasypianiu?", "", "Zbliżona pora snu i spokojne wyciszenie wieczorem", "Stałe pory i spokojne zakończenie dnia wspierają higienę snu.", "Codzienne duże zmiany pory snu", "Zostawianie głośnej gry włączonej całą noc", "Picie wieczorem napojów energetycznych"],
  ["Co zrobić po dłuższej pracy przy ekranie?", "", "Zrobić przerwę i spojrzeć w dal albo się poruszać.", "Przerwa pozwala odpocząć oczom i zmienić pozycję ciała.", "Przejść natychmiast na drugi ekran.", "Przysunąć oczy do monitora.", "Zrezygnować z przerw."],
  ["Który zestaw najbardziej urozmaica posiłek?", "", "Kanapka, warzywo, owoc i woda", "Wybieraj różne produkty, w tym warzywa i owoce, oraz wodę.", "Tylko kilka cukierków", "Wyłącznie słodzony napój", "Tylko chipsy"],
  ["Gdzie sprawdzisz, czy produkt zawiera składnik, na który masz alergię?", "", "W wykazie składników, z pomocą zaufanego dorosłego", "Warto sprawdzić oznaczenia na opakowaniu i zapytać dorosłego.", "Na podstawie koloru opakowania", "Przez próbowanie bez sprawdzenia", "Tylko na podstawie ceny"],
  ["Co pomaga, gdy kolega mówi o swoim smutku?", "", "Wysłuchać i w razie potrzeby pomóc zwrócić się do dorosłego.", "Słuchanie i kontakt z zaufanym dorosłym dają wsparcie.", "Wyśmiać go przy klasie.", "Udostępnić jego wiadomość publicznie.", "Kazać mu nie mówić nikomu."],
  ["Co jest przykładem wyznaczenia granicy w rozmowie?", "", "Powiedzenie spokojnie: «Nie chcę teraz o tym mówić».", "Możesz nazwać swoją granicę z szacunkiem do drugiej osoby.", "Zmuszenie kolegi do odpowiedzi.", "Ujawnienie jego sekretu.", "Wyśmianie odmowy."],
  ["Jak wybrać wiarygodną informację o zdrowiu?", "", "Sprawdzić autora i porównać z materiałem instytucji zdrowotnej.", "Źródło i autor pomagają ocenić wiarygodność.", "Wierzyć każdemu popularnemu filmowi.", "Wybrać najgłośniejszy nagłówek.", "Ufać tylko reklamie produktu."],
  ["Co zrobić, jeśli pewna sytuacja w sieci mocno Cię niepokoi?", "", "Przerwać kontakt i poprosić zaufanego dorosłego o pomoc.", "Wspólna ocena sytuacji pomaga zadbać o bezpieczeństwo.", "Pozostać samemu z problemem.", "Podać obcej osobie swój adres.", "Rozesłać jej wszystkie prywatne zdjęcia."],
  ["Co warto zaplanować na dłuższy spacer w ciepły dzień?", "", "Wodę i przerwy odpowiednie do warunków.", "Przygotowanie napoju i odpoczynku pomaga zadbać o siebie.", "Wyłącznie słodycze.", "Picie dopiero następnego dnia.", "Brak odpoczynku bez względu na samopoczucie."],
  ["Który sposób pomaga dbać o higienę rąk przed posiłkiem?", "", "Umycie dłoni wodą i mydłem", "Woda i mydło pomagają usunąć zabrudzenia.", "Wytarcie dłoni o spodnie", "Dotknięcie tylko suchego ręcznika", "Opłukanie samego rękawa"],
  ["Co możesz zrobić, gdy stresuje Cię zadanie szkolne?", "", "Podzielić pracę na kroki i poprosić o wsparcie.", "Mniejsze kroki ułatwiają rozpoczęcie pracy, a zaufana osoba może pomóc.", "Odkładać wszystko w tajemnicy.", "Uniemożliwić pracę kolegom.", "Skończyć wszystkie inne zajęcia bez odpoczynku."]
];
