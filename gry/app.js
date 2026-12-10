"use strict";

const defaults = [
  { name: "Lis", emoji: "🦊", photo: "" },
  { name: "Gruszka", emoji: "🍐", photo: "" },
  { name: "Piłka", emoji: "⚽", photo: "" }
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
let timer;
let draft;
let pending = 0;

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

function start(mode, focus = true) {
  clearTimeout(timer);
  timer = undefined;
  game = mode;
  round = 0;
  order = shuffled(items);
  get("home").hidden = true;
  get("play").hidden = false;
  get("game-title").textContent = mode === "find" ? "Znajdź obrazek" : "Memory";
  if (mode === "find") showQuestion();
  else showMemory();
  if (focus) get("game-title").focus();
}

function showQuestion() {
  const target = order[round];
  get("prompt").textContent = "Który obrazek to: " + target.name + "?";
  get("feedback").textContent = "";
  advance.hidden = true;
  const choices = shuffled(items).map(item => {
    const card = button(item.emoji + " · obrazek");
    picture(card, item);
    card.onclick = () => {
      if (item !== target) {
        get("feedback").textContent = "Spróbuj jeszcze raz!";
        return;
      }
      card.classList.add("matched");
      for (const choice of choices) choice.disabled = true;
      const finished = round === order.length - 1;
      get("feedback").textContent = finished ? "Brawo! Wszystkie obrazki odnalezione." : "Brawo! To właściwy obrazek.";
      advance.textContent = finished ? "Zagraj jeszcze raz" : "Następny obrazek";
      advance.onclick = () => {
        if (finished) start("find");
        else {
          round++;
          showQuestion();
          get("prompt").focus();
        }
      };
      advance.hidden = false;
      advance.focus();
    };
    return card;
  });
  cards.replaceChildren(...choices);
}

function showMemory() {
  first = undefined;
  matches = 0;
  get("prompt").textContent = "Odkryj dwie karty i znajdź parę.";
  get("feedback").textContent = "";
  advance.hidden = true;
  const deck = shuffled([...items, ...items]).map((item, index) => {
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
      if (previous.item === item) {
        for (const match of [previous.card, card]) {
          match.disabled = true;
          match.classList.add("matched");
        }
        matches++;
        get("feedback").textContent = "Znalezione pary: " + matches + " z " + items.length + ".";
        if (matches === items.length) {
          get("feedback").textContent = "Brawo! Wszystkie pary odnalezione.";
          advance.textContent = "Zagraj jeszcze raz";
          advance.onclick = () => start("memory");
          advance.hidden = false;
          advance.focus();
        } else {
          deck.find(choice => !choice.disabled).focus();
        }
      } else {
        timer = setTimeout(() => {
          previous.hide();
          hide();
          timer = undefined;
        }, 950);
      }
    };
    return card;
  });
  cards.replaceChildren(...deck);
}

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
for (const tile of document.querySelectorAll("[data-game]")) {
  tile.onclick = () => start(tile.dataset.game);
}

get("back").onclick = () => {
  clearTimeout(timer);
  const previous = game;
  game = undefined;
  get("play").hidden = true;
  get("home").hidden = false;
  document.querySelector(`[data-game="${previous}"]`).focus();
};

get("edit").onclick = () => {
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
