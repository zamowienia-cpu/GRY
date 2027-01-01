const board = document.querySelector(".logo-board");
const palette = document.querySelector(".logo-palette");
const sizePicker = document.getElementById("logo-size");
const status = document.getElementById("logo-status");
const erase = document.getElementById("logo-erase");
const check = document.getElementById("logo-check");
const colors = ["#ffdc79", "#cfeac5", "#cce8fc", "#e7d5ff", "#ffdbc8", "#f7cce3"];
let size, boxWidth, peers, clues, values, active, finished, marked;

function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function countSolutions(input, symbols) {
  const grid = [...input];
  function solve() {
    let square = -1;
    let choices;
    for (let i = 0; i < grid.length; i++) {
      if (grid[i]) continue;
      const used = new Set(peers[i].map(index => grid[index]));
      const available = symbols.filter(symbol => !used.has(symbol));
      if (!available.length) return 0;
      if (!choices || available.length < choices.length) {
        square = i;
        choices = available;
        if (choices.length === 1) break;
      }
    }
    if (square === -1) return 1;
    let count = 0;
    for (const choice of choices) {
      grid[square] = choice;
      count += solve();
      if (count >= 2) break;
    }
    grid[square] = 0;
    return count;
  }
  return solve();
}

function newPuzzle() {
  size = Number(sizePicker.value);
  boxWidth = size / 2;
  const symbols = Array.from({ length: size }, (_, i) => i + 1);
  const indices = Array.from({ length: size * size }, (_, i) => i);
  const rowOf = index => Math.floor(index / size);
  const colOf = index => index % size;
  const band = index => Math.floor(rowOf(index) / 2);
  const stack = index => Math.floor(colOf(index) / boxWidth);
  peers = indices.map(index => indices.filter(other => other !== index && (
    rowOf(other) === rowOf(index) || colOf(other) === colOf(index) ||
    (band(index) === band(other) && stack(index) === stack(other))
  )));
  const rows = shuffle(symbols.slice(0, boxWidth)).flatMap(group => shuffle([2 * group - 2, 2 * group - 1]));
  const cols = shuffle([0, 1]).flatMap(group => shuffle(symbols.slice(0, boxWidth)).map(n => group * boxWidth + n - 1));
  const order = shuffle(symbols);
  clues = rows.flatMap(row => cols.map(col => order[(row * boxWidth + Math.floor(row / 2) + col) % size]));
  let remaining = clues.length;
  for (const index of shuffle(indices)) {
    if (remaining <= (size === 4 ? 8 : 16)) break;
    const value = clues[index];
    clues[index] = 0;
    if (countSolutions(clues, symbols) === 1) remaining--;
    else clues[index] = value;
  }
  values = [...clues];
  active = clues.indexOf(0);
  finished = false;
  marked = new Set();
  board.style.setProperty("--size", size);
  board.setAttribute("aria-label", `Plansza sudoku ${size} na ${size}`);
  board.replaceChildren(...indices.map(index => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "logo-cell";
    if (colOf(index) % boxWidth === 0 && colOf(index) > 0) button.classList.add("block-left");
    if (rowOf(index) % 2 === 0 && rowOf(index) > 0) button.classList.add("block-top");
    button.onclick = () => select(index);
    return button;
  }));
  palette.replaceChildren(...symbols.map(value => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "logo-choice";
    button.setAttribute("aria-label", `Wstaw logo ${value}`);
    button.append(token(value));
    button.onclick = () => enter(value);
    return button;
  }));
  status.textContent = "Wybierz puste pole, a potem logo.";
  render();
}

function token(value) {
  const badge = document.createElement("span");
  badge.className = "logo-token";
  badge.style.setProperty("--token-color", colors[value - 1]);
  badge.setAttribute("aria-hidden", "true");
  const image = document.createElement("img");
  image.src = "../logo.svg";
  image.alt = "";
  const number = document.createElement("strong");
  number.textContent = value;
  badge.append(image, number);
  return badge;
}

function render() {
  for (const [index, cell] of [...board.children].entries()) {
    const value = values[index];
    cell.classList.toggle("given", Boolean(clues[index]));
    cell.classList.toggle("active", index === active);
    cell.classList.toggle("conflict", marked.has(index));
    cell.setAttribute("aria-pressed", index === active);
    cell.tabIndex = index === active ? 0 : -1;
    const position = `Wiersz ${Math.floor(index / size) + 1}, kolumna ${index % size + 1}`;
    cell.setAttribute("aria-label", `${position}, ${value ? "logo " + value : "puste"}${clues[index] ? ", pole stałe" : ""}${marked.has(index) ? ", powtórzenie" : ""}`);
    if (value) cell.replaceChildren(token(value));
    else cell.replaceChildren();
  }
  erase.disabled = finished || Boolean(clues[active]) || !values[active];
  check.disabled = finished;
  for (const button of palette.children) button.disabled = finished || Boolean(clues[active]);
}

function select(index) {
  active = index;
  render();
  board.children[index].focus();
}

function conflicts() {
  return new Set(values.flatMap((value, index) =>
    value && peers[index].some(peer => values[peer] === value) ? [index] : []
  ));
}

function enter(value) {
  if (finished || clues[active]) return;
  values[active] = value;
  marked.clear();
  const empty = values.filter(item => !item).length;
  status.textContent = empty ? `Puste pola: ${empty}.` : "Plansza jest pełna. Sprawdź powtórzenia.";
  if (!empty && !conflicts().size) {
    finished = true;
    status.textContent = "Brawo! Sudoku rozwiązane.";
  }
  board.children[active].focus();
  render();
}

board.addEventListener("keydown", event => {
  const moves = { ArrowUp: -size, ArrowDown: size, ArrowLeft: -1, ArrowRight: 1 };
  const delta = moves[event.key];
  if (delta) {
    event.preventDefault();
    if (delta === -1 && active % size === 0 || delta === 1 && active % size === size - 1) return;
    if (board.children[active + delta]) select(active + delta);
  } else if (/^[1-6]$/.test(event.key) && Number(event.key) <= size) {
    event.preventDefault();
    enter(Number(event.key));
  } else if (["Backspace", "Delete"].includes(event.key)) {
    event.preventDefault();
    enter(0);
  }
});
erase.onclick = () => enter(0);
check.onclick = () => {
  marked = conflicts();
  status.textContent = marked.size ? "Na obramowanych polach logo się powtarza." : "Brak powtórzeń w uzupełnionych polach.";
  render();
};
sizePicker.onchange = newPuzzle;
document.getElementById("logo-new").onclick = newPuzzle;
newPuzzle();
