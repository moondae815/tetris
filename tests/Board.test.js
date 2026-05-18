import { describe, it, expect, beforeEach } from 'vitest';
import { Board } from '../src/models/Board.js';
import { Tetromino } from '../src/models/Tetromino.js';
import { ROWS, COLS } from '../src/constants.js';

describe('Board', () => {
  let board;

  beforeEach(() => {
    board = new Board();
  });

  it('should initialize with an empty grid', () => {
    expect(board.grid.length).toBe(ROWS);
    expect(board.grid[0].length).toBe(COLS);
    expect(board.grid.every(row => row.every(cell => cell === 0))).toBe(true);
  });

  describe('isValidMove', () => {
    it('should return true for a valid position within bounds', () => {
      const piece = new Tetromino('I');
      piece.x = 3;
      piece.y = 0;
      expect(board.isValidMove(piece)).toBe(true);
    });

    it('should return false if piece is out of left bounds', () => {
      const piece = new Tetromino('I');
      piece.x = -1;
      piece.y = 0;
      expect(board.isValidMove(piece)).toBe(false);
    });

    it('should return false if piece is out of right bounds', () => {
      const piece = new Tetromino('I');
      piece.x = COLS;
      piece.y = 0;
      expect(board.isValidMove(piece)).toBe(false);
    });

    it('should return false if piece is out of bottom bounds', () => {
      const piece = new Tetromino('I');
      piece.x = 0;
      piece.y = ROWS;
      expect(board.isValidMove(piece)).toBe(false);
    });

    it('should return false if piece hits existing blocks', () => {
      // Manually set a block in the grid
      board.grid[5][5] = 'I';
      
      const piece = new Tetromino('O'); // 2x2 block
      piece.x = 4;
      piece.y = 4;
      
      // Piece at (4,4) with shape [[1,1],[1,1]] will hit (5,5)
      expect(board.isValidMove(piece)).toBe(false);
    });
  });

  describe('lock', () => {
    it('should lock a piece into the grid with its type', () => {
      const piece = new Tetromino('O');
      piece.x = 0;
      piece.y = 0;
      board.lock(piece);
      
      expect(board.grid[0][0]).toBe('O');
      expect(board.grid[0][1]).toBe('O');
      expect(board.grid[1][0]).toBe('O');
      expect(board.grid[1][1]).toBe('O');
    });
  });

  describe('clearLines', () => {
    it('should clear full lines and shift others down', () => {
      // Fill the bottom row
      for (let x = 0; x < COLS; x++) {
        board.grid[ROWS - 1][x] = 'I';
      }
      // Add a block in the row above
      board.grid[ROWS - 2][5] = 'I';

      const cleared = board.clearLines();
      
      expect(cleared).toBe(1);
      // Bottom row should now be what was row ROWS-2
      expect(board.grid[ROWS - 1][5]).toBe('I');
      expect(board.grid[ROWS - 1].every((cell, x) => x === 5 ? cell === 'I' : cell === 0)).toBe(true);
      // Top row should be empty
      expect(board.grid[0].every(cell => cell === 0)).toBe(true);
    });

    it('should clear multiple lines', () => {
      // Fill bottom two rows
      for (let x = 0; x < COLS; x++) {
        board.grid[ROWS - 1][x] = 'I';
        board.grid[ROWS - 2][x] = 'I';
      }
      board.grid[ROWS - 3][5] = 'I';

      const cleared = board.clearLines();

      expect(cleared).toBe(2);
      expect(board.grid[ROWS - 1][5]).toBe('I');
      expect(board.grid[ROWS - 1].every((cell, x) => x === 5 ? cell === 'I' : cell === 0)).toBe(true);
      expect(board.grid[ROWS - 2].every(cell => cell === 0)).toBe(true);
    });
  });

  describe('getLineClearPoints', () => {
    it('should calculate points for 1 line', () => {
      expect(Board.getLineClearPoints(1, 0)).toBe(100);
      expect(Board.getLineClearPoints(1, 1)).toBe(100 * (1 + 1));
    });

    it('should calculate points for 2 lines', () => {
      expect(Board.getLineClearPoints(2, 0)).toBe(300);
      expect(Board.getLineClearPoints(2, 2)).toBe(300 * (2 + 1));
    });

    it('should calculate points for 3 lines', () => {
      expect(Board.getLineClearPoints(3, 0)).toBe(500);
      expect(Board.getLineClearPoints(3, 1)).toBe(500 * (1 + 1));
    });

    it('should calculate points for 4 lines (Tetris)', () => {
      expect(Board.getLineClearPoints(4, 0)).toBe(800);
      expect(Board.getLineClearPoints(4, 3)).toBe(800 * (3 + 1));
    });

    it('should return 0 for 0 lines', () => {
      expect(Board.getLineClearPoints(0, 5)).toBe(0);
    });
  });
});
