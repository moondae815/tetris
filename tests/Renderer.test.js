import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Renderer } from '../src/ui/Renderer.js';
import { Board } from '../src/models/Board.js';
import { Tetromino } from '../src/models/Tetromino.js';
import { BLOCK_SIZE, COLORS } from '../src/constants.js';

describe('Renderer', () => {
  let boardCanvas, nextCanvas;
  let boardCtx, nextCtx;
  let renderer;

  beforeEach(() => {
    // Mock contexts
    boardCtx = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      strokeRect: vi.fn(),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 0,
    };
    nextCtx = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      strokeRect: vi.fn(),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 0,
    };
    
    // Mock canvases
    boardCanvas = {
      getContext: vi.fn().mockReturnValue(boardCtx),
      width: 300,
      height: 600,
    };
    nextCanvas = {
      getContext: vi.fn().mockReturnValue(nextCtx),
      width: 120,
      height: 120,
    };
    
    renderer = new Renderer(boardCanvas, nextCanvas);
  });

  it('should clear the board canvas', () => {
    renderer.clear();
    expect(boardCtx.clearRect).toHaveBeenCalledWith(0, 0, 300, 600);
  });

  it('should draw the board', () => {
    const board = new Board();
    board.grid[0][0] = 'I';
    board.grid[1][1] = 'J';

    renderer.drawBoard(board);

    // For (0,0) 'I'
    expect(boardCtx.fillRect).toHaveBeenCalledWith(0 * BLOCK_SIZE, 0 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    // For (1,1) 'J'
    expect(boardCtx.fillRect).toHaveBeenCalledWith(1 * BLOCK_SIZE, 1 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
  });

  it('should draw a piece', () => {
    const piece = new Tetromino('I');
    piece.x = 3;
    piece.y = 2;
    
    renderer.drawPiece(piece);
    
    expect(boardCtx.fillRect).toHaveBeenCalledWith(3 * BLOCK_SIZE, 3 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    expect(boardCtx.fillRect).toHaveBeenCalledWith(4 * BLOCK_SIZE, 3 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    expect(boardCtx.fillRect).toHaveBeenCalledWith(5 * BLOCK_SIZE, 3 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    expect(boardCtx.fillRect).toHaveBeenCalledWith(6 * BLOCK_SIZE, 3 * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
  });

  it('should draw the next piece centered', () => {
    const piece = new Tetromino('I');
    // I piece shape: [ [0,0,0,0], [1,1,1,1], [0,0,0,0], [0,0,0,0] ]
    // nextCanvas width=120, height=120, BLOCK_SIZE=30 (assuming default)
    // grid width = 4, grid height = 4
    // piece width = 4, piece height = 4
    // offsetX = (4 - 4) / 2 = 0
    // offsetY = (4 - 4) / 2 = 0
    
    renderer.drawNextPiece(piece);
    
    expect(nextCtx.clearRect).toHaveBeenCalled();
    // Should draw 4 blocks of the I piece
    expect(nextCtx.fillRect).toHaveBeenCalledTimes(20); // 4 blocks * (1 main + 4 bevels)
  });
});
