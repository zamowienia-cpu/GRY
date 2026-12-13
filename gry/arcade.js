"use strict";

const arcadeGames = { maze: playMaze, reflex: playReflex, snowball: playSnowball };
const directions = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1]
};

function finishArcade(mode, message) {
  get("feedback").textContent = message;
  advance.textContent = "Zagraj jeszcze raz";
  advance.onclick = () => start(mode);
  advance.hidden = false;
  completeRun();
  nickname.focus();
}

function makeMaze(size) {
  const paths = Array.from({ length: size }, () => Array(size).fill(false));
  const pending = [[1, 1]];
  const routes = new Map([["1,1", [[1, 1]]]]);
  paths[1][1] = true;
  while (pending.length) {
    const cell = pending.at(-1);
    const [row, col] = cell;
    const steps = shuffled(Object.values(directions));
    const delta = steps.find(([dy, dx]) => {
      const y = row + 2 * dy;
      const x = col + 2 * dx;
      return y > 0 && y < size - 1 && x > 0 && x < size - 1 && !paths[y][x];
    });
    if (!delta) {
      pending.pop();
      continue;
    }
    const [dy, dx] = delta;
    const between = [row + dy, col + dx];
    const next = [row + 2 * dy, col + 2 * dx];
    paths[between[0]][between[1]] = paths[next[0]][next[1]] = true;
    routes.set(next.toString(), [...routes.get(cell.toString()), between, next]);
    pending.push(next);
  }
  const route = routes.get([size - 2, size - 2].toString());
  const checkpoints = Array.from({ length: 5 }, (_, index) =>
    route[Math.round((index + 1) * (route.length - 1) / 5)].toString());
  return { paths, checkpoints };
}

function playMaze() {
  const host = get("arcade");
  const level = get("difficulty").value;
  const size = { easy: 7, hard: 9, veryHard: 11, extreme: 15 }[level];
  const total = levelSize(level);
  let picked = 0;
  let boardNumber = 0;
  let finished = false;
  let paths, checkpoints, player, cells;
  const grid = document.createElement("div");
  grid.className = size >= 11 ? "maze-grid maze-dense" : "maze-grid";
  grid.style.setProperty("--columns", size);
  grid.setAttribute("role", "img");
  grid.tabIndex = 0;
  const controls = document.createElement("div");
  controls.className = "maze-controls";
  for (const [key, symbol, label] of [
    ["ArrowLeft", "←", "W lewo"], ["ArrowUp", "↑", "W górę"],
    ["ArrowDown", "↓", "W dół"], ["ArrowRight", "→", "W prawo"]
  ]) {
    const button = document.createElement("button");
    button.className = "outline";
    button.textContent = symbol;
    button.setAttribute("aria-label", label);
    button.onclick = () => move(key);
    controls.append(button);
  }
  host.replaceChildren(grid, controls);
  host.onkeydown = event => {
    if (!Object.hasOwn(directions, event.key)) return;
    event.preventDefault();
    move(event.key);
  };
  get("prompt").textContent = "Zbierz gwiazdy po kolei i dotrzyj do flagi. Użyj strzałek lub przycisków.";
  get("feedback").textContent = "";
  advance.hidden = true;

  function newBoard() {
    ({ paths, checkpoints } = makeMaze(size));
    player = [1, 1];
    boardNumber++;
    cells = paths.map(row => row.map(path => {
      const cell = document.createElement("span");
      cell.className = path ? "maze-cell" : "maze-cell maze-wall";
      return cell;
    }));
    grid.replaceChildren(...cells.flat());
    render();
  }

  function render() {
    get("progress").textContent = `Labirynt ${boardNumber} z ${total / 5} · Punkty trasy: ${picked} z ${total}`;
    const [row, col] = player;
    const open = Object.entries(directions).filter(([, [dy, dx]]) => paths[row + dy]?.[col + dx])
      .map(([key]) => ({ ArrowUp: "góra", ArrowDown: "dół", ArrowLeft: "lewo", ArrowRight: "prawo" }[key]));
    grid.setAttribute("aria-label", `Labirynt. Pole ${row + 1}, ${col + 1}. Otwarte drogi: ${open.join(", ")}.`);
    const goal = checkpoints.at(-1);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const key = [y, x].toString();
        cells[y][x].textContent = key === player.toString() ? "🟠"
          : key === goal ? "🏁" : key === checkpoints[0] ? "⭐" : "";
      }
    }
  }

  function move(key) {
    if (finished || advance.hidden === false) return;
    const [dy, dx] = directions[key];
    const [row, col] = player;
    const next = [row + dy, col + dx];
    if (!paths[next[0]]?.[next[1]]) {
      get("feedback").textContent = "Tu jest ściana.";
      return;
    }
    player = next;
    if (next.toString() === checkpoints[0]) {
      checkpoints.shift();
      picked++;
      get("feedback").textContent = "Punkt zdobyty.";
    }
    render();
    if (checkpoints.length) return;
    if (picked === total) {
      finished = true;
      finishArcade("maze", "Brawo! Wszystkie labirynty ukończone.");
    } else {
      get("feedback").textContent = "Meta osiągnięta.";
      advance.textContent = "Następny labirynt";
      advance.onclick = () => {
        advance.hidden = true;
        get("feedback").textContent = "";
        newBoard();
        grid.focus();
      };
      advance.hidden = false;
      advance.focus();
    }
  }

  newBoard();
}

function playReflex(hard) {
  const host = get("arcade");
  const columns = hard ? 5 : 4;
  const count = columns ** 2;
  const total = levelSize(get("difficulty").value);
  let hits = 0;
  let errors = 0;
  let target = -1;
  let selected = 0;
  const grid = document.createElement("div");
  grid.className = "target-grid";
  grid.style.setProperty("--columns", columns);
  host.append(grid);
  get("prompt").textContent = "Trafiaj w gwiazdy, które zmieniają położenie po każdym trafieniu. Możesz używać klawiszy strzałek i Enter.";
  get("feedback").textContent = "";
  advance.hidden = true;
  const buttons = Array.from({ length: count }, (_, index) => {
    const button = document.createElement("button");
    button.className = "target-cell";
    button.type = "button";
    button.tabIndex = index === 0 ? 0 : -1;
    button.onclick = () => {
      if (hits === total) return;
      if (index !== target) {
        errors++;
        get("feedback").textContent = "To pole jest puste.";
        progress();
        return;
      }
      hits++;
      progress();
      if (hits === total) {
        buttons.forEach(cell => { cell.disabled = true; });
        finishArcade("reflex", "Brawo! Wszystkie gwiazdy zebrane.");
      } else {
        get("feedback").textContent = "Trafienie!";
        newTarget();
      }
    };
    return button;
  });
  grid.replaceChildren(...buttons);
  host.onkeydown = event => {
    if (hits === total || !Object.hasOwn(directions, event.key)) return;
    event.preventDefault();
    const [dy, dx] = directions[event.key];
    const current = buttons.indexOf(document.activeElement);
    const position = current < 0 ? selected : current;
    const y = Math.max(0, Math.min(columns - 1, Math.floor(position / columns) + dy));
    const x = Math.max(0, Math.min(columns - 1, position % columns + dx));
    buttons[selected].tabIndex = -1;
    selected = y * columns + x;
    buttons[selected].tabIndex = 0;
    buttons[selected].focus();
  };
  function progress() {
    get("progress").textContent = `Gwiazdy: ${hits} z ${total} · Pomyłki: ${errors}`;
  }
  function newTarget() {
    const next = randomInt(0, count - (target < 0 ? 1 : 2));
    target = target >= 0 && next >= target ? next + 1 : next;
    buttons.forEach((button, index) => {
      const isTarget = index === target;
      button.textContent = isTarget ? "⭐" : "";
      button.classList.toggle("goal", isTarget);
      button.setAttribute("aria-label", isTarget ? "Gwiazda" : "Puste pole " + (index + 1));
    });
  }
  progress();
  newTarget();
}

function playSnowball(hard) {
  const host = get("arcade");
  const columns = hard ? 4 : 3;
  const total = levelSize(get("difficulty").value);
  let hits = 0;
  let misses = 0;
  let target = -1;
  let reindeer = new Set();
  let active = 0;

  const scene = document.createElement("div");
  scene.className = "snow-scene";
  const grid = document.createElement("div");
  grid.className = "snow-grid";
  grid.style.setProperty("--columns", columns);
  grid.setAttribute("role", "group");
  grid.setAttribute("aria-label", "Śnieżne podwórko");
  const santa = document.createElement("div");
  santa.className = "snow-santa";
  santa.textContent = "🎅";
  santa.setAttribute("aria-hidden", "true");
  scene.append(grid, santa);
  host.append(scene);

  get("prompt").textContent = "Rzuć śnieżką w psotnika 👺, omijaj renifery 🦌. Dotknij pola lub użyj strzałek i Enter.";
  get("feedback").textContent = "";
  advance.hidden = true;

  const cells = Array.from({ length: columns * 3 }, (_, index) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "snow-cell";
    cell.tabIndex = index === 0 ? 0 : -1;
    cell.onfocus = () => {
      cells[active].tabIndex = -1;
      active = index;
      cell.tabIndex = 0;
    };
    cell.onclick = () => throwSnowball(index);
    return cell;
  });
  grid.replaceChildren(...cells);
  grid.onkeydown = event => {
    if (!Object.hasOwn(directions, event.key)) return;
    event.preventDefault();
    const [dy, dx] = directions[event.key];
    const y = Math.max(0, Math.min(2, Math.floor(active / columns) + dy));
    const x = Math.max(0, Math.min(columns - 1, active % columns + dx));
    cells[y * columns + x].focus();
  };

  function updateProgress() {
    get("progress").textContent = `Trafienia: ${hits} z ${total} · Pudła: ${misses}`;
  }

  function newTargets() {
    clearTimeout(timer);
    const positions = shuffled(cells.map((_, index) => index).filter(index => index !== target));
    target = positions[0];
    reindeer = new Set(positions.slice(1, hard ? 3 : 2));
    cells.forEach((cell, index) => {
      const isTarget = index === target;
      const isReindeer = reindeer.has(index);
      cell.classList.toggle("snow-target", isTarget);
      cell.classList.toggle("snow-reindeer", isReindeer);
      cell.textContent = isTarget ? "👺" : isReindeer ? "🦌" : "";
      const occupant = isTarget ? "Psotnik" : isReindeer ? "Renifer" : "Puste pole";
      cell.setAttribute("aria-label", `${occupant}, pole ${index + 1}`);
    });
    if (hard) {
      timer = setTimeout(newTargets, 2400);
    }
  }

  function throwSnowball(index) {
    if (hits === total) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const area = scene.getBoundingClientRect();
      const end = cells[index].getBoundingClientRect();
      const ball = document.createElement("span");
      ball.className = "snow-projectile";
      ball.setAttribute("aria-hidden", "true");
      scene.append(ball);
      const x = end.left + end.width / 2 - area.left - area.width / 2;
      const y = end.top + end.height / 2 - (area.bottom - 34);
      ball.animate([
        { transform: "translate(-50%, 0) scale(1)" },
        { transform: `translate(calc(-50% + ${x}px), ${y}px) scale(.5)`, opacity: .35 }
      ], { duration: 230, easing: "ease-out" }).onfinish = () => ball.remove();
    }
    if (index !== target) {
      misses++;
      get("feedback").textContent = reindeer.has(index) ? "Uważaj na renifery!" : "Pudło! Szukaj psotnika.";
      updateProgress();
      return;
    }
    hits++;
    updateProgress();
    if (hits === total) {
      clearTimeout(timer);
      timer = undefined;
      cells.forEach(cell => { cell.disabled = true; });
      cells[index].textContent = "❄️";
      finishArcade("snowball", "Brawo! Świąteczne prezenty są bezpieczne.");
    } else {
      get("feedback").textContent = "Trafienie! Szukaj kolejnego psotnika.";
      newTargets();
    }
  }

  updateProgress();
  newTargets();
}
