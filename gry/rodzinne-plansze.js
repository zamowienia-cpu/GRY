const isChess = document.body.dataset.boardGame === "chess";
const { Chess } = isChess ? await import("./vendor/chess-1.4.0.js") : {};
const { Checkers } = isChess ? {} : await import("./warcaby-rules.js?v=1");
const board = document.querySelector(".family-board");
const status = document.getElementById("match-status");
const promotion = document.getElementById("promotion");
const files = "abcdefgh";
const names = { p: "pionek", n: "skoczek", b: "goniec", r: "wieża", q: "hetman", k: "król" };
const symbols = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
let game;
let selected;
let pending;

const squareName = index => files[index % 8] + (8 - Math.floor(index / 8));
const colorName = color => isChess
  ? (color === "w" ? "Białe" : "Czarne")
  : (color === "w" ? "Kremowe" : "Bordowe");

function state() {
  if (!isChess) return { pieces: game.board, moves: game.moves(), turn: game.turn, result: game.result() };
  const turn = game.turn();
  const result = game.isCheckmate()
    ? { winner: turn === "w" ? "b" : "w", mate: true }
    : game.isDraw() ? { draw: true, stalemate: game.isStalemate() } : null;
  const moves = game.moves({ verbose: true }).map(move => ({
    ...move,
    from: files.indexOf(move.from[0]) + (8 - Number(move.from[1])) * 8,
    to: files.indexOf(move.to[0]) + (8 - Number(move.to[1])) * 8
  }));
  return { pieces: game.board().flat(), moves, turn, result };
}

function render() {
  const { pieces, moves, turn, result } = state();
  const targets = new Set(moves.filter(move => move.from === selected).map(move => move.to));
  const sources = new Set(moves.map(move => move.from));
  for (const [index, cell] of [...board.children].entries()) {
    const piece = pieces[index];
    const name = piece && (!isChess && piece.type === "k" ? "damka" : names[piece.type]);
    cell.classList.toggle("selected", index === selected);
    cell.classList.toggle("legal", !result && targets.has(index));
    cell.setAttribute("aria-label", [
      squareName(index), piece && `${name}, ${colorName(piece.color).toLowerCase()}`,
      !result && targets.has(index) && "dostępny ruch",
      !result && sources.has(index) && "można wybrać"
    ].filter(Boolean).join(", "));
    cell.replaceChildren();
    if (piece) {
      const token = document.createElement("span");
      token.className = `family-piece piece-${piece.color}`;
      token.setAttribute("aria-hidden", "true");
      token.textContent = isChess ? symbols[piece.type] : piece.type === "k" ? "★" : "♥";
      cell.append(token);
    }
  }
  if (result?.winner) status.textContent = `${result.mate ? "Szach-mat. " : ""}Wygrywają ${colorName(result.winner).toLowerCase()}!`;
  else if (result?.draw) status.textContent = result.stalemate ? "Pat. Remis." : "Remis.";
  else {
    const hint = isChess ? (game.isCheck() ? " Szach!" : "")
      : game.forced !== null ? " Kontynuuj bicie tym samym pionkiem."
      : moves.some(move => move.capture !== null) ? " Bicie jest obowiązkowe." : "";
    status.textContent = `Ruch mają ${colorName(turn).toLowerCase()}.${hint}`;
  }
}

function play(move) {
  if (isChess) game.move({ from: squareName(move.from), to: squareName(move.to), promotion: move.promotion });
  else game.play(move);
  selected = isChess ? null : game.forced;
  render();
}

function select(index) {
  const { moves, result } = state();
  if (result) return;
  const choices = moves.filter(move => move.from === selected && move.to === index);
  if (choices.length > 1) {
    pending = choices;
    promotion.showModal();
  } else if (choices.length) {
    play(choices[0]);
  } else {
    const canMove = moves.some(move => move.from === index);
    if (!isChess && game.forced !== null) return;
    selected = selected !== index && canMove ? index : null;
    render();
  }
}

for (let index = 0; index < 64; index++) {
  const cell = document.createElement("button");
  cell.type = "button";
  const dark = (Math.floor(index / 8) + index % 8) % 2;
  cell.className = dark ? "family-square dark" : "family-square light";
  cell.tabIndex = index === 0 ? 0 : -1;
  cell.onclick = () => select(index);
  board.append(cell);
}
board.addEventListener("focusin", event => {
  const cell = event.target.closest(".family-square");
  if (!cell) return;
  board.querySelector('[tabindex="0"]').tabIndex = -1;
  cell.tabIndex = 0;
});
board.addEventListener("keydown", event => {
  const index = [...board.children].indexOf(event.target);
  const direction = { ArrowUp: -8, ArrowDown: 8, ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction || index < 0) return;
  event.preventDefault();
  if ((direction === -1 && index % 8 === 0) || (direction === 1 && index % 8 === 7)) return;
  board.children[index + direction]?.focus();
});
promotion?.addEventListener("close", () => {
  const move = pending?.find(option => option.promotion === promotion.returnValue);
  pending = null;
  if (move) play(move);
  promotion.returnValue = "";
});

function reset() {
  game = isChess ? new Chess() : new Checkers();
  selected = null;
  pending = null;
  render();
}
document.getElementById("new-match").onclick = reset;
reset();
