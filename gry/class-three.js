"use strict";

const classThreeQuizModes = ["reading3", "grammar3", "numbers3", "problems3", "practical3",
  "nature3", "health3", "poland3"];
schoolQuizModes.push(...classThreeQuizModes);
Object.assign(puzzleGenerators, {
  reading3: readingThreePuzzles,
  grammar3: grammarThreePuzzles,
  numbers3: numberThreePuzzles,
  problems3: problemThreePuzzles,
  practical3: practicalThreePuzzles,
  nature3: (size, hard) => schoolBank(natureThree, size, hard),
  health3: (size, hard) => schoolBank(healthThree, size, hard),
  poland3: polandPuzzles
});
arcadeGames.writing3 = hard => playWriting(hard, ["writing3", writingThreeTasks(hard)]);

const storiesThree = [
  ["W piątek po lekcjach Ada i Michał poszli z klasą do biblioteki. Pani bibliotekarka rozdała dzieciom kartki z zagadkami. Ada pierwsza odnalazła książkę o morzu, ale poprosiła Michała o pomoc w odczytaniu ostatniej wskazówki. Wspólnie odkryli, że na końcu czeka zakładka do książki.", [
    ["Kto rozwiązywał zagadki razem?", "Ada i Michał", "Ada i bibliotekarka", "Michał i jego brat", "Bibliotekarka i jej koleżanka"],
    ["Gdzie dzieje się opowiadanie?", "W bibliotece", "Nad morzem", "W księgarni", "Na boisku"],
    ["Kiedy uczniowie poszli do biblioteki?", "W piątek po lekcjach", "W sobotę rano", "W poniedziałek przed szkołą", "W piątek przed lekcjami"],
    ["Co wydarzyło się bezpośrednio przed odkryciem nagrody?", "Ada poprosiła Michała o pomoc.", "Klasa weszła do biblioteki.", "Bibliotekarka rozdała kartki.", "Ada odnalazła książkę o morzu."]]],
  ["W niedzielę o świcie pani Ewa zabrała wnuka Jasia na spacer nad Wisłę. Przy brzegu zauważyli ślady ptaków. Jaś narysował je w zeszycie, a babcia pokazała mu przez lornetkę czaplę. Po powrocie porównali rysunek ze zdjęciami w atlasie.", [
    ["Kto jest bohaterem tekstu obok Jasia?", "Pani Ewa, jego babcia", "Pani Ewa, bibliotekarka", "Wujek Jasia", "Kolega Jasia"],
    ["Gdzie bohaterowie zauważyli ślady?", "Nad Wisłą", "Nad Odrą", "W ogrodzie", "W szkole"],
    ["Kiedy zaczął się spacer?", "W niedzielę o świcie", "W niedzielę po południu", "W sobotę wieczorem", "W poniedziałek w południe"],
    ["W jakiej kolejności zdarzyły się te czynności?", "Zauważyli ślady, narysowali je, zajrzeli do atlasu.", "Zajrzeli do atlasu, zauważyli ślady, narysowali je.", "Narysowali ślady, zajrzeli do atlasu, poszli nad Wisłę.", "Zajrzeli do atlasu, wrócili do domu, narysowali ślady."]]],
  ["W środę rano na szkolnym korytarzu odbyła się wystawa prac. Tomek przygotował model drzewa, ale przed otwarciem odpadł od niego papierowy liść. Hania przyniosła klej. Kiedy goście weszli na korytarz, model stał już na stole, a Tomek opowiadał o jego budowie.", [
    ["Kto pomógł Tomkowi?", "Hania", "Jaś", "Ada", "Kolega spoza szkoły"],
    ["Gdzie była wystawa?", "Na szkolnym korytarzu", "Na placu zabaw", "W bibliotece miejskiej", "W domu Tomka"],
    ["Kiedy odbyła się wystawa?", "W środę rano", "We wtorek po południu", "W środę wieczorem", "W piątek rano"],
    ["Co stało się przed przyniesieniem kleju?", "Odpadł papierowy liść.", "Goście obejrzeli gotowy model.", "Tomek opowiedział o modelu.", "Wystawa się skończyła."]]],
  ["W wakacyjny wtorek wieczorem Lena i jej brat Paweł obserwowali niebo z balkonu. Początkowo gwiazdy zasłaniały chmury. Dzieci przygotowały szkic nieba i poczekały. Gdy chmury się rozsunęły, odnalazły Wielki Wóz i zaznaczyły go na szkicu.", [
    ["Kto obserwował niebo?", "Lena i jej brat Paweł", "Lena i pani z biblioteki", "Paweł i jego dziadek", "Jaś i jego babcia"],
    ["Gdzie toczy się akcja?", "Na balkonie", "W lesie", "Nad morzem", "Na szkolnym korytarzu"],
    ["Kiedy bohaterowie oglądali niebo?", "We wtorek wieczorem podczas wakacji", "We wtorek rano podczas lekcji", "W niedzielę o świcie", "W środę w południe"],
    ["Co wydarzyło się na końcu?", "Dzieci zaznaczyły Wielki Wóz na szkicu.", "Dzieci wyszły na balkon.", "Dzieci zauważyły chmury.", "Dzieci zaczęły przygotowywać szkic."]]],
  ["W sobotę po południu w parku zaczęły się zawody na orientację. Iga czytała mapę, a Basia zapisywała numery punktów. Najpierw znalazły drewniany mostek, później starą lipę. Gdy wróciły na metę, razem sprawdziły, czy zapisały oba numery.", [
    ["Jaką rolę miała Iga?", "Czytała mapę.", "Zapisywała numery.", "Liczyła punkty na mecie.", "Wydawała mapy."],
    ["Gdzie odbyły się zawody?", "W parku", "W bibliotece", "Na stacji kolejowej", "Nad morzem"],
    ["Kiedy rozpoczęły się zawody?", "W sobotę po południu", "W środę rano", "W sobotę wieczorem", "W piątek po południu"],
    ["Co dziewczynki znalazły po drewnianym mostku?", "Starą lipę", "Metę", "Dąb", "Plac zabaw"]]]
];

function readingThreePuzzles(size, hard) {
  const bank = storiesThree.flatMap(([text, tasks]) =>
    tasks.map(task => ({ text, task })));
  return shuffledRounds(bank, size).map(({ text, task: [prompt, answer, ...other] }) => ({
    ...schoolQuiz(prompt, "Przeczytaj po cichu lub na głos. Przy głośnym czytaniu rób pauzy przy kropkach i przecinkach.",
      answer, other.slice(0, hard ? 3 : 2), "Odpowiedź: " + answer),
    speech: text,
    openText: true
  }));
}

const punctuationThree = [
  ["Wskaż zdanie pytające.", "", "Gdzie stoi rower?", "Gdzie stoi rower.", "Gdzie stoi rower,", "Gdzie stoi rower"],
  ["W którym zdaniu użyto przecinków w wyliczeniu?", "", "Kupiłem chleb, ser i jabłka.", "Kupiłem, chleb ser i jabłka.", "Kupiłem chleb ser, i jabłka.", "Kupiłem chleb ser i jabłka."],
  ["Zakończ spokojne zdanie oznajmujące.", "Jutro idę do szkoły", "Jutro idę do szkoły.", "Jutro idę do szkoły,", "Jutro idę do szkoły?", "Jutro idę do szkoły:"],
  ["Wybierz zapis gwałtownego okrzyku.", "", "Uwaga!", "Uwaga,", "Uwaga.", "Uwaga:"],
  ["Która wersja poprawnie rozdziela wołacz przecinkiem?", "", "Olu, zamknij okno.", "Olu zamknij okno.", "Olu zamknij, okno.", "Olu. zamknij okno."]
];
const spellingRulesThree = [
  ["W którym wyrazie «ó» wymienia się na «o» w podanej parze?", "Szukaj pary z wymianą ó → o.", "stół – stoły", "król – królowie", "wujek – wujkowie", "mucha – muchy"],
  ["W której parze «ó» wymienia się na «e»?", "", "siódmy – siedem", "góra – góry", "król – królowie", "pióro – pióra"],
  ["W której parze «rz» wymienia się na «r»?", "", "morze – morski", "rzeka – rzeki", "brzeg – brzegi", "rzepa – rzepy"],
  ["W którym wyrazie «rz» pojawia się po literze «p»?", "", "przygoda", "korzeń", "rzeka", "orzech"],
  ["Która para pokazuje wymianę «ż» na «g»?", "", "książka – księga", "żaba – żaby", "wieża – wieże", "żuk – żuki"],
  ["Która para pokazuje wymianę «ch» na «sz»?", "", "mucha – muszka", "chleb – chleby", "chwila – chwile", "chałupa – chałupy"],
  ["Wskaż poprawny zapis wyrazu przez «h».", "", "hałas", "chałas", "hałaz", "hałarz"],
  ["Wskaż poprawny zapis wyrazu przez «u».", "", "maluch", "malóch", "maluh", "malóchh"],
  ["Która para pokazuje wymianę «h» na «g»?", "", "wahać się – waga", "hałas – hałasy", "herb – herby", "huta – huty"]
];

function grammarThreePuzzles(size, hard) {
  const alphabetTasks = [
    ["Który wyraz będzie pierwszy w porządku alfabetycznym?", "", "arbuz", "cebula", "dynia", "burak"],
    ["Wskaż poprawną kolejność alfabetyczną.", "", "balon, basen, but", "basen, balon, but", "but, balon, basen", "balon, but, basen"],
    ["Która litera występuje w polskim alfabecie tuż po C?", "", "Ć", "D", "B", "A"],
    ["Wskaż podział wyrazu „telefon” na sylaby.", "", "te-le-fon", "tel-ef-on", "te-lef-on", "t-ele-fon"],
    ["Wskaż podział wyrazu „parasol” na sylaby.", "", "pa-ra-sol", "par-as-ol", "para-sol", "p-a-ra-sol"]
  ];
  const bank = [...grammarTasks, ...punctuationThree, ...spellingRulesThree.slice(0, hard ? undefined : 7), ...alphabetTasks];
  return shuffledRounds(bank, size).map(([prompt, clue, answer, ...other]) =>
    schoolQuiz(prompt, clue, answer, other.slice(0, hard ? 3 : 2), "Poprawna odpowiedź: " + answer));
}

const thirdDictations = [
  "Po długiej wędrówce wróciliśmy do schroniska. Na stole czekał gorący napój.",
  "W ogródku rosły róże, żółte tulipany i krzewy porzeczek. Babcia podlewała je rano.",
  "Po południu Hania przeczytała książkę i opowiedziała młodszemu bratu, co się w niej wydarzyło.",
  "Czy możesz przynieść zeszyt, ołówek i gumkę? Chcę narysować plan naszej wycieczki.",
  "Gdy wiatr ucichł, Józek podniósł papierowy latawiec. Jego siostra przytrzymała koniec sznurka.",
  "Rano wróbel usiadł na gałęzi brzozy. Chwilę później przyleciał drugi ptak.",
  "W poniedziałek nasza klasa odwiedziła muzeum. Największe wrażenie zrobiła na mnie stara mapa.",
  "Uwaga, nadchodzi burza! Schowajmy się w budynku i poczekajmy, aż przestanie grzmieć.",
  "Zanim wyruszymy, sprawdzimy godzinę, rozkład jazdy i prognozę pogody.",
  "Krzysiek podarował koleżance różowy długopis, ponieważ jej pióro przestało pisać."
];

function writingThreeTasks(hard) {
  const total = hard ? 30 : 20;
  const invitation = {
    title: "Napisz zaproszenie.",
    points: ["Napisz, kogo i na co zapraszasz.", "Podaj dzień, godzinę i miejsce.", "Podpisz się wymyślonym imieniem."],
    prompts: [
      ["Zaproś kolegę na klasową wystawę prac.", "Kubo, zapraszam Cię na wystawę prac klasy 3 w środę o 16:00 w sali 8. Maja"],
      ["Zaproś koleżankę na wspólne czytanie w bibliotece.", "Droga Olu, zapraszam Cię na wspólne czytanie w piątek o 17:00 w bibliotece przy parku. Ania"],
      ["Zaproś kolegę na rodzinny piknik.", "Tomku, zapraszam Cię na piknik w sobotę o 12:00 na polanie obok szkoły. Filip"]]
  };
  const prompts = Object.values({ ...compositionTopics, invitation }).flatMap(topic =>
    topic.prompts.map(([prompt, model]) => ({ topic, prompt, model })));
  const modes = shuffledRounds(["memory", "dictation", "composition", "composition", "composition"], total);
  const sentences = shuffledRounds(thirdDictations, modes.filter(mode => mode !== "composition").length);
  const compositions = shuffledRounds(prompts, modes.filter(mode => mode === "composition").length);
  let sentence = 0, composition = 0;
  return modes.map(mode => [mode, mode === "composition" ? compositions[composition++] : sentences[sentence++]]);
}

function classThreeNumber(prompt, clue, value, explanation) {
  return numericPuzzle(prompt, clue, value, [value + 1, value + 10, value > 10 ? value - 10 : value + 2], explanation);
}

function numberThreePuzzles(size, hard) {
  return shuffledRounds(["forward", "back", "add", "subtract", "divide", "equation"], size).map(type => {
    const total = randomInt(hard ? 200 : 60, hard ? 1000 : 500);
    const part = randomInt(10, total - 10);
    if (type === "divide") {
      const divisor = randomInt(2, 10), quotient = randomInt(2, 10);
      return classThreeNumber("Podziel liczby.", `${divisor * quotient} ÷ ${divisor}`, quotient,
        `${quotient} × ${divisor} = ${divisor * quotient}.`);
    }
    if (type === "forward" || type === "back") {
      const step = hard ? 10 : 1;
      const sign = type === "forward" ? 1 : -1;
      const first = sign > 0 ? total - 3 * step : total;
      const result = first + sign * 3 * step;
      return classThreeNumber("Wpisz w myślach kolejną liczbę.", `${first}, ${first + sign * step}, ${first + sign * step * 2}, ?`,
        result, `Za każdym razem ${sign > 0 ? "dodajemy" : "odejmujemy"} ${step}.`);
    }
    if (type === "equation") {
      const minus = hard && randomInt(0, 1) === 1;
      return classThreeNumber("Znajdź liczbę x.", minus ? `x − ${part} = ${total - part}` : `x + ${part} = ${total}`,
        minus ? total : total - part, minus ? `Dodaj ${part} do ${total - part}.` : `Odejmij ${part} od ${total}.`);
    }
    const add = type === "add";
    const text = add ? `${part} + ${total - part}` : `${total} − ${part}`;
    const result = add ? total : total - part;
    return classThreeNumber("Oblicz.", text, result, `${text} = ${result}.`);
  });
}

function problemThreePuzzles(size, hard) {
  return shuffledRounds(["library", "boxes", "money", "trip"], size).map(type => {
    const a = randomInt(20, 150), b = randomInt(12, 45), c = randomInt(4, 10), d = randomInt(2, 8);
    let text, answer, calculation, alternatives, steps, unit, prompt;
    switch (type) {
      case "library": {
        const first = a + b;
        const second = first - c;
        answer = second + (hard ? d : 0);
        text = `W klasowej biblioteczce było ${a} książek. Szkoła przyniosła ${b}, a dzieci wypożyczyły ${c}.`
          + (hard ? ` Po południu dzieci zwróciły ${d} książek.` : "");
        calculation = `${a} + ${b} − ${c}${hard ? ` + ${d}` : ""}`;
        alternatives = [`${b} + ${a} − ${c}${hard ? ` + ${d}` : ""}`];
        steps = `${a} + ${b} = ${first}; ${first} − ${c}${hard ? ` = ${second}; ${second} + ${d}` : ""}`;
        unit = "książek";
        prompt = "Ile książek jest teraz w biblioteczce?";
        break;
      }
      case "boxes": {
        const total = c * d;
        answer = total + b - (hard ? a % 10 : 0);
        text = `W ${c} jednakowych pudełkach jest po ${d} kredek. Obok leży jeszcze ${b} kredek.`
          + (hard ? ` Do innej klasy oddano ${a % 10} kredek.` : "");
        calculation = `${c} × ${d} + ${b}${hard ? ` − ${a % 10}` : ""}`;
        alternatives = [`${d} × ${c} + ${b}${hard ? ` − ${a % 10}` : ""}`,
          `(${c} × ${d}) + ${b}${hard ? ` − ${a % 10}` : ""}`];
        steps = `${c} × ${d} = ${total}; ${total} + ${b}${hard ? ` = ${total + b}; ${total + b} − ${a % 10}` : ""}`;
        unit = "kredek";
        prompt = "Ile kredek zostało?";
        break;
      }
      case "money": {
        const price = c * d;
        const paid = price + b;
        const change = a + b + price;
        answer = change - paid - (hard ? c : 0);
        text = `Kuba miał ${change} zł. Kupił ${c} zeszytów po ${d} zł i książkę za ${b} zł.`
          + (hard ? ` Zapłacił jeszcze ${c} zł za ołówek.` : "");
        calculation = `${change} − ${c} × ${d} − ${b}${hard ? ` − ${c}` : ""}`;
        alternatives = [`${change} − (${c} × ${d} + ${b}${hard ? ` + ${c}` : ""})`,
          `${change} − ${d} × ${c} − ${b}${hard ? ` − ${c}` : ""}`];
        steps = `${c} × ${d} = ${price}; ${price} + ${b} = ${paid}; ${change} − ${paid}${hard ? ` − ${c}` : ""}`;
        unit = "zł";
        prompt = "Ile złotych zostało Kubie?";
        break;
      }
      default: {
        const portion = b + c;
        const extra = portion - d;
        const first = a + portion;
        answer = first + (hard ? extra : 0);
        text = `Pierwszy odcinek trasy miał ${a} m, a drugi ${b} m i jeszcze ${c} m.`
          + (hard ? ` Trzeci odcinek był o ${d} m krótszy od drugiego.` : "");
        calculation = hard ? `${a} + (${b} + ${c}) + (${b} + ${c} − ${d})` : `${a} + ${b} + ${c}`;
        alternatives = hard ? [`${a} + 2 × (${b} + ${c}) − ${d}`] : [`${a} + ${c} + ${b}`, `${a} + (${b} + ${c})`];
        steps = hard ? `${b} + ${c} = ${portion}; ${portion} − ${d} = ${extra}; ${a} + ${portion} + ${extra}`
          : `${b} + ${c} = ${portion}; ${a} + ${portion}`;
        unit = "m";
        prompt = "Ile metrów miała cała trasa?";
      }
    }
    return {
      ...classThreeNumber(prompt, text, answer, `${calculation} = ${answer}. Odpowiedź: ${answer} ${unit}.`),
      typed: true,
      calculations: [calculation, steps, ...alternatives],
      answerLabel: "Wpisz wynik"
    };
  });
}

function practicalThreePuzzles(size, hard) {
  const shapeNames = [["—", "Odcinek"], ["□", "Kwadrat"], ["▭", "Prostokąt"], ["○", "Koło"], ["△", "Trójkąt"]];
  const clockTime = (hour, minutes) => String(hour).padStart(2, "0") + ":" + String(minutes).padStart(2, "0");
  return shuffledRounds(["shape", "perimeter", "time", "calendar", "cash", "length", "mass", "volume"], size).map(type => {
    const a = randomInt(3, 9), b = randomInt(2, 8);
    switch (type) {
      case "shape": {
        const [figure, name] = shuffled(shapeNames)[0];
        return schoolQuiz("Jak nazywa się zaznaczony kształt?", figure, name,
          shuffled(shapeNames.map(([, label]) => label).filter(label => label !== name)).slice(0, 3), "To " + name.toLowerCase() + ".");
      }
      case "perimeter": {
        const figure = shuffled(["square", "rectangle", "triangle"])[0];
        const description = {
          square: `Kwadrat o boku ${a} cm.`,
          rectangle: `Prostokąt o bokach ${a} cm i ${b} cm.`,
          triangle: `Trójkąt o bokach ${a} cm, ${a} cm i ${Math.min(a, b)} cm.`
        }[figure];
        const length = {
          square: a * 4,
          rectangle: (a + b) * 2,
          triangle: a * 2 + Math.min(a, b)
        }[figure];
        return classThreeNumber("Ile centymetrów ma obwód figury?", description, length, "Dodaj długości wszystkich boków.");
      }
      case "time": {
        const hour = randomInt(1, 10), minute = 5 * randomInt(hard ? 1 : 0, hard ? 11 : 6);
        const duration = hard ? 35 + 5 * b : 15 + 5 * b;
        const time = hour * 60 + minute + duration;
        const answer = clockTime(Math.floor(time / 60), time % 60);
        return {
          ...schoolQuiz("Która będzie godzina?", `Jest czas pokazany na zegarze. Ile wskaże za ${duration} min?`, answer,
            [clockTime(Math.floor((time + 5) / 60), (time + 5) % 60),
              clockTime(Math.floor((time + 10) / 60), (time + 10) % 60),
              clockTime(Math.floor((time - 5) / 60), (time - 5) % 60)],
            `${clockTime(hour, minute)} + ${duration} min = ${answer}.`),
          clock: [hour, minute]
        };
      }
      case "calendar": {
        if (a % 2 === 0) {
          const start = randomInt(0, 6), days = hard ? 14 + b : 7 + b;
          const answer = weekdays[(start + days) % 7];
          return schoolQuiz("Jaki to będzie dzień tygodnia?", `Dziś jest ${weekdays[start]}. Jaki dzień będzie za ${days} dni?`,
            answer, shuffled(weekdays.filter(value => value !== answer)).slice(0, 3), "Tydzień ma 7 dni. Wynik: " + answer + ".");
        }
        const start = randomInt(0, 11), count = hard ? a : 2;
        const answer = months[(start + count) % 12];
        return schoolQuiz("Jaki to będzie miesiąc?", `Jest ${months[start]}. Przesuń się o ${count} ${count < 5 ? "miesiące" : "miesięcy"} do przodu.`,
          answer, shuffled(months.filter(value => value !== answer)).slice(0, 3), "Poprawny miesiąc: " + answer + ".");
      }
      case "cash": {
        const value = a * 100 + 10 * b;
        const paid = hard ? 2000 : 1000;
        return classThreeNumber("Ile groszy reszty otrzymasz?",
          `Zakupy kosztują ${a} zł ${10 * b} gr, a zapłacono ${paid / 100} zł.`, paid - value,
          `1 zł = 100 gr. ${paid} − ${value} = ${paid - value} gr.`);
      }
      case "length": {
        const amount = a * 100 + b * 10;
        return classThreeNumber("Ile to centymetrów?", `${a} m i ${b * 10} cm`, amount, `1 m = 100 cm. Razem ${amount} cm.`);
      }
      case "mass":
        return classThreeNumber(hard ? "Ile to gramów?" : "Ile to dekagramów?", `${a} kg i ${b} dag`,
          hard ? a * 1000 + b * 10 : a * 100 + b, "1 kg = 100 dag, a 1 dag = 10 g.");
      default:
        return classThreeNumber("Ile to mililitrów?", `${a} l i ${b * 50} ml`, a * 1000 + b * 50, "1 litr to 1000 mililitrów.");
    }
  });
}

const natureThree = [
  [
    ["Dlaczego dzięcioł bębni dziobem w pień?", "", "Może szukać owadów w korze albo porozumiewać się z innymi dzięciołami.", "Żeby wysuszyć wodę w rzece.", "Żeby posadzić trawę.", "Żeby przejść na drugą stronę jezdni."],
    ["Który zestaw najbardziej pasuje do łąki?", "", "Trawy, koniczyna i motyle", "Świerki, mchy i dzięcioły", "Węgorz, szczupak i glony", "Sosny, jarzębiny i wiewiórki"],
    ["Co najlepiej opisuje pole uprawne?", "", "Miejsce, gdzie sieje się i pielęgnuje rośliny uprawne.", "Wszystkie drzewa w lesie.", "Fragment morza blisko plaży.", "Staw zamieszkany przez ryby."],
    ["Jaką rolę pełnią pszczoły, odwiedzając kwiaty?", "", "Przenoszą pyłek między kwiatami.", "Obniżają temperaturę w glebie.", "Zjadają korzenie drzew.", "Zamieniają kwiaty w kamienie."],
    ["Które zwierzę można zobaczyć na łące polujące na drobne zwierzęta?", "", "Bociana", "Dorsza", "Wieloryba", "Ośmiornicę"],
    ["Które drzewo można rozpoznać po żołędziach?", "", "Dąb", "Brzozę", "Świerk", "Sosnę"]
  ],
  [
    ["Jak nazywa się bardzo niska chmura, która ogranicza widoczność przy ziemi?", "", "Mgła", "Grad", "Tęcza", "Szron"],
    ["Czym jest grad?", "", "Opadem bryłek lodu", "Parą unoszącą się z kubka", "Mgłą tuż nad ziemią", "Kolorowym łukiem na niebie"],
    ["Co dociera do nas wcześniej podczas odległej burzy?", "", "Błyskawicę", "Dźwięk grzmotu", "Śnieg", "Szron"],
    ["Co można mierzyć deszczomierzem?", "", "Ilość opadów", "Siłę wiatru", "Temperaturę powietrza", "Czas dnia"],
    ["Kiedy można zobaczyć tęczę?", "", "Gdy światło słoneczne przechodzi przez krople wody.", "Wyłącznie w całkowitej ciemności.", "Tylko pod wodą.", "Wyłącznie w zamkniętym pokoju."]
  ],
  [
    ["Czym jest Słońce?", "", "Gwiazdą", "Planetą", "Księżycem", "Kometą"],
    ["Która planeta jest najbliżej Słońca?", "", "Merkury", "Wenus", "Ziemia", "Mars"],
    ["Co krąży wokół Ziemi?", "", "Księżyc", "Jowisz", "Słońce", "Saturn"],
    ["Co powoduje następowanie dnia i nocy?", "", "Obrót Ziemi wokół własnej osi", "Przesuwanie się chmur", "Obrót Księżyca wokół Ziemi", "Opadanie deszczu"],
    ["Która planeta słynie z dobrze widocznych pierścieni?", "", "Saturn", "Merkury", "Wenus", "Ziemia"]
  ],
  [
    ["Co zrobić, jeśli w lesie widzisz dzikie zwierzę?", "", "Obserwować z dystansu i zostawić je w spokoju.", "Podejść i je dokarmiać.", "Gonić je do zarośli.", "Zabrać je do domu bez konsultacji."],
    ["Co pomaga chronić wodę?", "", "Oddawanie zużytych olejów do właściwej zbiórki", "Wylewanie farby do strumienia", "Wrzucanie plastiku do rzeki", "Zostawianie baterii przy studni"],
    ["Co zrobisz z pustą puszką po napoju bez kaucji?", "", "Wyrzucę ją do pojemnika na metale i tworzywa.", "Wrzucę ją do bioodpadów.", "Zostawię ją na łące.", "Wrzucę ją do szkła."],
    ["Co pozwala ograniczyć zużycie energii w pustym pokoju?", "", "Wyłączenie światła", "Włączenie drugiej lampki", "Włączenie telewizora", "Otwieranie lodówki dla światła"]
  ]
];

const healthThree = [
  [
    ["Który narząd pompuje krew?", "", "Serce", "Żołądek", "Płuca", "Jelito"],
    ["Które narządy służą do oddychania?", "", "Płuca", "Kości nóg", "Żołądek", "Ucho"],
    ["W którym narządzie pokarm miesza się z sokiem żołądkowym?", "", "Żołądek", "Serce", "Ucho", "Płuca"],
    ["Po co organizmowi sen?", "", "Żeby odpocząć i się regenerować.", "Żeby nie potrzebować wody.", "Żeby zastąpić wszystkie posiłki.", "Żeby przestać oddychać."],
    ["Co pozwala mięśniom poruszać częściami ciała?", "", "Napinanie się mięśni i ich współpraca z kośćmi", "Wyłącznie bicie serca", "Wyłącznie praca żołądka", "Brak jakiegokolwiek ruchu"]
  ],
  [
    ["Co w szkolnym modelu piramidy zdrowego żywienia jest zalecane często i w większej ilości niż słodycze?", "", "Warzywa i owoce", "Napoje energetyczne", "Cukierki i lizaki", "Wyłącznie słodkie ciastka"],
    ["Który wybór pasuje do urozmaiconego śniadania?", "", "Kanapka z warzywem, jogurt i woda.", "Tylko cukierki.", "Tylko napój gazowany.", "Tylko chipsy."],
    ["Co należy do codziennych zdrowych nawyków?", "", "Regularny ruch, woda i zróżnicowane posiłki", "Codzienne zastępowanie posiłku słodyczami", "Pomijanie snu", "Picie zamiast wody napojów energetycznych"],
    ["Co zrobić z owocem przed jedzeniem, jeśli można go umyć?", "", "Umyć go pod wodą.", "Położyć go na brudnej ławce.", "Zostawić w otwartym koszu.", "Wytrzeć go o podłogę."],
    ["Jak dbać o zęby na co dzień?", "", "Regularnie myć zęby pastą z fluorem.", "Myć je tylko w niedzielę.", "Używać wyłącznie słodkiego napoju.", "Pożyczać szczoteczkę innym."]
  ],
  [
    ["Jaki numer alarmowy jest wspólny dla krajów Unii Europejskiej?", "", "112", "123", "119", "117"],
    ["Jaki polski numer łączy z dyspozytornią medyczną?", "", "999", "998", "116", "111"],
    ["Co podasz, dzwoniąc po pilną pomoc?", "", "Miejsce, opis zdarzenia i liczbę osób potrzebujących pomocy.", "Tylko nazwę ulubionej gry.", "Wyłącznie swoje imię i koniec rozmowy.", "Tylko aktualną godzinę."],
    ["Kiedy można zakończyć połączenie alarmowe?", "", "Gdy osoba przyjmująca zgłoszenie powie, że można się rozłączyć.", "Natychmiast po wybraniu numeru.", "Zanim podam miejsce.", "Gdy przypomnę sobie inny numer."],
    ["Co zrobisz, gdy ktoś nagle potrzebuje pomocy i jesteś w szkole?", "", "Natychmiast powiadomię nauczyciela lub innego dorosłego.", "Schowam się i zaczekam do jutra.", "Wyślę zabawny obrazek.", "Pójdę w inne miejsce bez słowa."]
  ]
];

const mapLocations = [
  ["Morze Bałtyckie", 17.4, 54.83, "Północ Polski, nad wybrzeżem."],
  ["Tatry", 19.96, 49.27, "Południe Polski, przy granicy ze Słowacją."],
  ["Sudety", 16.0, 50.72, "Południowy zachód kraju, przy granicy z Czechami."],
  ["Mazury", 21.57, 53.91, "Północno-wschodnia część Polski i region licznych jezior."],
  ["Mazowsze", 21.02, 52.22, "Środkowo-wschodnia część kraju, okolice Warszawy."],
  ["Wielkopolska", 16.93, 52.41, "Zachodnia część kraju, okolice Poznania."],
  ["Wisła", 19.68, 52.54, "Dłuższa rzeka na schemacie, od południa między innymi przez Kraków i Warszawę."],
  ["Odra", 16.11, 51.60, "Rzeka na zachodzie, przepływa między innymi przez Wrocław."]
];
const polandHistory = [
  ["Który rok przyjmuje się jako datę chrztu Polski?", "", "966", "1410", "1791", "1918"],
  ["Które wydarzenie upamiętnia 11 listopada?", "", "Odzyskanie niepodległości w 1918 roku", "Chrzest Polski", "Uchwalenie Konstytucji 3 maja", "Bitwę pod Grunwaldem"],
  ["Jakie wydarzenie upamiętnia święto 3 maja?", "", "Uchwalenie Konstytucji 3 maja w 1791 roku", "Odzyskanie niepodległości", "Powstanie miasta Krakowa", "Chrzest Polski"],
  ["W którym roku odbyła się bitwa pod Grunwaldem?", "", "1410", "966", "1791", "1918"],
  ["Co przedstawia polskie godło?", "", "Białego orła w koronie na czerwonym tle", "Czerwonego orła na białym tle", "Białego bociana na zielonym tle", "Złotego lwa na czerwonym tle"],
  ["Jak nazywa się hymn Polski?", "", "Mazurek Dąbrowskiego", "Warszawianka", "Panie Janie", "Krakowiaczek jeden"],
  ["Jakie kolory ma polska flaga, licząc od góry?", "", "Biały i czerwony", "Czerwony i biały", "Niebieski i biały", "Zielony i biały"],
  ["Które miasto jest stolicą Polski?", "", "Warszawa", "Kraków", "Poznań", "Gdańsk"],
  ["Co możesz zrobić, gdy w parku zepsuła się ławka?", "", "Powiedzieć dorosłemu, aby zgłosił usterkę zarządcy.", "Ukryć uszkodzenie.", "Celowo zniszczyć następną ławkę.", "Przenieść ławkę na ulicę."],
  ["Po co społeczność ustala wspólne zasady?", "", "Żeby łatwiej dbać o bezpieczeństwo i współpracę.", "Żeby zawsze wygrywała jedna osoba.", "Żeby nikt ze sobą nie rozmawiał.", "Żeby każdy robił to samo bez przerwy."],
  ["Co jest przykładem dbania o wspólne miejsce?", "", "Segreguję śmieci i szanuję wspólne wyposażenie.", "Rzucam papierki na chodnik.", "Rysuję po cudzym ogrodzeniu.", "Niszczę wspólną tablicę."],
  ["Jak podjąć decyzję, gdy w klasie są różne propozycje?", "", "Omówić pomysły i uzgodnić sposób wyboru.", "Przerywać innym.", "Wyśmiać każdą inną propozycję.", "Schować materiały całej grupie."]
];

function polandPuzzles(size, hard) {
  const territory = mapLocations.map(location => ({ location }));
  const history = polandHistory.map(question => ({ question }));
  return shuffledRounds([...territory, ...history], size).map(({ location, question }) => {
    if (location) {
      const [name, longitude, latitude, hint] = location;
      const alternatives = shuffled(mapLocations.map(([label]) => label).filter(label => label !== name));
      return {
        ...schoolQuiz("Rozpoznaj miejsce lub rzekę oznaczoną kropką.", hard ? "" : hint, name,
          alternatives.slice(0, hard ? 3 : 2), name + ". " + hint),
        map: { longitude, latitude, hint }
      };
    }
    const [prompt, clue, answer, ...others] = question;
    return schoolQuiz(prompt, clue, answer, others.slice(0, hard ? 3 : 2), "Poprawna odpowiedź: " + answer + ".");
  });
}

function showPolandMap(location) {
  const frame = get("school-map");
  frame.hidden = !location;
  if (!location) return;
  const image = frame.querySelector("img");
  const source = new URL(location.image || "images/polska-mapa.png", appRoot).href;
  if (image.getAttribute("src") !== source) image.src = source;
  const marker = frame.querySelector(".map-marker");
  const x = location.x ?? (7 + 86 * (location.longitude - 14) / 10.5);
  const y = location.y ?? (7 + 86 * (55.2 - location.latitude) / 6.7);
  marker.style.left = `${x}%`;
  marker.style.top = `${y}%`;
  frame.setAttribute("aria-label", `${location.label || "Mapa Polski"} z zaznaczoną kropką. ${location.hint}`);
}
