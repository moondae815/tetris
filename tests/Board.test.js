import { describe, it, expect, beforeEach } from 'vitest';
import { Board } from '../src/models/Board';
import { Tetromino } from '../src/models/Tetromino';
import { ROWS, COLS } from '../src/constants';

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
      board.grid[5][5] = 1;
      
      const piece = new Tetromino('O'); // 2x2 block
      piece.x = 4;
      piece.y = 4;
      
      // Piece at (4,4) with shape [[1,1],[1,1]] will hit (5,5)
      expect(board.isValidMove(piece)).toBe(false);
    });
  });

  describe('lock', () => {
    it('should lock a piece into the grid', () => {
      const piece = new Tetromino('O');
      piece.x = 0;
      piece.y = 0;
      board.lock(piece);
      
      expect(board.grid[0][0]).toBe(1);
      expect(board.grid[0][1]).toBe(1);
      expect(board.grid[1][0]).toBe(1);
      expect(board.grid[1][1]).toBe(1);
    });
  });

  describe('clearLines', () => {
    it('should clear full lines and shift others down', () => {
      // Fill the bottom row
      for (let x = 0; x < COLS; x++) {
        board.grid[ROWS - 1][x] = 1;
      }
      // Add a block in the row above
      board.grid[ROWS - 2][5] = 1;

      const cleared = board.clearLines();
      
      expect(cleared).toBe(1);
      // Bottom row should now be what was row ROWS-2
      expect(board.grid[ROWS - 1][5]).toBe(1);
      expect(board.grid[ROWS - 1].every((cell, x) => x === 5 ? cell === 1 : cell === 0)).toBe(true);
      // Top row should be empty
      expect(board.grid[0].every(cell => cell === 0)).toBe(true);
    });
  });
});
