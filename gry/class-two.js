"use strict";

const classTwoQuizModes = ["texts2", "spelling2", "multiply2", "wordproblems2", "practical2",
  "geometry2", "nature2", "health2", "citizenship2"];
schoolQuizModes.push(...classTwoQuizModes);
Object.assign(puzzleGenerators, {
  texts2: longerReadingPuzzles,
  spelling2: spellingPuzzles,
  multiply2: multiplyPuzzles,
  wordproblems2: wordProblemPuzzles,
  practical2: practicalPuzzles,
  geometry2: geometryPuzzles,
  nature2: (size, hard) => schoolBank(natureTwo, size, hard),
  health2: (size, hard) => schoolBank(healthTwo, size, hard),
  citizenship2: (size, hard) => schoolBank(citizenshipTwo, size, hard)
});
arcadeGames.writing2 = hard => playWriting(hard, ["writing2", writingTwoTasks(hard)]);
arcadeGames.composition2 = playComposition;

const longerTexts = [
  ["Pani poprosiła klasę o przygotowanie karmnika. Lena przyniosła sznurek, a Kuba drewnianą deseczkę. Razem z nauczycielką zawiesili karmnik przy oknie. Następnego dnia za szybą pojawiły się sikorki.", [
    ["Dlaczego uczniowie przynieśli materiały?", "Chcieli przygotować karmnik.", "Chcieli zbudować latawiec.", "Chcieli posadzić drzewo.", "Chcieli naprawić okno."],
    ["Co wydarzyło się jako ostatnie?", "Pojawiły się sikorki.", "Lena przyniosła sznurek.", "Kuba przygotował deseczkę.", "Pani poprosiła o karmnik."]]],
  ["Ania wypożyczyła książkę o pszczołach. W domu odłożyła ją na biurko, żeby przeczytać po obiedzie. Kiedy wróciła, książki tam nie było. Jej brat przełożył ją na półkę, żeby zrobić miejsce na zeszyty.", [
    ["Gdzie brat położył książkę?", "Na półce.", "Na biurku.", "W bibliotece.", "Pod stołem."],
    ["Dlaczego brat przełożył książkę?", "Chciał zrobić miejsce na zeszyty.", "Chciał ją oddać do biblioteki.", "Chciał posprzątać półkę.", "Chciał zanieść ją do szkoły."]]],
  ["W bajce Ignacego Krasickiego „Kruk i lis” kruk trzyma w dziobie kawałek sera. Lis chwali jego wygląd i prosi, by zaśpiewał. Gdy kruk otwiera dziób, ser spada. Lis zabiera zdobycz.", [
    ["Dlaczego lis chwalił kruka?", "Chciał zdobyć ser.", "Chciał podzielić się serem.", "Chciał pomóc krukowi wrócić do gniazda.", "Chciał nauczyć go latać."],
    ["Jaki wniosek pasuje do bajki?", "Warto uważać na pochlebstwa.", "Warto głośno śpiewać podczas jedzenia.", "Zawsze należy rozdawać swoje jedzenie.", "Lis powinien założyć gniazdo."]]],
  ["W utworze Marii Konopnickiej „Stefek Burczymucha” chłopiec przechwala się, że nie boi się nawet wielkich zwierząt. Kiedy dostrzega małe zwierzę, ucieka z krzykiem. Jego zachowanie różni się od tego, co o sobie opowiadał.", [
    ["Na czym polega sprzeczność w zachowaniu Stefka?", "Mówił, że jest odważny, ale się przestraszył.", "Chciał spać, ale położył się wcześnie.", "Chciał czytać i poprosił o książkę.", "Głośno śpiewał, bo lubił muzykę."],
    ["O czym warto porozmawiać po przeczytaniu utworu?", "O różnicy między odwagą a przechwalaniem się.", "O sposobie mierzenia odległości.", "O zasadach mnożenia.", "O nazwach miesięcy."]]],
  ["Podczas wycieczki Maja znalazła pustą butelkę przy ścieżce. Włożyła ją do torby. Po powrocie do szkoły sprawdziła oznaczenia na pojemnikach i wyrzuciła ją do właściwego. Kolega zrobił to samo ze znalezionym papierkiem.", [
    ["Co zrobiła Maja, zanim wyrzuciła butelkę?", "Sprawdziła oznaczenia na pojemnikach.", "Położyła ją z powrotem przy ścieżce.", "Umyła pojemniki.", "Oddała butelkę koledze."],
    ["Co łączy zachowania Mai i kolegi?", "Oboje zadbali o porządek po wycieczce.", "Oboje zgubili butelki.", "Oboje wyrzucili papier do lasu.", "Oboje zostali w szkole."]]],
  ["Rano padał deszcz. Bartek obejrzał prognozę i włożył do plecaka kurtkę. Kiedy klasa wyszła na spacer, niebo było już jasne. W drodze powrotnej zaczął jednak padać deszcz i kurtka się przydała.", [
    ["Kiedy kurtka okazała się potrzebna?", "W drodze powrotnej.", "Przed obejrzeniem prognozy.", "Podczas śniadania.", "Na początku spaceru."],
    ["Który tytuł najlepiej pasuje do tekstu?", "Przygotowany na zmianę pogody", "Zgubiony plecak", "Wycieczka zimą", "Zawody pływackie"]]]
];

function longerReadingPuzzles(size, hard) {
  const bank = longerTexts.flatMap(([text, tasks]) => (hard ? tasks : tasks.slice(0, 1))
    .map(task => ({ text, task })));
  return shuffledRounds(bank, size).map(({ text, task: [prompt, answer, ...other] }) => ({
    ...schoolQuiz(prompt, "Przeczytaj tekst po cichu lub na głos. Możesz go też odsłuchać.", answer,
      other.slice(0, hard ? 3 : 2), "Odpowiedź: " + answer),
    speech: text,
    openText: true
  }));
}

const spellingWords = [
  ["g_ra", "góra", "gura"], ["kr_l", "król", "krul"], ["st_ł", "stół", "stuł"],
  ["b_ty", "buty", "bóty"], ["k_ra", "kura", "kóra"], ["d_ży", "duży", "dóży"],
  ["_eka", "rzeka", "żeka"], ["ma_ec", "marzec", "mażec"], ["b_eza", "brzeza", "bżeza"],
  ["_aba", "żaba", "rzaba"], ["_ółw", "żółw", "rzółw"], ["wie_a", "wieża", "wierza"],
  ["_leb", "chleb", "hleb"], ["mar_ew", "marchew", "marhew"], ["mu_a", "mucha", "muha"],
  ["_erbata", "herbata", "cherbata"], ["_ałas", "hałas", "chałas"], ["bo_ater", "bohater", "bochater"]
];
const grammarTasks = [
  ["Wskaż rzeczownik.", "", "książka", "czyta", "zielony", "szybko"],
  ["Wskaż czasownik.", "", "rysuje", "rysunek", "ładny", "wczoraj"],
  ["Wskaż przymiotnik.", "", "miękki", "poduszka", "leży", "cicho"],
  ["Który wyraz nazywa czynność?", "„Mały pies biega po parku.”", "biega", "mały", "pies", "parku"],
  ["Wskaż wyraz określający cechę domu.", "„Za płotem stoi wysoki dom.”", "wysoki", "płotem", "stoi", "dom"],
  ["Który wyraz w zdaniu jest nazwą osoby?", "„Natalia czyta ciekawą książkę.”", "Natalia", "czyta", "ciekawą", "książkę"],
  ["Które zdanie ma poprawnie zapisane imię?", "", "To jest Zosia.", "To jest zosia.", "to jest Zosia.", "To Jest zosia."],
  ["Wskaż poprawnie zapisane zdanie.", "", "Olek mieszka w Polsce.", "olek mieszka w Polsce.", "Olek mieszka w polsce.", "olek mieszka w polsce."],
  ["Ile liter ma wyraz „chata”?", "", "5", "4", "3", "2"],
  ["Ile głosek jest w wyrazie „chata”?", "", "4", "5", "3", "2"],
  ["Wskaż podział wyrazu „telefon” na sylaby.", "", "te-le-fon", "tel-ef-on", "t-ele-fon", "te-lef-on"],
  ["Ile sylab ma wyraz „parasol”?", "", "3", "2", "4", "5"]
];

function spellingPuzzles(size, hard) {
  const spelling = spellingWords.map(([gap, answer, other]) =>
    ["Wskaż poprawną pisownię.", gap, answer, other]);
  return shuffledRounds([...spelling, ...grammarTasks], size).map(([prompt, clue, answer, ...other]) =>
    schoolQuiz(prompt, clue, answer, other.slice(0, hard ? 3 : 2), "Poprawna odpowiedź: " + answer + "."));
}

function multiplyPuzzles(size, hard) {
  const max = hard ? 10 : 7;
  return shuffledRounds(["groups", "sum", "multiply", "divide", "share"], size).map(type => {
    const groups = randomInt(2, max), each = randomInt(2, max), product = groups * each;
    if (type === "groups" || type === "sum") {
      const clue = type === "groups" ? `${groups} pudełek, w każdym po ${each} klocków`
        : Array(groups).fill(each).join(" + ");
      const answer = `${groups} × ${each}`;
      return schoolQuiz("Zapisz jako mnożenie: liczba grup razy liczba w grupie.", clue, answer,
        [`${groups + 1} × ${each}`, `${groups} × ${each + 1}`, `${groups} + ${each}`],
        `${answer} = ${product}. Liczba ${each} powtarza się ${groups} razy.`);
    }
    const dividing = type !== "multiply";
    const clue = type === "share" ? `${product} kulek podzielono po równo między ${groups} osób. Ile dostała każda?`
      : dividing ? `${product} ÷ ${groups}` : `${groups} × ${each}`;
    const answer = dividing ? each : product;
    return numericPuzzle(dividing ? "Oblicz wynik dzielenia." : "Oblicz wynik mnożenia.",
      clue, answer, [answer - 1, answer + 1, answer + groups], `${groups} × ${each} = ${product}.`);
  });
}

function wordProblemPuzzles(size, hard) {
  const forms = hard ? ["plus", "minus", "more", "less"] : ["plus", "minus"];
  return shuffledRounds(forms, size).map(type => {
    const a = randomInt(11, 45), b = randomInt(2, 10), c = randomInt(2, 10);
    const add = type === "plus" || type === "more";
    const second = type === "more" || type === "less";
    const symbol = add ? "+" : "−";
    const secondSymbol = add ? "−" : "+";
    const answer = a + (add ? b : -b) + (second ? (add ? -c : c) : 0);
    const text = add
      ? `W pudełku było ${a} kredek. Ola dołożyła ${b}.${second ? ` Potem klasa zużyła ${c}.` : ""}`
      : `W pudełku było ${a} kredek. Ola zabrała ${b}.${second ? ` Potem klasa dołożyła ${c}.` : ""}`;
    const expression = `${a} ${symbol} ${b}` + (second ? ` ${secondSymbol} ${c}` : "");
    const alternatives = add ? [`${b} + ${a}` + (second ? ` − ${c}` : "")] : [];
    if (second) {
      alternatives.push(add ? `${a} − ${c} + ${b}` : `${a} + ${c} − ${b}`);
      const firstResult = a + (add ? b : -b);
      alternatives.push(`${a} ${symbol} ${b} = ${firstResult}; ${firstResult} ${secondSymbol} ${c}`);
    }
    return {
      ...numericPuzzle("Ile kredek zostało w pudełku?", text, answer, [answer - 1, answer + 1, answer + b],
        `${expression} = ${answer}. Odpowiedź: w pudełku jest ${answer} kredek.`),
      typed: true,
      calculations: [expression, ...alternatives],
      answerLabel: "Liczba kredek"
    };
  });
}

function practicalPuzzles(size, hard) {
  return shuffledRounds(["clock", "calendar", "money", "ruler", "mass", "volume"], size).map(type => {
    const n = randomInt(2, 9);
    const range = value => [value - 1, value + 1, value + 2];
    switch (type) {
      case "clock": {
        const hour = randomInt(1, 11);
        const minutes = (hard ? [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55] : [0, 0, 15, 30])[randomInt(0, hard ? 10 : 3)];
        const time = (h, m) => String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
        const answer = time(hour, minutes);
        return {
          ...schoolQuiz("Którą godzinę pokazuje zegar?", "", answer,
            [time(hour + 1, minutes), time(hour, (minutes + 5) % 60), time(hour, (minutes + 15) % 60)],
            `Krótka wskazówka pokazuje godzinę, a długa minuty. Jest ${answer}.`),
          clock: [hour, minutes]
        };
      }
      case "calendar": {
        if (n % 3 === 0) {
          const start = randomInt(0, 11);
          const steps = hard ? 3 : 1;
          const answer = months[(start + steps) % 12];
          return schoolQuiz("Jaki to będzie miesiąc?", `Jest ${months[start]}. Przesuń się o ${steps} ${steps === 1 ? "miesiąc" : "miesiące"} do przodu.`,
            answer, shuffled(months.filter(month => month !== answer)).slice(0, 3), "To będzie " + answer + ".");
        }
        if (n % 3 === 1) {
          const start = randomInt(0, 6);
          const steps = hard ? randomInt(8, 12) : randomInt(2, 6);
          const answer = weekdays[(start + steps) % 7];
          return schoolQuiz("Jaki to będzie dzień tygodnia?", `Dziś jest ${weekdays[start]}. Jaki dzień będzie za ${steps} dni?`,
            answer, shuffled(weekdays.filter(day => day !== answer)).slice(0, 3), "To będzie " + answer + ".");
        }
        const weeks = hard ? n : randomInt(2, 4);
        const days = hard ? 3 : 0;
        return numericPuzzle("Ile to dni?", `${weeks} ${weeks < 5 ? "tygodnie" : "tygodni"}${days ? " i 3 dni" : ""}`, 7 * weeks + days,
          range(7 * weeks + days), `Tydzień ma 7 dni. ${weeks} × 7${days ? " + 3" : ""} = ${7 * weeks + days}.`);
      }
      case "money": {
        const grosze = [10, 20, 50][n % 3];
        const together = n * 100 + grosze;
        const change = 1000 - together;
        return numericPuzzle(hard ? "Ile groszy reszty dostaniesz z 10 zł?" : "Ile to łącznie groszy?",
          `${n} zł i ${grosze} gr`, hard ? change : together,
          hard ? [change + 10, change - 10, change + 100] : [together + 10, together - 10, together + 100],
          hard ? `10 zł to 1000 gr. 1000 − ${together} = ${change} gr.` : `1 zł to 100 gr, razem ${together} gr.`);
      }
      case "ruler": {
        const start = hard ? randomInt(1, n - 1) : 0;
        return {
          ...numericPuzzle("Ile centymetrów ma odcinek?", "", n - start,
            range(n - start), `${n} cm − ${start} cm = ${n - start} cm.`),
          ruler: [start, n]
        };
      }
      case "mass":
        return numericPuzzle(hard ? "Ile dekagramów?" : "Ile kilogramów razem?",
          hard ? `${n} kg i 20 dag` : `${n} kg + 2 kg`, hard ? n * 100 + 20 : n + 2,
          range(hard ? n * 100 + 20 : n + 2),
          hard ? `1 kg = 100 dag, razem ${n * 100 + 20} dag.` : `${n} + 2 = ${n + 2} kg.`);
      default:
        return numericPuzzle(hard ? "Ile mililitrów ma napój?" : "Ile litrów pozostało?",
          hard ? `${n} l i 250 ml` : `Było ${n} l wody. Odlano 1 l.`, hard ? n * 1000 + 250 : n - 1,
          range(hard ? n * 1000 + 250 : n - 1),
          hard ? `1 l = 1000 ml, razem ${n * 1000 + 250} ml.` : `${n} − 1 = ${n - 1} l.`);
    }
  });
}

function geometryPuzzles(size, hard) {
  const shapeNames = [
    ["○", "Koło"], ["□", "Kwadrat"], ["▭", "Prostokąt"], ["△", "Trójkąt"]
  ];
  return shuffledRounds(["shape", "feature", "segment"], size).map(type => {
    if (type === "shape") {
      const [symbol, answer] = shuffled(shapeNames)[0];
      return schoolQuiz("Jak nazywa się ta figura?", symbol, answer,
        shapeNames.map(([, name]) => name).filter(name => name !== answer), "To " + answer.toLowerCase() + ".");
    }
    if (type === "feature") {
      const tasks = [
        ["Która figura ma trzy boki?", "Trójkąt", "Koło", "Kwadrat", "Prostokąt"],
        ["Która figura nie ma wierzchołków?", "Koło", "Kwadrat", "Prostokąt", "Trójkąt"],
        ["Jak nazywamy prostokąt, którego wszystkie boki są równe?", "Kwadrat", "Koło", "Trójkąt", "Owal"]
      ];
      const [prompt, answer, ...other] = shuffled(tasks)[0];
      return schoolQuiz(prompt, "", answer, other, "Odpowiedź: " + answer);
    }
    const start = randomInt(0, 3);
    const end = randomInt(hard ? start + 3 : start + 2, hard ? 9 : 7);
    const vertical = hard && randomInt(0, 1) === 1;
    return {
      ...numericPuzzle("Narysuj odcinek, wskazując jego dwa końce.",
        `Połącz punkty ${start + 1} i ${end + 1}.`, end - start,
        [end - start + 1, end - start - 1, end - start + 2], `Odcinek łączy punkty ${start + 1} i ${end + 1}.`),
      segment: { start, end, vertical, count: hard ? 10 : 8 }
    };
  });
}

function showClock(values) {
  const panel = get("school-clock");
  panel.hidden = !values;
  if (!values) return;
  const [hour, minute] = values;
  const short = document.createElement("span");
  short.className = "clock-hand clock-short";
  short.style.rotate = `${hour * 30 + minute / 2}deg`;
  const long = document.createElement("span");
  long.className = "clock-hand clock-long";
  long.style.rotate = `${minute * 6}deg`;
  const numbers = Array.from({ length: 12 }, (_, index) => {
    const mark = document.createElement("span");
    mark.className = "clock-number";
    mark.textContent = index || 12;
    mark.style.left = `${50 + 41 * Math.sin(index * Math.PI / 6)}%`;
    mark.style.top = `${50 - 41 * Math.cos(index * Math.PI / 6)}%`;
    return mark;
  });
  const hourPosition = minute ? `między ${hour} a ${hour + 1}` : `na ${hour}`;
  panel.setAttribute("aria-label", `Tarcza zegara. Krótka wskazówka ${hourPosition}, długa na ${minute / 5 || 12}.`);
  panel.replaceChildren(...numbers, short, long);
}

function showSegment(config, onAnswer, onError) {
  const panel = get("school-segment");
  panel.hidden = !config;
  panel.replaceChildren();
  if (!config) return;
  const { start, end, vertical, count } = config;
  panel.classList.toggle("vertical", vertical);
  panel.style.setProperty("--points", count);
  const line = document.createElement("span");
  line.className = "segment-line";
  line.hidden = true;
  let previous;
  let solved = false;
  const points = Array.from({ length: count }, (_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "segment-point";
    button.textContent = index + 1;
    button.setAttribute("aria-label", `Punkt ${index + 1}`);
    button.setAttribute("aria-pressed", "false");
    button.onclick = () => {
      if (solved) return;
      if (previous === undefined) {
        previous = index;
        button.setAttribute("aria-pressed", "true");
        get("feedback").textContent = "Wybierz drugi koniec odcinka.";
        return;
      }
      if (index === previous) {
        button.setAttribute("aria-pressed", "false");
        previous = undefined;
        return;
      }
      const left = Math.min(previous, index), right = Math.max(previous, index);
      points[previous].setAttribute("aria-pressed", "false");
      previous = undefined;
      line.style.setProperty("--segment-start", `${(left + .5) / count * 100}%`);
      line.style.setProperty("--segment-length", `${(right - left) / count * 100}%`);
      line.hidden = false;
      solved = left === start && right === end;
      line.classList.toggle("correct", solved);
      if (solved) {
        points.forEach(point => { point.disabled = true; });
        onAnswer();
      } else {
        onError();
      }
    };
    return button;
  });
  panel.append(line, ...points);
}

const writingSentences = [
  "Kasia odłożyła książkę na drewnianą półkę.", "Rano wróble ćwierkały za oknem.",
  "W niedzielę pojadę z ciocią do parku.", "Po deszczu nad łąką rozbłysła tęcza.",
  "Olek włożył do plecaka kanapkę i jabłko.", "W ogrodzie kwitną żółte tulipany.",
  "Mój brat hoduje fasolę na parapecie.", "Za wysokim bukiem biegła wiewiórka.",
  "Na drugiej stronie zeszytu napisałam życzenia.", "Czy widziałeś dziś bociana na łące?",
  "Umyj ręce, zanim usiądziesz do stołu.", "Dziadek opowiedział nam historię starego zegara.",
  "W czwartek nasza klasa odwiedzi bibliotekę.", "Na polu pojawiły się małe zielone listki.",
  "Nie hałasujmy, bo obok odpoczywa kot.", "Mama kupiła gruszki, bułki i świeży chleb.",
  "Mały króliczek zajrzał do ogrodu.", "Czy możesz pożyczyć mi linijkę?",
  "Wyszliśmy z domu o wpół do ósmej.", "Po krótkiej przerwie wróciliśmy do pracy."
];

function writingTwoTasks(hard) {
  const size = hard ? 30 : 20;
  const modes = hard ? ["free", "copy", "memory", "dictation", "dictation"] : ["trace", "free", "copy", "memory", "dictation"];
  const sentences = shuffledRounds(writingSentences, size);
  const letters = shuffledRounds([..."ąęćłńóśźżchru"], size);
  return shuffledRounds(modes, size).map((mode, index) =>
    [mode, mode === "trace" || mode === "free" ? letters[index] : sentences[index]]);
}

const compositionTopics = {
  story: {
    title: "Napisz krótkie opowiadanie.",
    points: ["Przedstaw bohatera i miejsce na początku.", "Opisz wydarzenia w kolejności.", "Zakończ historię."],
    prompts: [
      ["Pies wrócił do domu z zagadkowym przedmiotem.", "Rano pies przyniósł do domu kolorową wstążkę. Ula rozpoznała ją i zaniosła sąsiadce. Okazało się, że pochodziła z jej latawca."],
      ["Na przerwie znalazła się zguba.", "Olek zobaczył rękawiczkę pod ławką. Zapytał klasę, czy ktoś jej szuka. Basia rozpoznała ją i podziękowała Olkowi."],
      ["Wycieczkę przerwał deszcz.", "Klasa spacerowała po lesie. Nagle zaczęło padać, więc dzieci schowały się pod wiatą. Gdy wyszło słońce, wróciły na szlak."]]
  },
  description: {
    title: "Napisz krótki opis.",
    points: ["Napisz, co opisujesz.", "Podaj przynajmniej dwie cechy.", "Dodaj szczegół o zachowaniu lub zastosowaniu."],
    prompts: [
      ["Opisz kota, którego można spotkać w ogrodzie.", "Kot ma szare futro i jasne oczy. Podczas spaceru stawia łapy cicho. Najchętniej odpoczywa w cieniu."],
      ["Opisz swój wymarzony plecak.", "Mój wymarzony plecak jest granatowy i ma duże kieszenie. Na przodzie widać małą rakietę. W środku mieszczą się książki i bidon."],
      ["Opisz przedmiot, który przyda się na biurku.", "Moja linijka jest przezroczysta i ma czarne kreski. Na jednym końcu jest zaokrąglona. Pomaga mi mierzyć i rysować odcinki."]]
  },
  wishes: {
    title: "Napisz życzenia.",
    points: ["Zwróć się do osoby, której składasz życzenia.", "Uwzględnij okazję i napisz, czego życzysz.", "Podpisz się wymyślonym imieniem."],
    prompts: [
      ["Kolega ma urodziny.", "Drogi Kubo! Z okazji urodzin życzę Ci ciekawych przygód i dużo radości. Ania"],
      ["Babcia obchodzi swoje święto.", "Kochana Babciu! W Dniu Babci życzę Ci zdrowia, uśmiechu i wielu pogodnych dni. Ola"],
      ["Koleżanka kończy klasę i zmienia szkołę.", "Droga Basiu! Życzę Ci wielu miłych chwil w nowej szkole i wspaniałych przyjaciół. Maja"]]
  },
  letter: {
    title: "Napisz krótki list.",
    points: ["Zacznij od zwrotu do adresata.", "Napisz, dlaczego piszesz, i dodaj szczegół lub pytanie.", "Zakończ pozdrowieniem i wymyślonym podpisem."],
    prompts: [
      ["Opowiedz koledze o wizycie w bibliotece.", "Drogi Tomku! Byłem dziś w bibliotece i wypożyczyłem książkę o pszczołach. Jaką książkę ostatnio czytałeś? Pozdrawiam, Olek."],
      ["Zaproś koleżankę na wspólne czytanie.", "Droga Zosiu! Chciałabym zaprosić Cię na wspólne czytanie w sobotę. Czy masz ulubioną bajkę? Pozdrawiam, Ania."],
      ["Podziękuj cioci za prezent.", "Kochana Ciociu! Dziękuję za kredki. Narysowałam nimi wysokie drzewo i trzy ptaki. Serdecznie Cię pozdrawiam, Lena."]]
  }
};

function playComposition(hard) {
  const panel = get("arcade");
  panel.classList.add("writing-panel");
  const total = levelSize(get("difficulty").value);
  const tasks = shuffledRounds(Object.values(compositionTopics).flatMap(topic =>
    topic.prompts.map(([prompt, model]) => ({ topic, prompt, model }))), total);
  let index = 0;
  function show() {
    advance.hidden = true;
    get("feedback").textContent = "";
    get("progress").textContent = `Runda ${index + 1} z ${total}`;
    renderComposition(panel, tasks[index], hard ? 20 : 10, feedback => {
      if (++index === total) {
        finishArcade("composition2", feedback);
        return;
      }
      get("feedback").textContent = feedback;
      advance.textContent = "Następne zadanie";
      advance.onclick = () => {
        show();
        get("prompt").focus();
      };
      advance.hidden = false;
      advance.focus();
    });
  }
  show();
}

function renderComposition(panel, { topic, prompt, model }, minimum, accept) {
  get("prompt").textContent = topic.title;
  const situation = document.createElement("p");
  situation.textContent = prompt;
  const form = document.createElement("form");
  form.className = "composition-form";
  const text = document.createElement("textarea");
  text.rows = 5;
  text.maxLength = 1000;
  text.required = true;
  text.setAttribute("aria-label", "Twoja wypowiedź");
  const button = document.createElement("button");
  button.className = "primary";
  button.textContent = "Porównaj z przykładem";
  const details = document.createElement("div");
  details.hidden = true;
  const list = document.createElement("ul");
  for (const point of topic.points) {
    const row = document.createElement("li");
    row.textContent = point;
    list.append(row);
  }
  const example = document.createElement("p");
  example.textContent = "Przykład: " + model;
  details.append(list, example);
  form.append(text, button);
  panel.replaceChildren(situation, form, details);
  form.onsubmit = event => {
    event.preventDefault();
    if (text.value.trim().length < minimum) {
      get("feedback").textContent = "Rozwiń swoją wypowiedź o kolejne zdanie.";
      return;
    }
    text.readOnly = button.disabled = true;
    details.hidden = false;
    accept("Przeczytaj swój tekst i porównaj go z przykładem.");
  };
}

const natureTwo = [
  [
    ["Co często pojawia się na drzewach wiosną?", "", "Pąki i młode liście", "Śnieg na gałęziach przez całe lato", "Dojrzałe kasztany na każdej gałęzi", "Suche szyszki na jabłoniach"],
    ["Co robią niektóre ptaki jesienią?", "", "Odlatują do miejsc z większą ilością pokarmu", "Zamieniają się w owady", "Zaczynają rosnąć w ziemi", "Budują gniazda pod wodą"],
    ["Kiedy w Polsce dni są najkrótsze?", "", "W okolicach początku zimy", "W środku lata", "Na początku czerwca", "W czasie letnich wakacji"],
    ["Dlaczego rolnicy częściej zbierają dojrzałe zboże latem?", "", "Zboże dojrzewa po okresie wzrostu.", "Zboże rośnie tylko pod śniegiem.", "Ziarna dojrzewają przed siewem.", "Latem ziemia zawsze zamarza."]
  ],
  [
    ["Która część rośliny pobiera wodę z gleby?", "", "Korzeń", "Kwiat", "Owoc", "Płatek"],
    ["Która część rośliny podtrzymuje liście i kwiaty?", "", "Łodyga", "Owoc", "Nasiono", "Płatek"],
    ["W której części jabłoni znajdziesz nasiona?", "", "W owocu", "W pniu", "W liściu", "W korze"],
    ["Którą część marchewki zwykle jemy?", "", "Korzeń", "Kwiat", "Łodygę", "Nasiono"],
    ["Jaka część fasoli może wykiełkować w wilgotnej ziemi?", "", "Nasiono", "Sucha łodyga bez nasion", "Płatek", "Obcięty listek"]
  ],
  [
    ["Który zestaw pasuje do lasu?", "", "Dąb, sarna i dzięcioł", "Wodorosty, dorsz i meduza", "Kaktus, wielbłąd i skorpion", "Pingwin, foka i wieloryb"],
    ["Gdzie najłatwiej spotkać wiele dzikich traw i kwiatów?", "", "Na łące", "Na parkingu", "W głębokim jeziorze", "Na dachu"],
    ["Które miejsce jest polem uprawnym?", "", "Teren obsiany pszenicą", "Staw z kaczkami", "Las ze świerkami", "Park ze ścieżkami"],
    ["Które zwierzę można zobaczyć nad kwiatami na łące?", "", "Motyla", "Rekina", "Dorsza", "Rozgwiazdę"],
    ["Po czym poznasz dzięcioła w lesie?", "", "Stuka dziobem w pień drzewa.", "Buduje rafę koralową.", "Mieszka w ulu.", "Porusza się wyłącznie po wodzie."]
  ]
];

const healthTwo = [
  [
    ["Gdzie wyrzucisz czysty karton po butach?", "", "Do niebieskiego pojemnika na papier", "Do pojemnika na szkło", "Do brązowego pojemnika", "Do pojemnika na odpady zmieszane"],
    ["Co zrobić ze zużytą baterią?", "", "Oddać do punktu zbiórki baterii", "Wrzuć ją do papieru", "Zakopać na łące", "Wrzuć ją do bioodpadów"],
    ["Który odpad nadaje się do pojemnika na bioodpady?", "", "Skórka od banana", "Szklana butelka", "Plastikowa nakrętka", "Metalowa puszka"],
    ["Jak zmniejszasz ilość odpadów na wycieczce?", "", "Biorę bidon wielorazowy.", "Pakuję każdy przedmiot w osobną jednorazową torbę.", "Codziennie wyrzucam sprawny bidon.", "Zostawiam opakowania na ścieżce."]
  ],
  [
    ["Który napój najlepiej wybrać na co dzień, gdy chce Ci się pić?", "", "Wodę", "Napój energetyczny", "Słodką colę", "Syrop bez rozcieńczenia"],
    ["Jak urozmaicić drugie śniadanie?", "", "Dodać owoc lub warzywo do kanapki", "Zastąpić cały posiłek cukierkami", "Wypić tylko słodzony napój", "Zjeść wyłącznie sól"],
    ["Co oznacza urozmaicony jadłospis?", "", "Wybieranie różnych produktów", "Jedzenie wciąż tylko jednego produktu", "Pomijanie wszystkich posiłków", "Picie tylko słodzonych napojów"],
    ["Co zrobić, jeśli nie wiesz, czy produkt zawiera składnik, na który masz alergię?", "", "Zapytać zaufanego dorosłego, zanim go zjesz", "Sprawdzić przez zjedzenie kawałka", "Zignorować opakowanie", "Poprosić, by nikt o tym nie mówił"]
  ],
  [
    ["Kiedy warto umyć ręce?", "", "Po skorzystaniu z toalety i przed jedzeniem", "Tylko w dni parzyste", "Tylko po wakacjach", "Wyłącznie przed snem"],
    ["Jak myć ręce po zabawie na dworze?", "", "Wodą i mydłem", "Tylko wytrzeć o spodnie", "Posypać cukrem", "Dotknąć ręcznika suchymi dłońmi"],
    ["Czym zasłonić usta, kiedy kaszlesz i nie masz chusteczki?", "", "Zgięciem łokcia", "Dłonią kolegi", "Oknem", "Otwartym zeszytem"],
    ["Którego przedmiotu higienicznego nie pożyczasz innym?", "", "Szczoteczki do zębów", "Linijki", "Książki", "Kredki"]
  ]
];

const citizenshipTwo = [
  [
    ["Co jest przykładem prawa ucznia?", "", "Prawo do nauki", "Prawo do niszczenia rzeczy kolegów", "Prawo do przerywania każdemu", "Prawo do wyśmiewania innych"],
    ["Co jest przykładem obowiązku ucznia?", "", "Przestrzeganie zasad ustalonych w szkole", "Zabieranie zeszytów kolegów", "Celowe przeszkadzanie", "Ignorowanie potrzeb grupy"],
    ["Co możesz zrobić, gdy nie rozumiesz zadania?", "", "Poprosić nauczyciela o wyjaśnienie", "Wyśmiać osobę, która rozumie", "Schować cudzy zeszyt", "Udawać, że nie ma lekcji"],
    ["Co robisz, gdy widzisz, że ktoś jest wykluczany z zabawy?", "", "Zaproponuję mu dołączenie lub zgłoszę problem dorosłemu", "Powtarzam wyzwiska", "Nagrywam, żeby się z niego śmiać", "Zabieram mu przybory"]
  ],
  [
    ["Gdy światło dla pieszych jest czerwone, co robisz?", "", "Czekam przed jezdnią.", "Przechodzę szybkim krokiem.", "Wbiegam za innymi.", "Idę, gdy patrzę w telefon."],
    ["Gdzie przechodzisz przez jezdnię, jeśli obok jest przejście?", "", "Po przejściu dla pieszych, gdy jest bezpiecznie", "Tuż za zaparkowaną ciężarówką", "W dowolnym miejscu", "Na zakręcie bez widoczności"],
    ["Jaki wspólny numer alarmowy działa w Polsce i w Unii Europejskiej?", "", "112", "123", "011", "111"],
    ["Jaki numer jest przeznaczony w Polsce do wezwania pogotowia ratunkowego?", "", "999", "997", "998", "116"],
    ["Jaki numer jest przeznaczony w Polsce do wezwania straży pożarnej?", "", "998", "999", "996", "116"],
    ["Jak zaczniesz zgłoszenie alarmowe?", "", "Podam miejsce zdarzenia i powiem, co się stało.", "Najpierw opowiem dowcip.", "Powiem tylko, która jest godzina.", "Od razu się rozłączę."]
  ],
  [
    ["Co znajduje się na górnym pasie polskiej flagi?", "", "Kolor biały", "Kolor czerwony", "Kolor granatowy", "Kolor żółty"],
    ["Na jakim tle widnieje orzeł na godle Polski?", "", "Na czerwonym", "Na zielonym", "Na białym", "Na niebieskim"],
    ["Jak nazywa się hymn Polski?", "", "Mazurek Dąbrowskiego", "Krakowiaczek jeden", "Panie Janie", "Sto lat"],
    ["Które zachowanie pasuje do uroczystego śpiewania hymnu?", "", "Stoję spokojnie i okazuję szacunek.", "Prowadzę rozmowę z kolegą.", "Wbiegam na środek sali.", "Przerywam śpiew żartem."]
  ]
];
