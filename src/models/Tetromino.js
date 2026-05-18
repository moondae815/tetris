import { TETROMINOS, COLORS } from '../constants.js';

export class Tetromino {
  constructor(type) {
    this.type = type;
    this.shape = TETROMINOS[type].map(row => [...row]);
    this.color = COLORS[type];
    this.x = 0;
    this.y = 0;
  }

  rotate(clockwise = true) {
    if (this.type === 'O') return;

    // Transpose
    for (let y = 0; y < this.shape.length; y++) {
      for (let x = 0; x < y; x++) {
        [this.shape[x][y], this.shape[y][x]] = [this.shape[y][x], this.shape[x][y]];
      }
    }

    if (clockwise) {
      // Reverse each row
      this.shape.forEach(row => row.reverse());
    } else {
      // Reverse the order of rows
      this.shape.reverse();
    }
  }

  moveLeft() {
    this.x--;
  }

  moveRight() {
    this.x++;
  }

  moveDown() {
    this.y++;
  }
}
