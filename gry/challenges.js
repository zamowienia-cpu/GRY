"use strict";

const puzzleGenerators = {
  math: mathPuzzles,
  sequence: sequencePuzzles,
  cipher: cipherPuzzles,
  cases: casePuzzles,
  addition: (size, hard) => arithmeticPuzzles(size, hard, ["add", "subtract"]),
  times: (size, hard) => arithmeticPuzzles(size, hard, ["multiply", "divide"]),
  equations: (size, hard) => arithmeticPuzzles(size, hard, ["equation"]),
  powers: (size, hard) => arithmeticPuzzles(size, hard, ["square", "root"]),
  units: unitPuzzles,
  order: (size, hard) => shuffledRounds(["order", "fraction"], size).map(type => mathPuzzle(type, hard))
};

function randomInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function numericPuzzle(prompt, clue, answer, candidates, explanation) {
  const others = [...new Set([...candidates, answer + 1, answer + 2, answer + 3])].filter(value => value !== answer).slice(0, 3);
  return {
    prompt,
    clue,
    explanation,
    example: [],
    options: shuffled([answer, ...others]).map(value => choice(value, String(value), null, value === answer))
  };
}

function mathPuzzles(size, hard) {
  const types = hard
    ? ["order", "fraction", "equation", "percent", "area", "negative"]
    : ["order", "fraction", "equation", "area"];
  return shuffledRounds(types, size).map(type => mathPuzzle(type, hard));
}

function mathPuzzle(type, hard) {
  const a = randomInt(3, hard ? 12 : 8);
  const b = randomInt(2, 7);
  const c = randomInt(2, 5);
  switch (type) {
    case "order": {
      const answer = hard ? (a + b) * c : a + b * c;
      const clue = hard ? `(${a} + ${b}) × ${c}` : `${a} + ${b} × ${c}`;
      const other = hard ? a + b * c : (a + b) * c;
      return numericPuzzle("Oblicz wartość wyrażenia.", clue, answer, [other, answer - c, answer + b],
        hard ? "Najpierw wykonaj działanie w nawiasie." : "Najpierw pomnóż, potem dodaj.");
    }
    case "fraction": {
      const denominator = randomInt(3, hard ? 9 : 5);
      const numerator = hard ? randomInt(2, denominator - 1) : 1;
      const total = a * denominator;
      const answer = a * numerator;
      return numericPuzzle("Oblicz część liczby.", `${numerator}/${denominator} z ${total}`, answer,
        [answer + a, answer - numerator, total + numerator],
        `${total} ÷ ${denominator} = ${a}, a ${a} × ${numerator} = ${answer}.`);
    }
    case "equation": {
      const multiplier = hard ? b : 1;
      const right = multiplier * a + c;
      const left = hard ? `${multiplier}x + ${c}` : `x + ${c}`;
      return numericPuzzle("Znajdź liczbę x.", `${left} = ${right}`, a, [a + c, a - 1, a + 1],
        hard ? "Odejmij składnik po obu stronach, a potem podziel przez współczynnik przy x."
          : "Odejmij znany składnik od sumy.");
    }
    case "percent": {
      const percent = [10, 25, 50, 75][randomInt(0, 3)];
      const total = a * 20;
      const answer = total * percent / 100;
      return numericPuzzle("Oblicz procent liczby.", `${percent}% z ${total}`, answer,
        [answer + 5, answer - 1, answer + 10],
        `Pomnóż ${total} przez ${percent} i podziel przez 100.`);
    }
    case "area":
      return numericPuzzle("Jakie jest pole prostokąta w cm²?", `Boki: ${a} cm i ${b} cm`, a * b,
        [a + b, 2 * (a + b), a * b + 1, a * b - 1], "Pomnóż długości obu boków.");
    default:
      return numericPuzzle("Oblicz różnicę temperatur.", `Z −${a}°C do +${b}°C. O ile stopni wzrosła temperatura?`,
        a + b, [a - b, b - a, a + b + 1, a + b - 1], "Policz stopnie od temperatury ujemnej do zera, a potem od zera do dodatniej.");
  }
}

function sequencePuzzles(size, hard) {
  const types = hard
    ? ["add", "grow", "multiply", "alternate", "sum", "squares"]
    : ["add", "subtract", "multiply", "alternate"];
  return shuffledRounds(types, size).map(type => {
    const start = randomInt(2, 6);
    const step = randomInt(2, hard ? 8 : 5);
    const values = [type === "subtract" ? start + 5 * step : start];
    let explanation;
    for (let index = 1; index <= 5; index++) {
      const previous = values[index - 1];
      switch (type) {
        case "subtract":
          values.push(previous - step);
          explanation = `Za każdym razem odejmujemy ${step}.`;
          break;
        case "grow":
          values.push(previous + step + index - 1);
          explanation = `Najpierw dodajemy ${step}, a potem zwiększamy dodawaną liczbę o 1 w każdym kroku.`;
          break;
        case "multiply":
          values.push(previous * 2);
          explanation = "Każda liczba jest dwa razy większa od poprzedniej.";
          break;
        case "alternate":
          values.push(previous + (index % 2 ? step : -1));
          explanation = `Na przemian dodajemy ${step} i odejmujemy 1.`;
          break;
        case "sum":
          values.push(index === 1 ? start + step : previous + values[index - 2]);
          explanation = "Każda kolejna liczba to suma dwóch poprzednich.";
          break;
        case "squares":
          values[0] = start ** 2;
          values.push((start + index) ** 2);
          explanation = "To kwadraty kolejnych liczb.";
          break;
        default:
          values.push(previous + step);
          explanation = `Za każdym razem dodajemy ${step}.`;
      }
    }
    const answer = values.pop();
    const previous = values.at(-1);
    return numericPuzzle("Jaka liczba będzie następna?", values.join("  ·  ") + "  ·  ?",
      answer, [previous, answer + step, answer - 1, answer + 1], explanation);
  });
}

const cipherAlphabet = "AĄBCĆDEĘFGHIJKLŁMNŃOÓPQRSŚTUVWXYZŹŻ";

function shiftWord(word, shift) {
  return [...word].map(letter => {
    const index = cipherAlphabet.indexOf(letter);
    return index < 0 ? letter : cipherAlphabet[(index + shift + cipherAlphabet.length) % cipherAlphabet.length];
  }).join("");
}

function cipherPuzzles(size, hard) {
  const cardWords = items.map(item => item.name.normalize("NFC").toLocaleUpperCase("pl"))
    .filter(word => word.length <= 16 && /[A-ZĄĆĘŁŃÓŚŹŻ]/.test(word));
  const words = [...new Set([...cardWords, "KOD", "MOST", "LAS", "MAPA", "SOWA", "ZAMEK",
    "ŚLAD", "SKARB", "BURSZTYN", "GÓRA", "DROGA", "RZEKA", "ŹRÓDŁO", "ŻAGIEL", "OGRÓD",
    "IGŁA", "LATARNIA", "PODRÓŻ", "ZAGADKA", "KSIĄŻKA", "KŁÓDKA", "ZEGAR", "KOMPAS",
    "WYSPA", "FALA", "KSIĘŻYC", "WĄWÓZ", "RYŚ", "NIEDŹWIEDŹ", "PĘDZEL"])];
  return shuffledRounds(words, size).map(word => {
    const shift = hard ? randomInt(2, 5) : 1;
    const encrypted = shiftWord(word, shift);
    const options = shuffled([word, shiftWord(word, -1), shiftWord(word, 1), shiftWord(word, 2)]);
    const instruction = hard ? `Cofnij każdą literę o ${shift} ${shift === 5 ? "miejsc" : "miejsca"}.` : "Cofnij każdą literę o jedno miejsce.";
    return {
      prompt: instruction,
      clue: encrypted + "  ·  Alfabet: " + cipherAlphabet,
      explanation: `${encrypted} to po odszyfrowaniu ${word}.`,
      example: [],
      options: options.map(value => choice(value, value, null, value === word))
    };
  });
}

const nounCases = [
  {
    name: "Mianownik",
    question: "kto? co?",
    singular: [
      ["pies", "Na kanapie śpi ____.", "pies", "psa", "psem", "psu"],
      ["piłka", "Po boisku toczy się ____.", "piłka", "piłkę", "piłką", "piłki"],
      ["pociąg", "Na stację wjeżdża ____.", "pociąg", "pociągu", "pociągiem", "pociągowi"],
      ["chmura", "Nad górami unosi się ____.", "chmura", "chmurę", "chmurą", "chmurze"]
    ],
    plural: ["gwiazda", "Na niebie świecą ____.", "gwiazdy", "gwiazdom", "gwiazdami", "gwiazd"]
  },
  {
    name: "Dopełniacz",
    question: "kogo? czego?",
    singular: [
      ["zeszyt", "W plecaku nie ma ____.", "zeszytu", "zeszyt", "zeszytem", "zeszytowi"],
      ["mąka", "Do ciasta nie dodajemy ____.", "mąki", "mąka", "mąkę", "mąką"],
      ["klucz", "Szukam ____ do bramy.", "klucza", "klucz", "kluczem", "kluczowi"],
      ["latarka", "Zapomnieliśmy ____.", "latarki", "latarka", "latarką", "latarkę"]
    ],
    plural: ["jabłko", "W koszyku nie ma ____.", "jabłek", "jabłka", "jabłkami", "jabłkom"]
  },
  {
    name: "Celownik",
    question: "komu? czemu?",
    singular: [
      ["siostra", "Podaruję ____ książkę.", "siostrze", "siostry", "siostrą", "siostrę"],
      ["kot", "Naleję ____ wody do miski.", "kotu", "kota", "kotem", "kot"],
      ["babcia", "Przeczytamy ____ ten list.", "babci", "babcię", "babcią", "babcia"],
      ["brat", "Pożyczę ____ rower.", "bratu", "bratem", "brata", "brat"]
    ],
    plural: ["gość", "Rozdaliśmy ____ mapy miasta.", "gościom", "gośćmi", "gości", "goście"]
  },
  {
    name: "Biernik",
    question: "kogo? co?",
    singular: [
      ["mapa", "Rozkładam ____ na stole.", "mapę", "mapa", "mapą", "mapy"],
      ["wiewiórka", "W parku widzę ____.", "wiewiórkę", "wiewiórka", "wiewiórką", "wiewiórki"],
      ["kolacja", "Przygotowuję ____.", "kolację", "kolacja", "kolacją", "kolacji"],
      ["paczka", "Odbieramy ____ na poczcie.", "paczkę", "paczka", "paczką", "paczce"]
    ],
    plural: ["muszla", "Na brzegu zbieramy ____.", "muszle", "muszli", "muszlami", "muszlom"]
  },
  {
    name: "Narzędnik",
    question: "kim? czym? (z kim? z czym?)",
    singular: [
      ["ołówek", "Rysuję ____.", "ołówkiem", "ołówek", "ołówka", "ołówkowi"],
      ["kredka", "Narysuj kółko ____.", "kredką", "kredka", "kredkę", "kredce"],
      ["pędzel", "Maluję ____.", "pędzlem", "pędzel", "pędzla", "pędzlowi"],
      ["rower", "Jadę do szkoły ____.", "rowerem", "roweru", "rowerowi", "rower"]
    ],
    plural: ["warzywo", "Podajemy ryż z ____.", "warzywami", "warzyw", "warzywom", "warzywa"]
  },
  {
    name: "Miejscownik",
    question: "o kim? o czym?",
    singular: [
      ["podróż", "Rozmawiamy o ____.", "podróży", "podróż", "podróżą", "podróżom"],
      ["zamek", "Czytam o starym ____.", "zamku", "zamek", "zamkiem", "zamkowi"],
      ["las", "Opowiadamy o ____.", "lesie", "las", "lasem", "lasu"],
      ["ławka", "Siedzę na ____.", "ławce", "ławkę", "ławką", "ławka"]
    ],
    plural: ["planeta", "Czytamy o ____ Układu Słonecznego.", "planetach", "planetami", "planetom", "planety"]
  },
  {
    name: "Wołacz",
    question: "bezpośredni zwrot do kogoś",
    singular: [
      ["Ola", "____, chodź z nami!", "Olu", "Ola", "Olę", "Olą"],
      ["przyjaciel", "Drogi ____, dziękuję za pomoc!", "przyjacielu", "przyjaciel", "przyjaciela", "przyjacielem"],
      ["tata", "____, pokaż mi zdjęcie!", "Tato", "Tata", "Tatę", "Tatą"],
      ["babcia", "____, posłuchaj tej piosenki!", "Babciu", "Babcia", "Babcię", "Babcią"]
    ],
    plural: ["kolega", "Drodzy ____, zapraszam was do stołu!", "koledzy", "kolegów", "kolegami", "kolegom"]
  }
];

function casePuzzles(size, hard) {
  const pool = nounCases.flatMap(nounCase => {
    const examples = nounCase.singular.map(data => ({ nounCase, data, plural: false }));
    if (hard) examples.push({ nounCase, data: nounCase.plural, plural: true });
    return examples;
  });
  const required = nounCases.map(nounCase => shuffled(pool.filter(entry => entry.nounCase === nounCase))[0]);
  const remaining = pool.filter(entry => !required.includes(entry));
  const selected = [...required, ...shuffled(remaining).slice(0, size - required.length)];
  return shuffled(selected).map(({ nounCase, data, plural }) => {
    const [noun, sentence, answer, ...others] = data;
    const hint = ` · ${nounCase.name}` + (hard ? "" : ` (${nounCase.question})`);
    const explanation = sentence.replace("____", answer) + ` ${nounCase.name} · ${nounCase.question}`;
    return {
      prompt: sentence,
      clue: `Rzeczownik: ${noun} · liczba ${plural ? "mnoga" : "pojedyncza"}${hint}`,
      explanation,
      example: [],
      options: shuffled([answer, ...others]).map(value => choice(value, value, null, value === answer))
    };
  });
}

function arithmeticPuzzles(size, hard, types) {
  return shuffledRounds(types, size).map(type => {
    const a = randomInt(2, hard ? 10 : 6);
    const b = randomInt(2, hard ? 10 : 6);
    const limit = hard ? 100 : 30;
    const sumOrDifference = randomInt(12, limit);
    const term = randomInt(2, sumOrDifference - 2);
    switch (type) {
      case "add":
        return numericPuzzle("Oblicz sumę.", `${term} + ${sumOrDifference - term}`, sumOrDifference,
          [sumOrDifference - 1, sumOrDifference + 1, sumOrDifference - 2], `Suma wynosi ${sumOrDifference}.`);
      case "subtract":
        return numericPuzzle("Oblicz różnicę.", `${sumOrDifference} − ${term}`, sumOrDifference - term,
          [term, sumOrDifference - term + 10, sumOrDifference - term - 1], "Odejmij drugą liczbę od pierwszej.");
      case "multiply":
        return numericPuzzle("Oblicz iloczyn.", `${a} × ${b}`, a * b,
          [a * b + a, a * b - a, a * b + b], `${a} razy po ${b} daje ${a * b}.`);
      case "divide":
        return numericPuzzle("Oblicz iloraz.", `${a * b} ÷ ${a}`, b, [a, b - 1, b + 1], `Sprawdzenie: ${b} × ${a} = ${a * b}.`);
      case "equation": {
        const x = hard ? -b : b;
        const right = a * x + term;
        return numericPuzzle("Rozwiąż równanie.", `${a}x + ${term} = ${right}`, x,
          [x + a, -x, x - 1], `Po odjęciu ${term} otrzymasz ${a}x = ${a * x}. Podziel obie strony przez ${a}.`);
      }
      case "square":
        return numericPuzzle("Oblicz kwadrat liczby.", `${a}²`, a ** 2,
          [a * 2, (a + 1) ** 2, (a - 1) ** 2], `${a}² to ${a} × ${a}.`);
      default:
        return numericPuzzle("Oblicz pierwiastek kwadratowy.", `√${a ** 2}`, a,
          [a + 1, a - 1, a ** 2], `${a} × ${a} = ${a ** 2}.`);
    }
  });
}

const unitPairs = [
  ["kg", "dag", 100],
  ["kg", "g", 1000],
  ["dag", "g", 10],
  ["m", "dm", 10],
  ["m", "cm", 100],
  ["m", "mm", 1000],
  ["dm", "cm", 10],
  ["cm", "mm", 10]
];
const advancedUnitPairs = [["t", "kg", 1000], ["km", "m", 1000], ["dm", "mm", 100]];
const unitNumber = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 3 });

function unitPuzzles(size, hard) {
  const pairs = hard ? [...unitPairs, ...advancedUnitPairs] : unitPairs;
  const forms = hard ? ["decimalUp", "decimalDown", "mixed"] : ["toSmaller", "toLarger"];
  const rounds = shuffledRounds(pairs.flatMap(pair => forms.map(form => ({ pair, form }))), size);
  return rounds.map(({ pair: [larger, smaller, factor], form }) => {
    const whole = randomInt(1, hard ? 12 : 9);
    const part = hard ? randomInt(1, 9) * (factor / 10) : 0;
    const smallValue = whole * factor + part;
    const largeValue = smallValue / factor;
    const targetLarger = form === "toLarger" || form === "decimalUp";
    const source = form === "mixed"
      ? `${whole} ${larger} ${part} ${smaller}`
      : targetLarger ? `${unitNumber.format(smallValue)} ${smaller}`
        : `${unitNumber.format(largeValue)} ${larger}`;
    const targetUnit = targetLarger ? larger : smaller;
    const answer = targetLarger ? largeValue : smallValue;
    const prompt = "Zamień na wskazaną jednostkę.";
    const relation = `1 ${larger} = ${unitNumber.format(factor)} ${smaller}.`;
    const explanation = `${relation} Zatem ${source} = ${unitNumber.format(answer)} ${targetUnit}.`;
    const puzzle = numericPuzzle(prompt, `${source} = ? ${targetUnit}`, answer,
      [answer * 10, answer / 10, answer + (targetLarger ? 1 : factor)], explanation);
    puzzle.options = puzzle.options.map(option => {
      const label = `${unitNumber.format(option.value)} ${targetUnit}`;
      return choice(label, label, null, option.answer);
    });
    return puzzle;
  });
}
