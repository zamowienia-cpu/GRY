"use strict";

const puzzleGenerators = {
  math: mathPuzzles,
  sequence: sequencePuzzles,
  cipher: cipherPuzzles,
  cases: casePuzzles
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
  return shuffled(types).slice(0, size).map(type => mathPuzzle(type, hard));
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
  return shuffled(types).slice(0, size).map(type => {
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
  const words = [...new Set([...cardWords, "KOD", "MOST", "LAS", "MAPA", "SOWA", "ZAMEK"])];
  return shuffled(words).slice(0, size).map(word => {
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
      ["piłka", "Po boisku toczy się ____.", "piłka", "piłkę", "piłką", "piłki"]
    ],
    plural: ["gwiazda", "Na niebie świecą ____.", "gwiazdy", "gwiazdom", "gwiazdami", "gwiazd"]
  },
  {
    name: "Dopełniacz",
    question: "kogo? czego?",
    singular: [
      ["zeszyt", "W plecaku nie ma ____.", "zeszytu", "zeszyt", "zeszytem", "zeszytowi"],
      ["mąka", "Do ciasta nie dodajemy ____.", "mąki", "mąka", "mąkę", "mąką"]
    ],
    plural: ["jabłko", "W koszyku nie ma ____.", "jabłek", "jabłka", "jabłkami", "jabłkom"]
  },
  {
    name: "Celownik",
    question: "komu? czemu?",
    singular: [
      ["siostra", "Podaruję ____ książkę.", "siostrze", "siostry", "siostrą", "siostrę"],
      ["kot", "Naleję ____ wody do miski.", "kotu", "kota", "kotem", "kot"]
    ],
    plural: ["gość", "Rozdaliśmy ____ mapy miasta.", "gościom", "gośćmi", "gości", "goście"]
  },
  {
    name: "Biernik",
    question: "kogo? co?",
    singular: [
      ["mapa", "Rozkładam ____ na stole.", "mapę", "mapa", "mapą", "mapy"],
      ["wiewiórka", "W parku widzę ____.", "wiewiórkę", "wiewiórka", "wiewiórką", "wiewiórki"]
    ],
    plural: ["muszla", "Na brzegu zbieramy ____.", "muszle", "muszli", "muszlami", "muszlom"]
  },
  {
    name: "Narzędnik",
    question: "kim? czym? (z kim? z czym?)",
    singular: [
      ["ołówek", "Rysuję ____.", "ołówkiem", "ołówek", "ołówka", "ołówkowi"],
      ["kredka", "Narysuj kółko ____.", "kredką", "kredka", "kredkę", "kredce"]
    ],
    plural: ["warzywo", "Podajemy ryż z ____.", "warzywami", "warzyw", "warzywom", "warzywa"]
  },
  {
    name: "Miejscownik",
    question: "o kim? o czym?",
    singular: [
      ["podróż", "Rozmawiamy o ____.", "podróży", "podróż", "podróżą", "podróżom"],
      ["zamek", "Czytam o starym ____.", "zamku", "zamek", "zamkiem", "zamkowi"]
    ],
    plural: ["planeta", "Czytamy o ____ Układu Słonecznego.", "planetach", "planetami", "planetom", "planety"]
  },
  {
    name: "Wołacz",
    question: "bezpośredni zwrot do kogoś",
    singular: [
      ["Ola", "____, chodź z nami!", "Olu", "Ola", "Olę", "Olą"],
      ["przyjaciel", "Drogi ____, dziękuję za pomoc!", "przyjacielu", "przyjaciel", "przyjaciela", "przyjacielem"]
    ],
    plural: ["kolega", "Drodzy ____, zapraszam was do stołu!", "koledzy", "kolegów", "kolegami", "kolegom"]
  }
];

function casePuzzles(size, hard) {
  const cases = hard ? nounCases : shuffled(nounCases).slice(0, size);
  const pluralCases = hard ? new Set(shuffled(cases).slice(0, 3)) : new Set();
  return shuffled(cases).map(nounCase => {
    const plural = pluralCases.has(nounCase);
    const [noun, sentence, answer, ...others] = plural
      ? nounCase.plural
      : shuffled(nounCase.singular)[0];
    const hint = hard ? "" : ` · ${nounCase.name} (${nounCase.question})`;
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
