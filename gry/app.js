"use strict";

const defaults = [
  { name: "Lis", emoji: "🦊", photo: "" },
  { name: "Gruszka", emoji: "🍐", photo: "" },
  { name: "Piłka", emoji: "⚽", photo: "" },
  { name: "Kot", emoji: "🐱", photo: "" },
  { name: "Auto", emoji: "🚗", photo: "" },
  { name: "Motyl", emoji: "🦋", photo: "" }
];
const key = "fajna-fabryka-gry-obrazki-v1";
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
  find: "Znajdź obrazek",
  memory: "Memory",
  count: "Policz obrazki",
  letter: "Pierwsza litera",
  odd: "Co tu nie pasuje?",
  math: "Matematyczna misja",
  sequence: "Detektyw wzorów",
  cipher: "Łamacze szyfrów",
  cases: "Mistrz przypadków",
  maze: "Labirynt",
  reflex: "Złap gwiazdę",
  addition: "Dodawanie i odejmowanie",
  times: "Tabliczka mnożenia",
  equations: "Równania z x",
  powers: "Potęgi i pierwiastki",
  order: "Kolejność działań",
  units: "Mistrz jednostek"
};
const settings = {};
let moves;
let score;
let startedAt;
let completedRun;
let onlineRun;
let startQueue = Promise.resolve();
let rankRequest = 0;
const rankingKey = "fajna-fabryka-gry-ranking-v1";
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

function say(text) {
  stopAudio();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "pl-PL";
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
  get("difficulty").value = level;
  const hard = level === "hard";
  const size = levelSize(level);
  if (mode === "memory") {
    const pairs = hard ? 6 : 3;
    order = Array.from({ length: Math.ceil(size / pairs) }, (_, index) =>
      shuffled(items).slice(0, Math.min(pairs, size - index * pairs)));
    matches = 0;
  } else {
    const createPuzzle = puzzleGenerators[mode];
    order = createPuzzle ? createPuzzle(size, hard) : shuffledRounds(items, size);
  }
  get("puzzle-clue").hidden = true;
  get("home").hidden = true;
  get("play").hidden = false;
  get("game-title").textContent = titles[mode];
  get("find-mode").hidden = mode !== "find";
  get("listen").hidden = mode === "memory" || !("speechSynthesis" in window);
  get("example").hidden = true;
  get("arcade").replaceChildren();
  get("arcade").hidden = !Object.hasOwn(arcadeGames, mode);
  cards.hidden = !get("arcade").hidden;
  if (!get("arcade").hidden) get("listen").hidden = true;
  cards.className = mode === "memory" && level === "hard" ? "wide" : "";
  if (Object.hasOwn(arcadeGames, mode)) arcadeGames[mode](hard);
  else if (mode === "memory") showMemory();
  else showQuestion();
  startedAt = performance.now();
  const configuration = { game: mode, level, direction: get("direction").value };
  onlineRun = startQueue.then(() => rankingApi({ ...configuration, action: "start" })).catch(() => null);
  startQueue = onlineRun;
  if (focus) get("game-title").focus();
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
  if (game === "find") {
    const byWord = get("direction").value === "word";
    const choices = byWord
      ? [target, ...distractors.filter(item => !samePicture(item, target)
          && item.name.toLocaleLowerCase("pl") !== target.name.toLocaleLowerCase("pl"))]
      : [target, ...distractors];
    const unique = byWord
      ? [...new Map(choices.map(item => [item.name.toLocaleLowerCase("pl"), item])).values()]
      : choices;
    return {
      prompt: byWord ? "Jak nazywa się ten obrazek?" : "Który obrazek to: " + target.name + "?",
      example: byWord ? [target] : [],
      options: shuffled(unique.slice(0, size)).map(item => byWord
        ? choice(item.name, item.name, null, item === target)
        : choice("", item.photo ? "Zdjęcie " + (items.indexOf(item) + 1) : item.emoji, item, samePicture(item, target)
          || item.name.toLocaleLowerCase("pl") === target.name.toLocaleLowerCase("pl")))
    };
  }
  if (game === "count") {
    const numbers = Array.from({ length: hard ? 9 : 5 }, (_, index) => index + 1);
    const count = shuffled(numbers)[0];
    const options = [count, ...shuffled(numbers.filter(number => number !== count)).slice(0, size - 1)];
    return {
      prompt: "Ile obrazków widzisz?",
      example: Array(count).fill(target),
      options: shuffled(options).map(number => choice(number, String(number), null, number === count))
    };
  }
  if (game === "letter") {
    const letter = [...target.name.normalize("NFC")][0].toLocaleUpperCase("pl");
    const alphabet = [..."AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ"];
    const options = [letter, ...shuffled(alphabet.filter(value => value !== letter)).slice(0, size - 1)];
    return {
      prompt: "Pierwsza litera nazwy: " + target.name,
      example: [target],
      options: shuffled(options).map(value => choice(value, value, null, value === letter))
    };
  }
  const odd = distractors.find(item => !samePicture(item, target))
    || defaults.find(item => !samePicture(item, target));
  const options = [choice("", odd.name, odd, true), ...Array.from({ length: size - 1 }, () => choice("", target.name, target, false))];
  return { prompt: "Który obrazek jest inny?", example: [], options: shuffled(options) };
}

function showQuestion() {
  const { prompt, example, options, clue, explanation } = puzzleGenerators[game]
    ? order[round]
    : question(order[round], get("difficulty").value === "hard");
  get("prompt").textContent = prompt;
  get("puzzle-clue").textContent = clue || "";
  get("puzzle-clue").hidden = !clue;
  get("progress").textContent = "Runda " + (round + 1) + " z " + order.length;
  get("feedback").textContent = "";
  advance.hidden = true;
  get("example").hidden = !example.length;
  get("example").replaceChildren(...example.map(item => {
    const span = document.createElement("span");
    picture(span, item);
    span.setAttribute("role", "img");
    span.setAttribute("aria-label", game === "count" ? "Obrazek" : item.photo ? "Zdjęcie karty" : item.emoji);
    return span;
  }));
  get("listen").onclick = () => say(clue ? prompt + ". " + clue : prompt);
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
  cards.replaceChildren(...choices);
}

function levelSize(level) {
  return level === "hard" ? 30 : 20;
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
  const url = new URL("ranking.php", location.href);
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
  completedRun = {
    game,
    level: get("difficulty").value,
    direction: get("direction").value,
    time: Math.max(0, Math.round(performance.now() - startedAt))
  };
  const run = completedRun;
  run.online = onlineRun.then(async started => {
    if (!started?.token) return null;
    const finish = await rankingApi({ action: "finish", token: started.token });
    if (completedRun === run) get("result-time").textContent = "Twój czas: " + formatTime(finish.time);
    return started.token;
  }).catch(() => null);
  get("result-time").textContent = "Twój czas: " + formatTime(run.time);
  get("score-form").reset();
  nickname.setCustomValidity("");
  get("score-form").hidden = false;
  get("save-online").disabled = false;
  get("save-local").disabled = false;
  get("score-status").textContent = "";
  get("result").hidden = false;
}

function category({ game, level, direction }) {
  const parts = [game, level, levelSize(level)];
  if (game === "find") parts.push(direction);
  return parts.join(":");
}

function readRankings() {
  const saved = JSON.parse(localStorage.getItem(rankingKey));
  return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
}

function entriesFor(rankings, id) {
  const entries = rankings[id];
  return Array.isArray(entries)
    ? entries.filter(entry => typeof entry?.name === "string" && entry.name.trim()
      && Number.isSafeInteger(entry.time) && entry.time >= 0)
    : [];
}

async function showRankings() {
  const selected = {
    game: get("rank-game").value,
    level: get("rank-level").value,
    direction: get("rank-direction").value
  };
  get("rank-mode").hidden = selected.game !== "find";
  const list = get("rank-list");
  const empty = get("rank-empty");
  const scope = get("rank-scope").value;
  const request = ++rankRequest;
  list.replaceChildren();
  empty.hidden = false;
  empty.textContent = "Wczytywanie rankingu…";
  try {
    const entries = scope === "online"
      ? (await rankingApi(null, selected)).entries
      : entriesFor(readRankings(), category(selected)).sort((a, b) => a.time - b.time);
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
    if (request === rankRequest) empty.textContent = scope === "online"
      ? "Ranking wspólny jest chwilowo niedostępny."
      : "Nie udało się odczytać rankingu na tym urządzeniu.";
  }
}

function openRankings() {
  get("rank-game").value = game || "find";
  get("rank-level").value = game ? get("difficulty").value : "easy";
  get("rank-direction").value = get("direction").value;
  showRankings();
  rankingDialog.showModal();
}

for (const [mode, title] of Object.entries(titles)) {
  get("rank-game").add(new Option(title, mode));
}
for (const filter of ["rank-scope", "rank-game", "rank-level", "rank-direction"]) {
  get(filter).onchange = showRankings;
}
get("open-rankings").onclick = openRankings;
get("result-rankings").onclick = openRankings;
nickname.oninput = () => nickname.setCustomValidity(nickname.value.trim() ? "" : "Wpisz pseudonim.");

function saveLocalScore(run, name) {
  const id = category(run);
  const rankings = readRankings();
  const entries = entriesFor(rankings, id);
  const previous = entries.find(entry => entry.name.toLocaleLowerCase("pl") === name.toLocaleLowerCase("pl"));
  if (previous && previous.time <= run.time) return "Twój najlepszy czas: " + formatTime(previous.time) + ".";
  const result = { name, time: run.time };
  const next = [...entries.filter(entry => entry !== previous), result]
    .sort((a, b) => a.time - b.time).slice(0, 10);
  rankings[id] = next;
  localStorage.setItem(rankingKey, JSON.stringify(rankings));
  return next.includes(result) ? "Zapisano na tym urządzeniu." : "Tym razem poza pierwszą dziesiątką.";
}

get("score-form").onsubmit = async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const run = completedRun;
  const name = nickname.value.trim().normalize("NFC");
  if (!run || form.hidden || !name || run.saving) return;
  const local = event.submitter?.id === "save-local";
  const status = get("score-status");
  run.saving = true;
  get("save-online").disabled = get("save-local").disabled = true;
  status.textContent = "Zapisywanie wyniku…";
  try {
    let message;
    if (local) {
      message = saveLocalScore(run, name);
    } else {
      const token = await run.online;
      if (!token) throw new Error("Ranking wspólny jest niedostępny dla tej rozgrywki. Możesz zapisać wynik na tym urządzeniu.");
      const result = await rankingApi({ action: "save", token, name });
      message = result.saved ? "Wynik zapisany w rankingu wspólnym."
        : "Twój najlepszy czas w rankingu wspólnym: " + formatTime(result.best) + ".";
    }
    if (completedRun !== run) return;
    status.textContent = message;
    get("rank-scope").value = local ? "local" : "online";
    form.hidden = true;
    get("result-rankings").focus();
  } catch (error) {
    if (completedRun === run) status.textContent = local || error instanceof TypeError || error instanceof SyntaxError
      ? "Nie udało się zapisać wyniku. Spróbuj ponownie." : error.message;
  } finally {
    run.saving = false;
    if (completedRun === run) get("save-online").disabled = get("save-local").disabled = false;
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
let gameLauncher;
for (const tile of document.querySelectorAll("[data-game]")) {
  tile.onclick = () => {
    gameLauncher = tile;
    start(tile.dataset.game);
  };
}

get("difficulty").onchange = event => {
  settings[game] = event.target.value;
  start(game, false);
};
get("direction").onchange = () => start("find", false);

get("back").onclick = () => {
  stopAudio();
  clearTimeout(timer);
  const previous = game;
  game = undefined;
  get("play").hidden = true;
  get("home").hidden = false;
  (gameLauncher?.isConnected ? gameLauncher : document.querySelector(`[data-game="${previous}"]`))?.focus();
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

const initialGame = new URLSearchParams(location.search).get("gra");
if (Object.hasOwn(titles, initialGame)) start(initialGame);
