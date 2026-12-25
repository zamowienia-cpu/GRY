"use strict";

const defaults = [
  { name: "Lis", emoji: "🦊", photo: "" },
  { name: "Gruszka", emoji: "🍐", photo: "" },
  { name: "Piłka", emoji: "⚽", photo: "" },
  { name: "Kot", emoji: "🐱", photo: "" },
  { name: "Auto", emoji: "🚗", photo: "" },
  { name: "Motyl", emoji: "🦋", photo: "" }
];
const extraMemoryCards = [
  { name: "Jeż", emoji: "🦔" },
  { name: "Żółw", emoji: "🐢" },
  { name: "Sowa", emoji: "🦉" },
  { name: "Słońce", emoji: "☀️" },
  { name: "Żaglówka", emoji: "⛵" },
  { name: "Gitara", emoji: "🎸" }
];
const basicLevels = { easy: "Łatwy", hard: "Trudniejszy" };
const advancedLevels = { veryHard: "Bardzo trudny", extreme: "Ekstremalny" };

const key = "fajna-fabryka-gry-obrazki-v1";
const appRoot = new URL("./", document.currentScript.src);
const get = id => document.getElementById(id);
const cards = get("cards");
const advance = get("advance");
const editor = get("editor");
let items = loadItems();
let game;
let order;
let round;
let first;
let matches;
let boardMatches;
let timer;
let draft;
let pending = 0;
const titles = {
  memory: "Memory",
  odd: "Co tu nie pasuje?",
  math: "Matematyczna misja",
  sequence: "Detektyw wzorów",
  cipher: "Łamacze szyfrów",
  cases: "Mistrz przypadków",
  maze: "Labirynt",
  reflex: "Złap gwiazdę",
  snowball: "Śnieżki Mikołaja",
  sleigh: "Rajd sań Mikołaja",
  addition: "Dodawanie i odejmowanie",
  times: "Tabliczka mnożenia",
  equations: "Równania z x",
  powers: "Potęgi i pierwiastki",
  order: "Kolejność działań",
  units: "Mistrz jednostek",
  reading: "Czytanie i alfabet",
  writing: "Pisanie w liniaturze",
  language: "Świadomość językowa",
  listening: "Słuchanie i mówienie",
  numbers: "Liczby i działania",
  shapes: "Geometria i przestrzeń",
  measures: "Pomiary i obliczenia praktyczne",
  nature: "Środowisko i pory roku",
  safety: "Bezpieczeństwo",
  community: "Relacje i tożsamość",
  texts2: "Czytanie i słuchanie",
  writing2: "Pisanie i kaligrafia",
  composition2: "Formy wypowiedzi",
  spelling2: "Ortografia i gramatyka",
  multiply2: "Mnożenie i dzielenie",
  wordproblems2: "Zadania tekstowe",
  practical2: "Obliczenia praktyczne",
  geometry2: "Geometria",
  nature2: "Świat przyrody",
  health2: "Ekologia i zdrowie",
  citizenship2: "Społeczeństwo i bezpieczeństwo",
  reading3: "Czytanie i praca z tekstem",
  writing3: "Pisanie i redagowanie",
  grammar3: "Gramatyka i ortografia",
  numbers3: "Liczby i działania do 1000",
  problems3: "Wieloetapowe zadania tekstowe",
  practical3: "Geometria i praktyczne obliczenia",
  nature3: "Przyroda i ekologia",
  health3: "Człowiek i zdrowie",
  poland3: "Geografia i historia Polski",
  texts4: "Detektyw tekstu",
  language4: "Polski w praktyce",
  naturals4: "Liczby, reszty i znaki rzymskie",
  fractions4: "Pracownia ułamków",
  history4: "Oś czasu i źródła",
  nature4: "Badacz przyrody i mapy",
  english4: "English na co dzień",
  coding4: "Zaprogramuj robota",
  music4: "Rytm i dźwięk",
  art4: "Pracownia plastyczna",
  tech4: "Projektant w pracowni",
  myths5: "Mity i legendy",
  writing5: "Pisz jak autor",
  decimals5: "Ułamki zwykłe i dziesiętne",
  geometry5: "Kąty, pola i bryły",
  history5: "Od starożytności do średniowiecza",
  biology5: "Komórki, rośliny i grzyby",
  poland5: "Krajobrazy Polski",
  world5: "Krajobrazy świata",
  english5: "English w podróży",
  informatics5: "Kod i arkusz",
  health5: "Zdrowie na co dzień",
  texts6: "Czytam i interpretuję",
  writing6: "Piszę z planem",
  integers6: "Liczby całkowite",
  scale6: "Skala, pola i procenty",
  history6: "Od renesansu do rozbiorów",
  animals6: "Świat zwierząt",
  earth6: "Ziemia w ruchu i współrzędne",
  europe6: "Europa i sąsiedzi Polski",
  english6: "English w codziennych sytuacjach",
  informatics6: "Dane i algorytmy",
  health6: "Zdrowe nawyki i relacje",
  literature7: "Lektury i język",
  algebra7: "Algebra, potęgi i procenty",
  history7: "Od kongresu wiedeńskiego do niepodległości",
  poland7: "Polska na mapie",
  body7: "Człowiek od środka",
  physics7: "Ruch, siły i gęstość",
  chemistry7: "Atomy i roztwory",
  english7: "English w rozmowie",
  algorithms7: "Algorytmy i arkusze",
  health7: "Zdrowie, decyzje i granice",
  literature8: "Lektury i argumentacja",
  geometry8: "Pitagoras, bryły i szanse",
  history8: "Polska i świat w XX wieku",
  world8: "Kontynenty i ich kontrasty",
  genetics8: "Geny i ekosystemy",
  physics8: "Prąd, fale i światło",
  chemistry8: "Chemia związków węgla",
  citizens8: "Obywatel w Polsce i Europie",
  safety8: "Pierwsza pomoc i alarm",
  english8: "English w tekstach i dialogach",
  data8: "Od danych do wyniku",
  health8: "Zdrowie, odpoczynek i wsparcie"
};
const settings = {};
let moves;
let score;
let startedAt;
let completedRun;
let onlineRun;
let startQueue = Promise.resolve();
let rankRequest = 0;
const rankingDialog = get("rankings");
const nickname = get("nickname");

function loadItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return defaults.map((item, index) => {
      const entry = saved?.[index];
      return {
        ...item,
        name: typeof entry?.name === "string" ? entry.name.trim().slice(0, 40) || item.name : item.name,
        photo: typeof entry?.photo === "string" && entry.photo.startsWith("data:image/jpeg;base64,") ? entry.photo : ""
      };
    });
  } catch {
    return defaults;
  }
}

function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const random = Math.floor(Math.random() * (index + 1));
    [result[index], result[random]] = [result[random], result[index]];
  }
  return result;
}

function shuffledRounds(values, count) {
  const rounds = [];
  while (rounds.length < count) {
    const batch = shuffled(values);
    if (batch.length > 1 && batch[0] === rounds.at(-1)) {
      [batch[0], batch[1]] = [batch[1], batch[0]];
    }
    rounds.push(...batch.slice(0, count - rounds.length));
  }
  return rounds;
}

function picture(container, item) {
  if (item.photo) {
    const image = new Image();
    image.src = item.photo;
    image.alt = "";
    container.replaceChildren(image);
  } else {
    container.textContent = item.emoji;
  }
}

function button(label) {
  const element = document.createElement("button");
  element.type = "button";
  element.className = "card";
  element.setAttribute("aria-label", label);
  return element;
}

function stopAudio() {
  window.speechSynthesis?.cancel();
}

function say(text, language = "pl-PL") {
  stopAudio();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = language;
  speech.rate = .85;
  window.speechSynthesis.speak(speech);
}

function start(mode, focus = true) {
  clearTimeout(timer);
  timer = undefined;
  stopAudio();
  game = mode;
  round = 0;
  moves = 0;
  score = 0;
  completedRun = undefined;
  get("result").hidden = true;
  const level = settings[mode] || "easy";
  selectLevels(get("difficulty"), mode, level);
  const hard = level === "hard";
  const size = levelSize(level);
  if (mode === "memory") {
    const pairs = { easy: 3, hard: 6, veryHard: 8, extreme: 12 }[level];
    order = Array.from({ length: Math.ceil(size / pairs) }, (_, index) => {
      const remaining = Math.min(pairs, size - index * pairs);
      return remaining <= items.length ? shuffled(items).slice(0, remaining)
        : [...items, ...shuffled(extraMemoryCards).slice(0, remaining - items.length)];
    });
    matches = 0;
  } else {
    const createPuzzle = puzzleGenerators[mode];
    order = createPuzzle ? createPuzzle(size, hard) : shuffledRounds(items, size);
  }
  get("puzzle-clue").hidden = true;
  const home = get("home");
  if (home) home.hidden = true;
  get("play").hidden = false;
  get("game-title").textContent = titles[mode];
  get("listen").hidden = mode === "memory" || !("speechSynthesis" in window);
  get("example").hidden = true;
  get("puzzle-text").hidden = true;
  get("typed-answer").hidden = true;
  get("school-clock").hidden = true;
  get("school-map").hidden = true;
  get("robot-board").hidden = true;
  get("school-segment").hidden = true;
  get("ruler").hidden = true;
  get("arcade").classList.remove("writing-panel");
  get("arcade").replaceChildren();
  get("arcade").hidden = !Object.hasOwn(arcadeGames, mode);
  cards.hidden = !get("arcade").hidden;
  if (!get("arcade").hidden) get("listen").hidden = true;
  cards.className = "";
  if (mode === "memory" && level !== "easy") cards.classList.add("wide");
  if (mode === "memory" && Object.hasOwn(advancedLevels, level)) cards.classList.add("memory-dense");
  if (mode === "memory" && level === "extreme") cards.classList.add("memory-extreme");
  if (Object.hasOwn(arcadeGames, mode)) arcadeGames[mode](hard);
  else if (mode === "memory") showMemory();
  else showQuestion();
  if (mode !== "sleigh") beginTimedRun(mode, level);
  if (focus) get("game-title").focus();
}

function beginTimedRun(mode, level) {
  startedAt = performance.now();
  const configuration = { game: mode, level };
  onlineRun = startQueue.then(() => rankingApi({ ...configuration, action: "start" })).catch(() => null);
  startQueue = onlineRun;
}

function choice(value, label, item, answer) {
  return { value, label, item, answer };
}

function samePicture(firstItem, secondItem) {
  return firstItem.photo
    ? firstItem.photo === secondItem.photo
    : !secondItem.photo && firstItem.emoji === secondItem.emoji;
}

function question(target, hard) {
  const size = hard ? 4 : 3;
  const distractors = shuffled(items.filter(item => item !== target));
  const odd = distractors.find(item => !samePicture(item, target))
    || defaults.find(item => !samePicture(item, target));
  const options = [choice("", odd.name, odd, true), ...Array.from({ length: size - 1 }, () => choice("", target.name, target, false))];
  return { prompt: "Który obrazek jest inny?", example: [], options: shuffled(options) };
}

function showQuestion() {
  const { prompt, example, options, clue, explanation, written, speech, openText, ruler, typed, calculations, answerLabel, clock, segment, map, robot, speechLanguage } = puzzleGenerators[game]
    ? order[round]
    : question(order[round], get("difficulty").value === "hard");
  get("prompt").textContent = prompt;
  get("puzzle-clue").textContent = clue || "";
  get("puzzle-clue").hidden = !clue;
  get("puzzle-clue").classList.toggle("written-letter", Boolean(written));
  const transcript = get("puzzle-text");
  transcript.hidden = !speech;
  transcript.open = !!speech && (openText || !("speechSynthesis" in window));
  get("transcript").textContent = speech || "";
  showRuler(ruler);
  showClock(clock);
  showPolandMap(map);
  showRobotBoard(robot);
  get("progress").textContent = "Runda " + (round + 1) + " z " + order.length;
  get("feedback").textContent = "";
  advance.hidden = true;
  get("example").hidden = !example.length;
  get("example").replaceChildren(...example.map(item => {
    const span = document.createElement("span");
    picture(span, item);
    span.setAttribute("role", "img");
    span.setAttribute("aria-label", item.photo ? "Zdjęcie karty" : item.emoji);
    return span;
  }));
  get("listen").textContent = speech ? "🔊 Odsłuchaj tekst" : "🔊 Posłuchaj";
  get("listen").onclick = () => say(speech || (clue ? prompt + " " + clue : prompt), speech ? speechLanguage : undefined);
  const typedForm = get("typed-answer");
  const typedValue = get("typed-value");
  typedForm.hidden = !typed;
  typedForm.reset();
  const calculation = get("typed-calculation");
  calculation.required = Boolean(calculations);
  calculation.disabled = !calculations;
  get("calculation-label").hidden = !calculations;
  typedValue.setAttribute("aria-label", answerLabel || "Wpisz liczbę");
  typedValue.maxLength = game === "problems3" ? 4 : 2;
  typedValue.pattern = game === "problems3" ? "[0-9]{1,4}" : "[0-9]{1,2}";
  cards.hidden = Boolean(typed || segment);
  let retried = false;
  const choices = options.map(option => {
    const card = button(option.label);
    if (option.item) picture(card, option.item);
    else {
      card.classList.add("text-card");
      card.textContent = option.value;
    }
    card.onclick = () => {
      if (!option.answer) {
        retried = true;
        card.classList.add("tried");
        get("feedback").textContent = "Spróbuj jeszcze raz!";
        return;
      }
      if (!retried) score++;
      typedForm.hidden = true;
      card.classList.add("matched");
      for (const candidate of choices) candidate.disabled = true;
      const finished = round === order.length - 1;
      get("feedback").textContent = finished
        ? "Brawo! Skuteczność za pierwszym razem: " + score + " z " + order.length + "."
        : "Brawo! Dobra odpowiedź.";
      if (explanation) get("feedback").textContent += " " + explanation;
      if (finished) completeRun();
      advance.textContent = finished ? "Zagraj jeszcze raz" : "Następna runda";
      advance.onclick = () => {
        if (finished) start(game);
        else {
          round++;
          stopAudio();
          showQuestion();
          get("prompt").focus();
        }
      };
      advance.hidden = false;
      if (finished) nickname.focus();
      else advance.focus();
    };
    return card;
  });
  cards.classList.toggle("wide", choices.length === 4);
  cards.classList.toggle("school-cards", schoolQuizModes.includes(game));
  cards.replaceChildren(...choices);
  showSegment(segment, () => {
    choices[options.findIndex(option => option.answer)].click();
  }, () => {
    retried = true;
    get("feedback").textContent = "To inne końce odcinka. Spróbuj jeszcze raz.";
  });
  if (typed) {
    typedForm.onsubmit = event => {
      event.preventDefault();
      const entered = Number(typedValue.value);
      if (calculations) {
        const normalize = value => value.replace(/(?:\r?\n|;)+/g, ";").replace(/\s/g, "").replace(/−/g, "-").replace(/[×·x]/gi, "*");
        const expression = normalize(calculation.value).replace(new RegExp(`=${entered}$`), "");
        if (!calculations.some(value => normalize(value) === expression)) {
          retried = true;
          get("feedback").textContent = "Sprawdź działania i wpisz je w kolejności z zadania.";
          return;
        }
      }
      const answerIndex = options.findIndex(option => option.value === entered);
      if (answerIndex < 0) {
        retried = true;
        get("feedback").textContent = "Spróbuj jeszcze raz!";
        return;
      }
      choices[answerIndex].click();
    };
  }
}

function selectLevels(select, mode, selected) {
  const available = mode === "memory" || mode === "maze" ? { ...basicLevels, ...advancedLevels } : basicLevels;
  select.replaceChildren(...Object.entries(available).map(([level, label]) => new Option(label, level)));
  select.value = Object.hasOwn(available, selected) ? selected : "easy";
}

function levelSize(level) {
  return { easy: 20, hard: 30, veryHard: 40, extreme: 60 }[level];
}

function updateMemoryProgress() {
  get("progress").textContent = "Plansza " + (round + 1) + " z " + order.length
    + " · Pary: " + matches + " z " + levelSize(get("difficulty").value)
    + " · Próby: " + moves;
}

function showMemory() {
  first = undefined;
  boardMatches = 0;
  const board = order[round];
  updateMemoryProgress();
  get("prompt").textContent = "Odkryj dwie karty i znajdź parę.";
  get("feedback").textContent = "";
  advance.hidden = true;
  const deck = shuffled([...board, ...board]).map((item, index) => {
    const card = button("");
    const hide = () => {
      card.classList.add("cover");
      card.setAttribute("aria-label", "Odkryj kartę " + (index + 1));
      card.textContent = "✦";
    };
    hide();
    card.onclick = () => {
      if (timer !== undefined || first?.card === card) return;
      card.classList.remove("cover");
      card.setAttribute("aria-label", item.name);
      picture(card, item);
      if (!first) {
        first = { item, card, hide };
        return;
      }
      const previous = first;
      first = undefined;
      moves++;
      if (samePicture(previous.item, item)) {
        for (const match of [previous.card, card]) {
          match.disabled = true;
          match.classList.add("matched");
        }
        matches++;
        boardMatches++;
        if (boardMatches === board.length) {
          const finished = round === order.length - 1;
          get("feedback").textContent = finished ? "Brawo! Wszystkie pary odnalezione." : "Brawo! Plansza ukończona.";
          advance.textContent = finished ? "Zagraj jeszcze raz" : "Następna plansza";
          advance.onclick = () => {
            if (finished) start("memory");
            else {
              round++;
              showMemory();
              get("prompt").focus();
            }
          };
          advance.hidden = false;
          if (finished) {
            completeRun();
            nickname.focus();
          } else {
            advance.focus();
          }
        } else {
          get("feedback").textContent = "Para odnaleziona!";
          deck.find(choice => !choice.disabled).focus();
        }
      } else {
        get("feedback").textContent = "Te karty są różne. Spróbuj dalej!";
        timer = setTimeout(() => {
          previous.hide();
          hide();
          timer = undefined;
        }, 950);
      }
      updateMemoryProgress();
    };
    return card;
  });
  cards.replaceChildren(...deck);
}

function formatTime(milliseconds) {
  const tenths = Math.floor(milliseconds / 100);
  const minutes = Math.floor(tenths / 600);
  const seconds = String(Math.floor(tenths / 10) % 60).padStart(2, "0");
  return minutes + ":" + seconds + "," + (tenths % 10);
}

async function rankingApi(payload, query) {
  const url = new URL("ranking.php", appRoot);
  if (query) url.search = new URLSearchParams(query);
  const response = await fetch(url, {
    ...(payload ? {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    } : {}),
    signal: AbortSignal.timeout(8000)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

function completeRun() {
  const elapsed = Math.max(0, Math.round(performance.now() - startedAt));
  const run = {};
  completedRun = run;
  run.online = onlineRun.then(async started => {
    if (!started?.token) return null;
    const finish = await rankingApi({ action: "finish", token: started.token });
    if (completedRun === run) get("result-time").textContent = "Twój czas: " + formatTime(finish.time);
    return started.token;
  }).catch(() => null);
  get("result-time").textContent = "Twój czas: " + formatTime(elapsed);
  get("score-form").reset();
  nickname.setCustomValidity("");
  get("score-form").hidden = false;
  get("save-online").disabled = false;
  get("score-status").textContent = "";
  get("result").hidden = false;
}

async function showRankings() {
  const selected = {
    game: get("rank-game").value,
    level: get("rank-level").value,
  };
  const list = get("rank-list");
  const empty = get("rank-empty");
  const request = ++rankRequest;
  list.replaceChildren();
  empty.hidden = false;
  empty.textContent = "Wczytywanie rankingu…";
  try {
    const { entries } = await rankingApi(null, selected);
    if (request !== rankRequest) return;
    for (const entry of entries.slice(0, 10)) {
      const row = document.createElement("li");
      const name = document.createElement("span");
      const time = document.createElement("strong");
      name.textContent = entry.name;
      time.textContent = formatTime(entry.time);
      row.append(name, time);
      list.append(row);
    }
    empty.hidden = entries.length > 0;
    empty.textContent = "Na tym poziomie nie ma jeszcze wyników.";
  } catch {
    if (request === rankRequest) empty.textContent = "Ranking wspólny jest chwilowo niedostępny.";
  }
}

function openRankings() {
  get("rank-game").value = game || "memory";
  selectLevels(get("rank-level"), get("rank-game").value, game ? get("difficulty").value : "easy");
  showRankings();
  rankingDialog.showModal();
}

for (const [mode, title] of Object.entries(titles)) {
  get("rank-game").add(new Option(title, mode));
}
get("rank-game").onchange = event => {
  const levels = get("rank-level");
  selectLevels(levels, event.target.value, levels.value);
  showRankings();
};
get("rank-level").onchange = showRankings;
get("open-rankings").onclick = openRankings;
get("result-rankings").onclick = openRankings;
nickname.oninput = () => nickname.setCustomValidity(nickname.value.trim() ? "" : "Wpisz pseudonim.");

get("score-form").onsubmit = async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const run = completedRun;
  const name = nickname.value.trim().normalize("NFC");
  if (!run || form.hidden || !name || run.saving) return;
  const status = get("score-status");
  run.saving = true;
  get("save-online").disabled = true;
  status.textContent = "Zapisywanie wyniku…";
  try {
    const token = await run.online;
    if (!token) throw new Error("Ranking wspólny jest niedostępny dla tej rozgrywki.");
    const result = await rankingApi({ action: "save", token, name });
    if (completedRun !== run) return;
    status.textContent = result.saved ? "Wynik zapisany w rankingu wspólnym."
      : "Twój najlepszy czas w rankingu wspólnym: " + formatTime(result.best) + ".";
    form.hidden = true;
    get("result-rankings").focus();
  } catch (error) {
    if (completedRun === run) status.textContent = error instanceof TypeError || error instanceof SyntaxError
      ? "Nie udało się zapisać wyniku. Spróbuj ponownie." : error.message;
  } finally {
    run.saving = false;
    if (completedRun === run) get("save-online").disabled = false;
  }
};

async function makePhoto(file) {
  if (!["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"].includes(file.type) || file.size > 20 * 1024 * 1024) {
    throw new Error("Wybierz zdjęcie JPG, PNG, WebP, GIF lub AVIF do 20 MB.");
  }
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 420 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    context.fillStyle = "#fffefa";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", .82);
  } catch {
    throw new Error("Nie udało się otworzyć tego zdjęcia.");
  } finally {
    bitmap?.close();
  }
}

function editField(item, index) {
  const field = document.createElement("div");
  field.className = "field";
  field.innerHTML = `
    <div class="thumb" aria-hidden="true"></div>
    <div>
      <label>Nazwa karty ${index + 1}<input type="text" maxlength="40" required></label>
      <label>Zdjęcie karty ${index + 1}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif"></label>
      <button type="button" class="outline" hidden>Usuń zdjęcie</button>
    </div>`;
  const name = field.querySelector("[type=text]");
  const upload = field.querySelector("[type=file]");
  const remove = field.querySelector("button");
  const thumb = field.querySelector(".thumb");
  name.value = item.name;
  name.oninput = () => {
    item.name = name.value;
    name.setCustomValidity(name.value.trim() ? "" : "Wpisz nazwę karty.");
  };
  function render() {
    picture(thumb, item);
    remove.hidden = !item.photo;
  }
  upload.onchange = async () => {
    const file = upload.files[0];
    if (!file) return;
    const activeDraft = draft;
    pending++;
    upload.disabled = remove.disabled = get("save").disabled = true;
    const status = get("edit-status");
    status.textContent = "";
    try {
      item.photo = await makePhoto(file);
      render();
    } catch (error) {
      if (draft === activeDraft) status.textContent = error.message;
    } finally {
      upload.value = "";
      upload.disabled = remove.disabled = false;
      if (draft === activeDraft) {
        pending--;
        get("save").disabled = pending > 0;
      }
    }
  };
  remove.onclick = () => {
    item.photo = "";
    render();
  };
  render();
  return field;
}

get("prompt").tabIndex = -1;
get("difficulty").onchange = event => {
  settings[game] = event.target.value;
  start(game, false);
};

get("edit").onclick = () => {
  stopAudio();
  draft = items.map(item => ({ ...item }));
  pending = 0;
  get("save").disabled = false;
  get("edit-status").textContent = "";
  get("fields").replaceChildren(...draft.map(editField));
  editor.showModal();
};
get("cancel").onclick = () => editor.close();
get("edit-form").onsubmit = event => {
  event.preventDefault();
  if (pending) return;
  const next = draft.map(item => ({ ...item, name: item.name.trim() }));
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    get("edit-status").textContent = "Nie udało się zapisać ustawień w tej przeglądarce.";
    return;
  }
  items = next;
  editor.close();
  if (game) start(game, false);
};

const pageGame = document.body.dataset.playGame;
if (Object.hasOwn(titles, pageGame)) {
  start(pageGame, false);
} else {
  const requestedGame = new URLSearchParams(location.search).get("gra");
  const replacedGames = { find: "reading", letter: "reading", count: "numbers" };
  const initialGame = Object.hasOwn(replacedGames, requestedGame) ? replacedGames[requestedGame] : requestedGame;
  if (Object.hasOwn(titles, initialGame)) {
    const link = document.querySelector(`a[data-game="${initialGame}"]`);
    if (link) location.replace(link.href);
  }
}

const classNav = document.querySelector(".class-nav");
if (classNav) {
  function openClass(hash) {
    const section = get(hash.slice(1));
    if (section?.matches("details.school-class")) section.open = true;
  }

  openClass(location.hash);
  window.addEventListener("hashchange", () => openClass(location.hash));
  classNav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) openClass(link.hash);
  });
}

async function showVisitCount() {
  try {
    const { visits } = await rankingApi({ action: "visit" });
    if (!Number.isSafeInteger(visits) || visits < 0) return;
    const counter = get("visit-count");
    counter.textContent = "Odwiedziny: " + new Intl.NumberFormat("pl-PL").format(visits);
    counter.hidden = false;
  } catch {
    // The visit count is optional when the server is unavailable.
  }
}

showVisitCount();
