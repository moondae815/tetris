import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Renderer } from '../src/ui/Renderer.js';
import { Board } from '../src/models/Board.js';
import { Tetromino } from '../src/models/Tetromino.js';
import { BLOCK_SIZE, COLORS } from '../src/constants.js';

describe('Renderer', () => {
  let canvas;
  let ctx;
  let renderer;

  beforeEach(() => {
    // Mock canvas and context
    ctx = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      strokeRect: vi.fn(),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 0,
    };
    canvas = {
      getContext: vi.fn().mockReturnValue(ctx),
      width: 300,
      height: 600,
    };
    renderer = new Renderer(canvas);
  });

  it('should clear the canvas', () => {
    renderer.clear();
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 300, 600);
  });

  it('should draw the board', () => {
    const board = new Board();
    board.grid[0][0] = 'I';
    board.grid[1][1] = 'J';

    renderer.drawBoard(board);

    // Check if drawBlock was called for each non-zero cell
    // Each drawBlock calls fillRect 3 times (main + 2 bevels) and strokeRect 1 time
    // But since I mocked fillRect and strokeRect, I can check their calls.
    
    // For (0,0) 'I'
    expect(ctx.fillRect).toHaveBeenCalledWith(0 * BLOCK_SIZE, 0 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    // For (1,1) 'J'
    expect(ctx.fillRect).toHaveBeenCalledWith(1 * BLOCK_SIZE, 1 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
  });

  it('should draw a piece', () => {
    const piece = new Tetromino('I');
    piece.x = 3;
    piece.y = 2;
    
    // I piece shape has 1s in the second row (y=1)
    // [ [0,0,0,0], [1,1,1,1], [0,0,0,0], [0,0,0,0] ]
    // So it should draw blocks at (3+0, 2+1), (3+1, 2+1), (3+2, 2+1), (3+3, 2+1)
    
    renderer.drawPiece(piece);
    
    expect(ctx.fillRect).toHaveBeenCalledWith(3 * BLOCK_SIZE, 3 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    expect(ctx.fillRect).toHaveBeenCalledWith(4 * BLOCK_SIZE, 3 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    expect(ctx.fillRect).toHaveBeenCalledWith(5 * BLOCK_SIZE, 3 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    expect(ctx.fillRect).toHaveBeenCalledWith(6 * BLOCK_SIZE, 3 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
  });
});
