const diagonals = [[-1,-1], [-1,1], [1,-1], [1,1]];
const inside = (row, col) => row >= 0 && row < 8 && col >= 0 && col < 8;
const other = side => side === "w" ? "b" : "w";

export class Checkers {
  constructor() {
    this.turn = "b";
    this.forced = null;
    this.quietMoves = 0;
    this.board = Array.from({ length: 64 }, (_, square) => {
      const row = Math.floor(square / 8), col = square % 8;
      if ((row + col) % 2 === 0 || row === 3 || row === 4) return null;
      return { color: row < 3 ? "b" : "w", type: "p" };
    });
    this.positions = new Map();
    this.remember();
  }

  remember() {
    const key = this.turn + this.board.map(piece => piece ? piece.color + piece.type : "--").join("");
    const visits = (this.positions.get(key) || 0) + 1;
    this.positions.set(key, visits);
    this.repetitions = visits;
  }

  steps(from, capture) {
    const piece = this.board[from];
    if (!piece || piece.color !== this.turn) return [];
    const row = Math.floor(from / 8), col = from % 8;
    const distance = capture ? 2 : 1;
    const steps = [];
    for (const [dr, dc] of diagonals) {
      if (piece.type === "p" && dr !== (piece.color === "b" ? 1 : -1)) continue;
      const r = row + dr * distance, c = col + dc * distance;
      if (!inside(r, c) || this.board[r * 8 + c]) continue;
      const over = (row + dr) * 8 + col + dc;
      if (capture && this.board[over]?.color !== other(piece.color)) continue;
      steps.push({ from, to: r * 8 + c, capture: capture ? over : null });
    }
    return steps;
  }

  moves() {
    if (this.forced !== null) return this.steps(this.forced, true);
    const squares = Array.from(this.board.keys());
    const captures = squares.flatMap(square => this.steps(square, true));
    return captures.length ? captures : squares.flatMap(square => this.steps(square, false));
  }

  play(move) {
    const piece = this.board[move.from];
    const isCapture = move.capture !== null;
    const promoted = piece.type === "p" && Math.floor(move.to / 8) === (piece.color === "w" ? 0 : 7);
    this.quietMoves = isCapture || piece.type === "p" ? 0 : this.quietMoves + 1;
    this.board[move.from] = null;
    this.board[move.to] = promoted ? { ...piece, type: "k" } : piece;
    if (isCapture) this.board[move.capture] = null;
    if (isCapture && !promoted && this.steps(move.to, true).length) {
      this.forced = move.to;
      return;
    }
    this.forced = null;
    this.turn = other(this.turn);
    this.remember();
  }

  result() {
    if (!this.moves().length) return { winner: other(this.turn) };
    if (this.repetitions >= 3 || this.quietMoves >= 80) return { draw: true };
    return null;
  }
}
