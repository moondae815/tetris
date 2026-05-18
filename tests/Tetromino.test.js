import { describe, test, expect } from 'vitest';
import { Tetromino } from '../src/models/Tetromino.js';
import { TETROMINOS, COLORS } from '../src/constants.js';

describe('Tetromino', () => {
  test('initializes with correct shape, color, and position', () => {
    const type = 'I';
    const piece = new Tetromino(type);
    
    expect(piece.type).toBe(type);
    expect(piece.shape).toEqual(TETROMINOS.I);
    expect(piece.color).toBe(COLORS.I);
    expect(piece.x).toBe(0);
    expect(piece.y).toBe(0);
  });

  test('rotates clockwise correctly', () => {
    const piece = new Tetromino('T');
    // Original T:
    // [0, 1, 0]
    // [1, 1, 1]
    // [0, 0, 0]
    
    // Rotated 90 deg clockwise:
    // [0, 1, 0]
    // [0, 1, 1]
    // [0, 1, 0]
    
    piece.rotate(true);
    const expected = [
      [0, 1, 0],
      [0, 1, 1],
      [0, 1, 0]
    ];
    expect(piece.shape).toEqual(expected);
  });

  test('rotates counter-clockwise correctly', () => {
    const piece = new Tetromino('T');
    piece.rotate(false);
    // Original T:
    // [0, 1, 0]
    // [1, 1, 1]
    // [0, 0, 0]
    
    // Rotated 90 deg counter-clockwise:
    // [0, 1, 0]
    // [1, 1, 0]
    // [0, 1, 0]
    const expected = [
      [0, 1, 0],
      [1, 1, 0],
      [0, 1, 0]
    ];
    expect(piece.shape).toEqual(expected);
  });

  test('O piece does not rotate', () => {
    const piece = new Tetromino('O');
    const originalShape = JSON.parse(JSON.stringify(piece.shape));
    piece.rotate();
    expect(piece.shape).toEqual(originalShape);
  });

  test('moves left, right, and down', () => {
    const piece = new Tetromino('I');
    piece.x = 5;
    piece.y = 5;

    piece.moveLeft();
    expect(piece.x).toBe(4);

    piece.moveRight();
    expect(piece.x).toBe(5);

    piece.moveDown();
    expect(piece.y).toBe(6);
  });
});
