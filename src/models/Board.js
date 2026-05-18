import { ROWS, COLS, POINTS } from '../constants.js';

export class Board {
  constructor() {
    this.grid = this.getEmptyGrid();
  }

  static getLineClearPoints(lines, level) {
    const linePoints = [
      0,
      POINTS.SINGLE,
      POINTS.DOUBLE,
      POINTS.TRIPLE,
      POINTS.TETRIS
    ];

    return (linePoints[lines] || 0) * (level + 1);
  }

  getEmptyGrid() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  }

  isValidMove(piece) {
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x] !== 0) {
          const newX = piece.x + x;
          const newY = piece.y + y;

          if (
            newX < 0 ||
            newX >= COLS ||
            newY >= ROWS ||
            (newY >= 0 && this.grid[newY][newX] !== 0)
          ) {
            return false;
          }
        }
      }
    }
    return true;
  }

  lock(piece) {
    piece.shape.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value !== 0) {
          const gridX = piece.x + x;
          const gridY = piece.y + y;
          if (gridY >= 0) {
            this.grid[gridY][gridX] = piece.type;
          }
        }
      });
    });
  }

  clearLines() {
    let linesCleared = 0;

    for (let y = ROWS - 1; y >= 0; y--) {
      if (this.grid[y].every(cell => cell !== 0)) {
        this.grid.splice(y, 1);
        this.grid.unshift(Array(COLS).fill(0));
        linesCleared++;
        y++; // Check the same row index again as it now contains a new row
      }
    }

    return linesCleared;
  }
}
