"use strict";

const classSevenQuizzes = {
  literature7: (size, hard) => fourthBank(seventhLiterature, size, hard),
  algebra7: seventhAlgebra,
  history7: (size, hard) => fourthBank(seventhHistory, size, hard),
  poland7: seventhPoland,
  body7: (size, hard) => fourthBank(seventhBody, size, hard),
  physics7: seventhPhysics,
  chemistry7: seventhChemistry,
  english7: (size, hard) => fourthBank(seventhEnglish, size, hard).map(question => ({
    ...question, speech: question.clue, speechLanguage: "en-GB"
  })),
  algorithms7: seventhAlgorithms,
  health7: (size, hard) => fourthBank(seventhHealth, size, hard)
};
schoolQuizModes.push(...Object.keys(classSevenQuizzes));
Object.assign(puzzleGenerators, classSevenQuizzes);

function seventhAlgebra(size, hard) {
  return shuffledRounds(["value", "power", "root", "percent", "expression"], size).map(type => {
    const a = randomInt(2, hard ? 12 : 7), b = randomInt(2, 6);
    switch (type) {
      case "value": {
        const x = hard ? -b : b, y = a + b;
        return classThreeNumber("Oblicz wartość wyrażenia.", `x = ${x}, y = ${y}. Oblicz ${a}x + y.`,
          a * x + y, `${a} · (${x}) + ${y} = ${a * x + y}.`);
      }
      case "power": {
        const exponent = hard ? b + 1 : b;
        return classThreeNumber("Podaj wykładnik po uproszczeniu iloczynu.", `${a}^${b} · ${a}^${exponent} = ${a}^?`,
          b + exponent, "Przy mnożeniu potęg o tej samej podstawie dodaj wykładniki.");
      }
      case "root": {
        const degree = hard ? 3 : 2;
        return classThreeNumber("Oblicz pierwiastek.", `${hard ? "∛" : "√"}${a ** degree}`, a,
          `${a} do potęgi ${degree} daje ${a ** degree}.`);
      }
      case "percent": {
        const price = (a + 3) * 20, rate = b * 5, discount = price * rate / 100;
        return hard
          ? classThreeNumber("Ile kosztuje produkt po obniżce?", `Cena ${price} zł, obniżka ${rate}%.`,
            price - discount, `${rate}% ceny to ${discount} zł. Odejmij tę kwotę od ceny.`)
          : classThreeNumber("Ile złotych wynosi obniżka?", `Cena ${price} zł, obniżka ${rate}%.`,
            discount, `${price} · ${rate} ÷ 100 = ${discount}.`);
      }
      default:
        return schoolQuiz("Zapisz obwód prostokąta.", `Boki mają długości x oraz ${a}x + ${b}.`,
          `${2 * (a + 1)}x + ${2 * b}`, [`${a + 1}x + ${b}`, `${2 * a}x + ${2 * b}`, `${2 * (a + 1)}x + ${b}`],
          "Dodaj długości dwóch różnych boków i pomnóż sumę przez 2.");
    }
  });
}

function seventhPhysics(size, hard) {
  const facts = fourthBank(seventhPhysicsFacts, size, hard);
  return shuffledRounds(["speed", "acceleration", "density", "force", "facts"], size).map((type, i) => {
    const a = randomInt(2, hard ? 14 : 8), b = randomInt(2, 9);
    switch (type) {
      case "speed":
        return hard
          ? classThreeNumber("Oblicz prędkość w km/h.", `Rower przejechał ${a * b} km w ${b * 15} min.`, a * 4,
            `Czas w godzinach to ${b}/4 h. Prędkość to droga podzielona przez czas.`)
          : classThreeNumber("Oblicz prędkość w m/s.", `Przebyto ${a * b} m w ${b} s.`, a, "Podziel drogę przez czas.");
      case "acceleration": {
        const start = hard ? b : 0;
        return classThreeNumber("Oblicz przyspieszenie w m/s².", `Prędkość wzrosła z ${start} do ${start + a * b} m/s w ${b} s.`,
          a, "Podziel zmianę prędkości przez czas, w którym nastąpiła.");
      }
      case "density":
        return classThreeNumber("Oblicz gęstość w g/cm³.", `Masa ${a * b * 10} g, objętość ${b * 10} cm³.`, a,
          "Gęstość to masa podzielona przez objętość.");
      case "force":
        return classThreeNumber("Podaj wartość siły wypadkowej w niutonach.", `Siły ${a + b} N i ${b} N działają wzdłuż tej samej prostej ${hard ? "w przeciwnych zwrotach" : "w tym samym zwrocie"}.`,
          hard ? a : a + 2 * b, hard ? "Odejmij wartości sił." : "Dodaj wartości sił.");
      default:
        return facts[i];
    }
  });
}

function seventhChemistry(size, hard) {
  const facts = fourthBank(seventhChemistryFacts, size, hard);
  return shuffledRounds(["atom", "mixture", "formula", "facts", "facts"], size).map((type, i) => {
    if (type === "atom") {
      const [symbol, z, mass] = shuffled([["C", 6, 12], ["Na", 11, 23], ["Cl", 17, 35], ["Mg", 12, 24], ["K", 19, 39], ["O", 8, 16]])[0];
      return classThreeNumber(hard ? "Ile neutronów ma jądro tego izotopu?" : "Ile protonów ma jądro?",
        `${symbol}. Liczba atomowa ${z}, liczba masowa ${mass}.`, hard ? mass - z : z,
        hard ? "Liczba neutronów to liczba masowa minus liczba atomowa." : "Liczba atomowa to liczba protonów.");
    }
    if (type === "mixture") {
      const mass = randomInt(2, 8) * 50, rate = randomInt(1, 8) * 2;
      const solute = mass * rate / 100;
      return classThreeNumber(hard ? "Ile gramów soli zawiera roztwór?" : "Podaj stężenie procentowe roztworu.",
        hard ? `${mass} g roztworu o stężeniu ${rate}%.` : `${solute} g soli w ${mass} g roztworu.`,
        hard ? solute : rate, "Stężenie procentowe to masa substancji podzielona przez masę roztworu i pomnożona przez 100%.");
    }
    if (type === "formula") {
      const [formula, element, count] = shuffled([["CO₂", "tlenu", 2], ["H₂O", "wodoru", 2], ["NH₃", "wodoru", 3], ["CH₄", "wodoru", 4], ["O₂", "tlenu", 2]])[0];
      const molecules = randomInt(hard ? 3 : 1, hard ? 8 : 3);
      return classThreeNumber(`Ile łącznie atomów ${element} zawiera podana liczba cząsteczek?`,
        `${molecules} × ${formula}`, molecules * count, `Pomnóż liczbę cząsteczek przez ${count}.`);
    }
    return facts[i];
  });
}

function seventhAlgorithms(size, hard) {
  const facts = fourthBank(seventhAlgorithmFacts, size, hard);
  return shuffledRounds(["maximum", "loop", "spreadsheet", "facts"], size).map((type, i) => {
    const values = shuffled(Array.from({ length: 10 }, (_, n) => n + 1)).slice(0, 4);
    if (type === "maximum") {
      const limit = hard ? 6 : 4;
      return classThreeNumber("Ile elementów wypisze program?", `Dane: ${values.join(", ")}. Wypisz każdą liczbę większą od ${limit}.`,
        values.filter(value => value > limit).length, "Sprawdź warunek osobno dla każdego elementu.");
    }
    const [a, b, repeats] = values;
    if (type === "loop") {
      const step = hard ? -b : b;
      return classThreeNumber("Jaka będzie końcowa wartość x?", `x = ${a}. Powtórz ${repeats} razy: x ← x ${hard ? "−" : "+"} ${b}.`,
        a + step * repeats, `Zmiana o ${step} następuje ${repeats} razy.`);
    }
    if (type === "spreadsheet") {
      return classThreeNumber("Jaki wynik pokaże arkusz?", `A1 = ${a}, A2 = ${b}, B1 = ${repeats}. Formuła: ${hard ? "=SUMA(A1:A2)*B1" : "=A1+A2*B1"}.`,
        hard ? (a + b) * repeats : a + b * repeats,
        hard ? "SUMA dodaje wartości z A1 i A2. Potem wynik mnożymy przez B1." : "Wykonaj mnożenie przed dodawaniem.");
    }
    return facts[i];
  });
}

const seventhLiterature = [
  ["Co rozpoczyna otwarty spór sąsiadów w „Zemście”?", "", "Naprawa muru granicznego", "Rozkaz naprawienia wspólnego muru prowadzi do starcia ludzi Rejenta z Cześnikiem.", "Pojedynek Papkina z Wacławem", "Sprzedaż zamku przez Klarę", "Podróż Podstoliny"],
  ["Jaki związek łączy Klarę i Wacława w „Zemście”?", "", "Są zakochani", "Ich małżeństwo pomaga zakończyć konflikt sąsiadów.", "Są rodzeństwem", "Są sąsiadami bez więzi osobistej", "Konkurują o urząd"],
  ["Który bohater „Zemsty” przechwala się odwagą, lecz często ulega strachowi?", "", "Papkin", "Rozbieżność między jego słowami a działaniem buduje komizm.", "Rejent", "Wacław", "Dyndalski"],
  ["Co jest przykładem komizmu sytuacyjnego w „Zemście”?", "", "Cześnik dyktuje list Dyndalskiemu, który zapisuje nawet jego przerywniki", "Zabawne nieporozumienie wynika z przebiegu sceny.", "Podział tekstu na akty", "Zamieszkanie bohaterów w zamku", "Samo występowanie narracji"],
  ["Jaką rolę pełnią didaskalia w dramacie?", "", "Podają wskazówki dotyczące gry lub sceny", "Mogą opisywać gesty, miejsce i sposób wypowiadania kwestii.", "Zawsze są kwestiami narratora", "Zastępują wszystkie dialogi", "Są zestawem rymów na końcu"],
  ["Co ma zadecydować o wyborze żony przez Kirkora w „Balladynie”?", "", "Wynik zbierania malin", "Siostry mają współzawodniczyć o to, która pierwsza zbierze pełny dzban.", "Wyścig konny", "Rzut pierścieniem", "Głosowanie mieszkańców"],
  ["Która postać „Balladyny” należy do świata fantastycznego?", "", "Goplana", "Goplana jest nimfą związaną z jeziorem Gopło.", "Alina", "Kirkor", "Wdowa"],
  ["Czym jest tragizm finału „Balladyny”?", "", "Bohaterka jako sędzia wydaje wyroki dotyczące czynów, których sama dokonała", "Rozdzielenie roli sędziego i sprawcy kończy się wraz z karą.", "Bohaterka zostaje uniewinniona przez Alinę", "Kirkor wygrywa konkurs zbierania malin", "Goplana zostaje królową"],
  ["Co robią postacie zebrane w kaplicy w II części „Dziadów”?", "", "Przywołują duchy i próbują im pomóc", "Guślarz prowadzi obrzęd i spotkania z duchami.", "Obierają nowego króla", "Odgrywają komedię dla gości", "Przygotowują zawody"],
  ["Kim są Józio i Rózia w II części „Dziadów”?", "", "Duchami lekkimi", "Dzieci nie zaznały goryczy i proszą o ziarna gorczycy.", "Duchami ciężkimi", "Pomocnikami Guślarza żyjącymi we wsi", "Opiekunami Widma"],
  ["Jaki środek stylistyczny występuje w zdaniu „Miasto zasnęło”?", "", "Uosobienie", "Miasto przedstawiono jak postać, która zasypia.", "Wyliczenie", "Onomatopeja", "Pytanie retoryczne"],
  ["Które zdanie ma charakter argumentu?", "Teza: warto organizować wymianę książek w szkole.", "Wymiana umożliwia zdobycie książek uczniom, którzy mają ograniczony budżet.", "Argument uzasadnia tezę, wskazując konkretną korzyść.", "Uważam, że wymiana ma sens.", "Czy każdy z nas ma książki?", "Zacznę od wyjaśnienia tematu."],
  ["Który fragment jest zdaniem złożonym podrzędnie?", "", "Zostanę w domu, ponieważ pada.", "Część z „ponieważ” odpowiada na pytanie o przyczynę.", "Wyszedłem i wróciłem.", "Zapadł zmrok, zięby ucichły.", "Wróciłem późnym wieczorem."],
  ["Które zdanie jest wypowiedzią w mowie zależnej?", "", "Maja powiedziała, że wróci przed obiadem.", "Narrator przytacza treść słów Mai bez cytowania ich dosłownie.", "Maja powiedziała: „Wrócę przed obiadem”.", "„Wrócę przed obiadem” – powiedziała Maja.", "Maja wraca przed obiadem."]
];

const seventhHistory = [
  ["Które decyzje były związane z kongresem wiedeńskim?", "", "Utworzenie Królestwa Polskiego połączonego z Rosją", "Car rosyjski stał się królem powstałego w 1815 r. Królestwa Polskiego.", "Uchwalenie Konstytucji 3 maja", "Powstanie II Rzeczypospolitej", "Utworzenie Legionów we Włoszech"],
  ["Co zmieniło się w produkcji podczas rewolucji przemysłowej?", "", "Wzrosło znaczenie fabryk i maszyn", "Mechanizacja i fabryki przeobraziły produkcję oraz warunki pracy.", "Zanikły miasta przemysłowe", "Produkcja wróciła wyłącznie do domów", "Przestano używać węgla"],
  ["Co przyspieszyło rozwój miast przemysłowych?", "", "Migracje ludności do ośrodków z fabrykami", "Robotnicy przenosili się tam, gdzie mogli znaleźć pracę.", "Likwidacja transportu kolejowego", "Upowszechnienie pracy zdalnej", "Odpływ całej ludności miast na wieś"],
  ["Które wydarzenie rozpoczęło się w nocy z 29 na 30 listopada 1830 r.?", "", "Powstanie listopadowe", "Wystąpienie rozpoczęło się w Warszawie.", "Powstanie styczniowe", "Powstanie kościuszkowskie", "Powstanie wielkopolskie"],
  ["Jak nazywa się fala wyjazdów po klęsce powstania listopadowego?", "", "Wielka Emigracja", "Jednym z głównych ośrodków polskiej emigracji stał się Paryż.", "Wiosna Ludów", "Praca organiczna", "Branka"],
  ["Co bezpośrednio przyspieszyło wybuch powstania styczniowego?", "", "Branka", "Przymusowy pobór do wojska rosyjskiego przyspieszył decyzję o wystąpieniu.", "Obrady kongresu wiedeńskiego", "Upadek Paryża", "Zniesienie autonomii Galicji"],
  ["Jaki charakter miały walki w powstaniu styczniowym?", "", "Głównie partyzancki", "Oddziały powstańcze prowadziły rozproszone działania i potyczki.", "Wyłącznie morski", "Wyłącznie oblężniczy", "Głównie powietrzny"],
  ["Co oznaczała rusyfikacja w szkolnictwie?", "", "Narzucanie języka rosyjskiego i ograniczanie polszczyzny", "Była narzędziem polityki władz zaboru rosyjskiego.", "Przywrócenie polszczyzny we wszystkich szkołach", "Wprowadzenie wyłącznie języka francuskiego", "Rozszerzenie autonomii Galicji"],
  ["Który przykład pasuje do pracy organicznej?", "", "Zakładanie spółdzielni i rozwijanie gospodarki", "Praca organiczna miała wzmacniać społeczeństwo przez rozwój gospodarczy i edukacyjny.", "Organizowanie wyłącznie działań zbrojnych", "Zastępowanie polskich szkół rosyjskimi", "Prowadzenie obrad kongresu"],
  ["Jak nazywano ruchy rewolucyjne w Europie w 1848 r.?", "", "Wiosna Ludów", "Łączyły postulaty polityczne, społeczne i narodowe.", "Wielka Emigracja", "Wojna secesyjna", "Rewolucja październikowa"],
  ["W którym roku ogłoszono powstanie Cesarstwa Niemieckiego?", "", "1871", "Zjednoczenie Niemiec dokonało się przy dominującej roli Prus.", "1815", "1863", "1918"],
  ["Które państwo ogłosiło powstanie zjednoczonego królestwa w 1861 r.?", "", "Włochy", "W 1861 r. proklamowano Królestwo Włoch.", "Niemcy", "Stany Zjednoczone", "Rosja"],
  ["Co jest bezpośrednim następstwem wojny secesyjnej i przyjęcia XIII poprawki w USA?", "", "Zniesienie niewolnictwa, z wyjątkiem kary za przestępstwo", "XIII poprawka z 1865 r. wprowadziła konstytucyjny zakaz niewolnictwa z określonym wyjątkiem.", "Odzyskanie przez USA niepodległości", "Rozpad Stanów Zjednoczonych na stałe", "Początek wojen napoleońskich"],
  ["Które wydarzenie stało się bezpośrednim impulsem do kryzysu przed I wojną światową?", "", "Zamach w Sarajewie", "Zabójstwo Franciszka Ferdynanda w 1914 r. poprzedziło kryzys lipcowy.", "Wybuch powstania styczniowego", "Kongres wiedeński", "Ogłoszenie XIII poprawki w USA"],
  ["Co wyróżniało wojnę pozycyjną na froncie zachodnim?", "", "Linie okopów i ograniczone przesunięcia frontu", "Oddziały przez dłuższy czas zajmowały umocnione pozycje.", "Wyłączne działania na morzu", "Brak umocnień", "Stałe przemieszczanie się obu armii bez linii frontu"],
  ["Która data jest polskim Narodowym Świętem Niepodległości?", "", "11 listopada", "Upamiętnia odzyskanie niepodległości w 1918 r.", "3 maja", "1 września", "22 stycznia"]
];

const seventhBody = [
  ["Gdzie zachodzi wymiana gazowa między powietrzem a krwią?", "", "W pęcherzykach płucnych", "Ich cienkie ściany ułatwiają dyfuzję gazów.", "W przełyku", "W krtani", "W tchawicy"],
  ["Co przede wszystkim transportuje tlen we krwi?", "", "Hemoglobina w krwinkach czerwonych", "Hemoglobina wiąże tlen i pozwala przenosić go do tkanek.", "Płytki krwi", "Ślina", "Komórki kostne"],
  ["Dokąd prawa komora serca tłoczy krew?", "", "Do płuc", "Krew płynie tętnicami płucnymi do płuc w małym obiegu.", "Bezpośrednio do mózgu", "Do aorty", "Do lewego przedsionka przez zastawkę"],
  ["Gdzie wchłania się większość składników odżywczych?", "", "W jelicie cienkim", "Kosmki jelitowe zwiększają powierzchnię wchłaniania.", "W przełyku", "W jamie ustnej", "W tchawicy"],
  ["Co zwiększa powierzchnię wchłaniania w jelicie cienkim?", "", "Kosmki jelitowe", "Ich budowa zwiększa powierzchnię kontaktu.", "Ścięgna", "Zastawki żylne", "Pęcherzyki płucne"],
  ["Gdzie powstaje żółć?", "", "W wątrobie", "Wątroba wytwarza żółć, a pęcherzyk żółciowy ją magazynuje.", "W żołądku", "W śledzionie", "W pęcherzyku płucnym"],
  ["Który narząd filtruje krew i wytwarza mocz?", "", "Nerka", "Nerki pomagają regulować gospodarkę wodno-mineralną.", "Pęcherz moczowy", "Wątroba", "Trzustka"],
  ["Jaka jest podstawowa funkcja ścięgna?", "", "Łączy mięsień z kością", "Ścięgno przekazuje siłę mięśnia na kość.", "Produkuje krwinki czerwone", "Łączy pęcherzyki płucne", "Wytwarza płyn trawienny"],
  ["Który narząd wytwarza insulinę?", "", "Trzustka", "Insulina pomaga regulować stężenie glukozy we krwi.", "Płuco", "Nerka", "Jelito grube"],
  ["Czym jest neuron?", "", "Komórką układu nerwowego", "Neurony przekazują sygnały.", "Płytką krwi", "Elementem szkliwa", "Mięśniem serca"],
  ["Który element oka reguluje ilość wpadającego światła?", "", "Tęczówka", "Zmienia średnicę źrenicy, przez którą przechodzi światło.", "Siatkówka", "Nerw wzrokowy", "Kanalik łzowy"],
  ["Jaka jest funkcja płytek krwi?", "", "Biorą udział w krzepnięciu krwi", "Pomagają ograniczyć utratę krwi po uszkodzeniu naczynia.", "Trawią skrobię", "Tłoczą krew do płuc", "Wydzielają insulinę"],
  ["Po co naczyniom żylnym w kończynach zastawki?", "", "Pomagają zapobiegać cofaniu się krwi", "Wspomagają powrót krwi w kierunku serca.", "Umożliwiają trawienie tłuszczu", "Produkują tlen", "Zwiększają pojemność płuc"],
  ["Co łączy układ oddechowy i krążenia w dostarczaniu tlenu?", "", "Tlen przenika do krwi w płucach i jest transportowany do komórek", "Płuca umożliwiają wymianę gazową, a krążenie rozprowadza tlen.", "Oba układy wytwarzają tlen w żołądku", "Serce pobiera tlen bezpośrednio z atmosfery", "W płucach tlen jest zamieniany na glukozę"]
];

const seventhPolandFacts = [
  ["Dlaczego klimat Polski nazywa się przejściowym?", "", "Ścierają się tu wpływy oceaniczne i kontynentalne", "Oba wpływy pomagają wyjaśnić zróżnicowanie klimatu między zachodem a wschodem.", "Dominuje klimat równikowy", "Cały kraj leży w klimacie pustynnym", "W całym kraju występuje klimat morski bez wpływu lądu"],
  ["Jak powstała znaczna część jezior na pojezierzach Polski?", "", "W wyniku działalności lądolodu i jego wód", "Wiele zagłębień jeziornych wiąże się z ostatnim zlodowaceniem.", "Po wybuchach czynnych wulkanów", "Na skutek ruchu pływów oceanu", "Przez sztuczne przekopanie wszystkich niecek"],
  ["Dlaczego woda Bałtyku ma niższe zasolenie niż otwarty ocean?", "", "Dopływają rzeki, a wymiana wód z oceanem jest ograniczona", "Cieśniny duńskie ograniczają dopływ bardziej słonych wód oceanicznych.", "W Bałtyku nie ma połączenia z żadnym morzem", "Do Bałtyku nie wpływają rzeki", "Sól szybko odparowuje z powierzchni"],
  ["Który zestaw zawiera dwie rzeki z dorzecza Wisły?", "", "San i Narew", "San uchodzi do Wisły, a Narew poprzez swoje ujście także zasila Wisłę.", "Warta i Nysa Łużycka", "Bóbr i Warta", "Odra i Bóbr"],
  ["Która z rzek wpada do Odry?", "", "Warta", "Warta uchodzi do Odry w Kostrzynie nad Odrą.", "San", "Dunajec", "Wieprz"],
  ["Co oznacza gęstość zaludnienia wynosząca 120 os./km²?", "", "Na 1 km² przypada średnio 120 mieszkańców", "Gęstość zaludnienia to liczba mieszkańców podzielona przez powierzchnię.", "Każda miejscowość ma 120 mieszkańców", "Badane województwo ma dokładnie 120 km²", "Co roku przybywa 120 osób"],
  ["Który przykład należy do sektora usług?", "", "Przewóz pasażerów koleją", "Transport świadczy usługi dla ludności i przedsiębiorstw.", "Uprawa żyta", "Wydobycie węgla", "Produkcja stali"],
  ["Które działanie może ograniczyć szybki spływ wody po ulewie?", "", "Zwiększenie retencji wodnej", "Zatrzymywanie części wody spowalnia odpływ do rzeki.", "Uszczelnianie terenu asfaltem", "Usuwanie roślinności przybrzeżnej", "Skracanie wszystkich koryt rzek"],
  ["Które miasto jest stolicą województwa lubelskiego?", "", "Lublin", "To siedziba władz wojewódzkich.", "Rzeszów", "Kielce", "Białystok"],
  ["Który region jest silnie kojarzony z wydobyciem węgla kamiennego?", "", "Górny Śląsk", "Górnośląskie Zagłębie Węglowe to ważny obszar wydobywczy.", "Wybrzeże Słowińskie", "Kraina Wielkich Jezior Mazurskich", "Żuławy Wiślane"],
  ["Który park narodowy chroni m.in. wydmy wędrujące przy Bałtyku?", "", "Słowiński Park Narodowy", "Leży na środkowym wybrzeżu.", "Tatrzański Park Narodowy", "Kampinoski Park Narodowy", "Pieniński Park Narodowy"],
  ["Co oznacza dodatnie saldo migracji?", "", "Więcej osób przybyło, niż wyjechało", "Saldo migracji to różnica między napływem a odpływem ludności.", "Więcej osób wyjechało, niż przybyło", "Liczba urodzeń jest większa od liczby zgonów", "Wszystkie osoby pozostały na miejscu"]
];

const seventhPhysicsFacts = [
  ["Co jest jednostką siły w układzie SI?", "", "Niuton", "Symbol niutona to N.", "Dżul", "Paskal", "Wat"],
  ["Co opisuje bezwładność?", "", "Tendencję ciała do zachowania spoczynku lub ruchu jednostajnego prostoliniowego", "Zmiana ruchu wymaga niezerowej siły wypadkowej.", "Zdobywanie energii bez oddziaływań", "Stałe zwiększanie prędkości każdej rzeczy", "Zanik masy po zatrzymaniu"],
  ["Kiedy dwie siły przyłożone do jednego ciała mogą się równoważyć?", "", "Mają tę samą wartość i kierunek oraz przeciwne zwroty", "Ich suma wektorowa jest wtedy zerowa.", "Mają dwukrotnie różne wartości i ten sam zwrot", "Są prostopadłe i obie niezerowe", "Obie działają w tym samym zwrocie"],
  ["Co oznacza odcinek poziomy na wykresie drogi w funkcji czasu?", "", "Droga w tym przedziale się nie zwiększa", "Ciało pozostaje w spoczynku w przyjętym układzie odniesienia.", "Prędkość stale rośnie", "Droga rośnie skokowo w każdej sekundzie", "Ciało wraca do początku"],
  ["Czym różnią się droga i tor ruchu?", "", "Droga to długość przebytej części toru, a tor to linia ruchu", "Tor opisuje przebieg ruchu, droga ma jednostkę długości.", "Tor to czas, a droga to prędkość", "Droga i tor to zawsze to samo", "Droga to siła, a tor to masa"],
  ["Kiedy pasażer siedzący w jadącym autobusie pozostaje w spoczynku?", "", "Względem swojego fotela", "Ruch i spoczynek zależą od przyjętego układu odniesienia.", "Względem drzewa przy drodze", "Względem przystanku", "Względem nieruchomego znaku drogowego"]
];

const seventhChemistryFacts = [
  ["Jak oddzielić nierozpuszczony piasek od wody?", "", "Przez sączenie", "Filtr zatrzymuje ziarenka piasku, a woda przepływa.", "Przez dodanie cukru", "Przez mieszanie", "Przez sprężanie"],
  ["Która substancja jest pierwiastkiem chemicznym?", "", "Tlen", "Tlen składa się z atomów o tej samej liczbie protonów.", "Woda", "Chlorek sodu", "Dwutlenek węgla"],
  ["Co powstaje po rozpuszczeniu cukru w wodzie?", "", "Mieszanina jednorodna", "Roztwór cukru jest jednolity w całej objętości.", "Nowy pierwiastek", "Mieszanina samych gazów", "Jednorodny pierwiastek metaliczny"],
  ["Co jest przemianą fizyczną?", "", "Topnienie lodu", "Zmienia się stan skupienia wody.", "Rdzewienie żelaza", "Spalanie papieru", "Rozkład nadtlenku wodoru"],
  ["Co jest składnikiem powietrza występującym w największej ilości?", "", "Azot", "Azot stanowi około 78% objętości suchego powietrza.", "Tlen", "Dwutlenek węgla", "Argon"],
  ["Co odczytasz z numeru okresu w układzie okresowym dla atomu w stanie podstawowym?", "", "Liczbę obsadzonych powłok elektronowych", "Numer okresu odpowiada liczbie powłok zajętych przez elektrony w neutralnym atomie w stanie podstawowym.", "Dokładną liczbę neutronów", "Liczbę masową pojedynczego izotopu", "Temperaturę topnienia"]
];

const seventhEnglish = [
  ["Która odpowiedź pasuje do pytania o drogę?", "Excuse me, how do I get to the library?", "Go straight and turn left at the lights.", "To wskazówka dotycząca drogi.", "I read it last year.", "The bus is blue.", "It belongs to my sister."],
  ["Wybierz naturalną reakcję na zaproszenie.", "Would you like to come to the film club on Friday?", "I'd love to. What time does it start?", "Zwrot «I'd love to» pozwala uprzejmie przyjąć zaproszenie.", "I went there yesterday.", "Where is my ticket from last week?", "It's more expensive than mine."],
  ["Która odpowiedź wskazuje na zwyczaj?", "What do you usually do after school?", "I usually go cycling with a friend.", "Usually opisuje czynność powtarzalną.", "I'm cycling right now.", "I cycled once last year.", "I will buy a bike tomorrow."],
  ["Które zdanie opisuje zakończone wydarzenie?", "Tell me about your trip last weekend.", "We took a train to Gdańsk.", "Took jest formą past simple od take.", "We take a train every weekend.", "We're taking the train right now.", "We will take the train next Friday."],
  ["Jak uprzejmie poprosić o powtórzenie?", "You didn't hear the question.", "Could you say that again, please?", "Could you to uprzejmy sposób sformułowania prośby.", "I have twice as many.", "It is my turn next.", "Don't ask me anything."],
  ["Jak zaproponujesz wspólne działanie?", "Your class needs to prepare a poster.", "Why don't we make it together?", "Why don't we wprowadza propozycję wspólnego działania.", "The poster was on the wall last year.", "I have already seen your poster.", "We didn't like the old poster."],
  ["Które zdanie wyraża zakaz?", "The sign says: do not touch the exhibits.", "You mustn't touch the exhibits.", "Mustn't oznacza zakaz.", "You don't have to touch the exhibits.", "You can touch the exhibits.", "You used to touch the exhibits."],
  ["Które zdanie oddaje sens wiadomości?", "The match has been moved from Monday to Wednesday.", "The match will take place on Wednesday.", "Moved from Monday to Wednesday oznacza zmianę terminu na środę.", "The match has been cancelled.", "The match will take place on Monday.", "The match was played on both days."],
  ["Co wynika z wiadomości?", "Jill: The bus is late, so I'm walking. I'll meet you at the cinema, not at the station.", "Jill changed the meeting place.", "Miejscem spotkania ma być kino.", "Jill is already on the bus.", "Jill will meet you at the station.", "Jill is going home."],
  ["Które zdanie najlepiej pasuje?", "I have a sore throat. What should I do?", "You should rest and tell an adult how you feel.", "Should służy tu do udzielenia rady.", "I rested last Tuesday.", "You'll be late for the bus.", "There is a pharmacy on this street."],
  ["Która odpowiedź jest poprawnym porównaniem?", "The red backpack is 30 zł. The blue one is 45 zł.", "The red backpack is cheaper than the blue one.", "Cheaper than oznacza tańszy od.", "The red backpack is more expensive.", "They cost the same.", "The blue backpack is the cheaper one."],
  ["Co należy zrobić przed zajęciami?", "Email: Please bring your worksheet. You can finish exercise 4 in class.", "Bring the worksheet.", "Bring oznacza przynieść, a zadanie można dokończyć w klasie.", "Finish exercise 4 at home.", "Leave the worksheet at home.", "Bring a new exercise book."]
];

const seventhAlgorithmFacts = [
  ["Co trzeba zrobić przed wyszukiwaniem binarnym wartości na liście?", "", "Uporządkować listę według porównywanych wartości", "Algorytm korzysta z kolejności, aby odrzucać część listy.", "Powielić wszystkie dane", "Odwrócić każdy napis", "Usunąć największą liczbę"],
  ["Do czego służy sortowanie rosnące?", "", "Układa liczby od najmniejszej do największej", "Sortowanie zmienia kolejność elementów.", "Zamienia wszystkie liczby na średnią", "Przestawia liczby losowo", "Usuwa liczby ujemne"],
  ["Który opis pasuje do wyszukiwania liniowego?", "", "Sprawdzamy elementy po kolei", "Wyszukiwanie liniowe nie wymaga uporządkowania danych.", "Zawsze odrzucamy połowę listy", "Sortujemy bez sprawdzania wartości", "Losujemy wyłącznie pierwszy element"],
  ["Jak przy kopiowaniu formuły w arkuszu zachować adres A1?", "", "Użyć adresu $A$1", "Znaki $ blokują zmianę kolumny i wiersza.", "Użyć adresu A1 bez zmian", "Użyć wyłącznie cyfry 1", "Wstawić spację po literze A"],
  ["Który wykres dobrze porównuje liczebność czterech kategorii?", "", "Wykres słupkowy", "Długości słupków pozwalają zestawić wielkości kategorii.", "Oś czasu bez danych", "Pusty arkusz", "Schemat blokowy algorytmu"],
  ["Co pomaga sprawdzić, czy algorytm działa dla danych granicznych?", "", "Test na pustej liście i liście z jednym elementem", "Małe przypadki pokazują, czy uwzględniono warunki zakończenia i brak danych.", "Trzykrotne uruchomienie dla tej samej długiej listy", "Zmiana koloru czcionki", "Przeniesienie programu do innego folderu"]
];

const seventhHealth = [
  ["Co warto zrobić, gdy powiadomienia z telefonu regularnie przesuwają porę snu?", "", "Wyciszyć powiadomienia przed snem i ustalić własną porę odkładania telefonu", "Zmiana ustawień i rutyny zmniejsza liczbę bodźców wieczorem.", "Podgłośnić wszystkie powiadomienia", "Odkładać sen do ostatniego powiadomienia", "Zastąpić sen napojem energetycznym"],
  ["Jak zareagować, jeśli rówieśnicy wywierają na Ciebie presję?", "", "Powiedzieć, na co się nie zgadzasz, i zwrócić się do zaufanej osoby", "Asertywna odmowa i wsparcie pomagają chronić granice.", "Zgadzać się automatycznie", "Zachęcać innych do wywierania presji", "Ukrywać sytuację nawet przy zagrożeniu"],
  ["Co pomaga ocenić post o zdrowiu?", "", "Sprawdzić autora, źródła i datę oraz porównać z wiarygodnymi materiałami", "Twierdzenie można porównać z aktualnymi zaleceniami instytucji zdrowotnych.", "Zaufać największej liczbie polubień", "Uznawać reklamę za dowód skuteczności", "Zwracać uwagę wyłącznie na kolory"],
  ["Jak pomóc koledze, który mówi, że od dłuższego czasu czuje się przytłoczony?", "", "Wysłuchać go i pomóc skontaktować się z zaufanym dorosłym", "Wsparcie może ułatwić rozmowę z osobą, która może pomóc.", "Wyśmiać go przy grupie", "Obiecać zachowanie tajemnicy w każdej sytuacji", "Przekazać jego historię całej klasie"],
  ["Co warto zrobić przed udostępnieniem zdjęcia drugiej osoby?", "", "Zapytać o zgodę i uszanować otrzymaną odpowiedź", "Osoba ze zdjęcia powinna móc zdecydować, czy chce publikacji.", "Założyć zgodę na podstawie znajomości", "Udostępnić je znajomym bez pytania", "Opublikować po oznaczeniu jej imieniem"],
  ["Który wybór sprzyja regularnej aktywności?", "", "Wybrać lubianą aktywność i dopasować ją do własnych możliwości", "Realistyczny plan łatwiej utrzymać w dłuższym czasie.", "Planować wyłącznie wysiłek ponad siły", "Ćwiczyć zawsze mimo silnego bólu", "Oceniać ruch tylko po wynikach innych osób"],
  ["Co może pomóc w rozładowaniu napięcia przed prezentacją?", "", "Przećwiczenie wystąpienia i kilka spokojnych oddechów", "Przygotowanie i wyciszenie mogą zmniejszyć stres.", "Unikanie snu poprzedniej nocy", "Zwiększenie liczby napojów energetycznych", "Przerwanie każdej rozmowy o przygotowaniach"],
  ["Na czym polega komunikat wyrażający własną granicę?", "", "Jasno mówisz, czego potrzebujesz i na co się nie zgadzasz", "Taki komunikat ułatwia porozumienie bez wywierania presji.", "Podajesz przyczynę, dlaczego rozmówca jest zły", "Wyśmiewasz wypowiedź drugiej osoby", "Zgadzasz się teraz, mimo że czujesz sprzeciw"],
  ["Co wspiera regenerację podczas nauki?", "", "Regularne przerwy, sen i ruch dobrany do możliwości", "Odpoczynek umożliwia powrót do pracy z większą koncentracją.", "Rezygnacja ze snu przed każdym sprawdzianem", "Nauka przez wiele godzin bez zmiany pozycji", "Pomijanie posiłków i przerw"],
  ["Co zrobić, jeśli ktoś w sieci uporczywie Cię nęka?", "", "Zachować dowody, ograniczyć kontakt i zwrócić się do zaufanego dorosłego", "Dowody pomagają zgłosić problem, a dorosły może pomóc zaplanować działania.", "Odpowiadać groźbami", "Ujawnić adres domowy", "Spotkać się z tą osobą bez wsparcia"],
  ["Który wybór wspiera urozmaicone odżywianie?", "", "Różne grupy produktów i woda do picia", "Różnorodność pomaga dostarczać organizmowi składników w różnych proporcjach.", "Wyłącznie jeden wybrany produkt", "Wyłącznie napoje energetyczne", "Pomijanie płynów w czasie zajęć"],
  ["Która reakcja sprzyja zakończeniu sporu?", "", "Nazwać problem, wysłuchać drugiej osoby i poszukać wspólnego rozwiązania", "Rozmowa o zachowaniu i potrzebach ułatwia uzgodnienie kolejnych kroków.", "Przerywać rozmówcy za każdym razem", "Udostępnić prywatne wiadomości publicznie", "Skupiać się na ośmieszaniu rozmówcy"]
];

const seventhCities = [
  ["Szczecin", 14.55, 53.43, "Stolica województwa zachodniopomorskiego."],
  ["Gdańsk", 18.65, 54.35, "Stolica województwa pomorskiego."],
  ["Olsztyn", 20.48, 53.78, "Stolica województwa warmińsko-mazurskiego."],
  ["Białystok", 23.17, 53.13, "Stolica województwa podlaskiego."],
  ["Poznań", 16.93, 52.41, "Stolica województwa wielkopolskiego."],
  ["Warszawa", 21.01, 52.23, "Stolica województwa mazowieckiego."],
  ["Łódź", 19.46, 51.76, "Stolica województwa łódzkiego."],
  ["Wrocław", 17.03, 51.11, "Stolica województwa dolnośląskiego."],
  ["Kielce", 20.63, 50.87, "Stolica województwa świętokrzyskiego."],
  ["Lublin", 22.57, 51.25, "Stolica województwa lubelskiego."],
  ["Kraków", 19.94, 50.06, "Stolica województwa małopolskiego."],
  ["Rzeszów", 22.00, 50.04, "Stolica województwa podkarpackiego."]
];

function seventhPoland(size, hard) {
  const count = Math.floor(size / 2);
  const known = shuffledRounds(seventhCities, count).map(([answer, longitude, latitude, hint]) => {
    const alternatives = shuffled(seventhCities.map(([name]) => name).filter(name => name !== answer));
    return {
      ...schoolQuiz("Które miasto zaznaczono na mapie Polski?", hard ? "" : hint, answer,
        alternatives.slice(0, hard ? 3 : 2), `${answer}. ${hint}`),
      map: { longitude, latitude, hint }
    };
  });
  return shuffled([...known, ...fourthBank(seventhPolandFacts, size - count, hard)]);
}
