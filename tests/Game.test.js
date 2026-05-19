import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { Game } from '../src/core/Game.js';
import { Board } from '../src/models/Board.js';
import { Renderer } from '../src/ui/Renderer.js';

describe('Game', () => {
  let game;
  let renderer;
  let board;
  let canvas;

  beforeEach(() => {
    // Mock canvases
    const mockCtx = {
      fillRect: vi.fn(),
      clearRect: vi.fn(),
      strokeRect: vi.fn(),
    };
    
    const boardCanvas = {
      getContext: vi.fn(() => mockCtx),
      width: 200,
      height: 400,
    };

    const nextCanvas = {
      getContext: vi.fn(() => mockCtx),
      width: 100,
      height: 100,
    };
    
    renderer = new Renderer(boardCanvas, nextCanvas);
    board = new Board();
    game = new Game(renderer, board);
    
    // Mock performance.now and requestAnimationFrame
    vi.stubGlobal('performance', { now: vi.fn(() => 1000) });
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1));
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    vi.stubGlobal('alert', vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should initialize with correct default values', () => {
    expect(game.isPaused).toBe(false);
    expect(game.isGameOver).toBe(false);
    expect(game.animationId).toBeNull();
    expect(game.score).toBe(0);
    expect(game.lines).toBe(0);
    expect(game.level).toBe(0);
  });

  it('should update score and lines when lines are cleared', () => {
    game.spawn();
    // Mock board.clearLines to return 1
    vi.spyOn(board, 'clearLines').mockReturnValue(1);
    
    game.lock();
    
    expect(game.lines).toBe(1);
    expect(game.score).toBe(100); // 100 * (0 + 1)
  });

  it('should increase level and speed every 10 lines', () => {
    game.spawn();
    const clearLinesSpy = vi.spyOn(board, 'clearLines');
    
    // Clear 4 lines twice (total 8)
    clearLinesSpy.mockReturnValue(4);
    game.lock();
    game.lock();
    expect(game.level).toBe(0);
    expect(game.lines).toBe(8);

    // Clear 4 more lines (total 12)
    game.lock();
    expect(game.level).toBe(1);
    expect(game.lines).toBe(12);
    expect(game.dropInterval).toBe(900); // 1000 - (1 * 100)
  });

  it('should calculate points based on level', () => {
    game.level = 1;
    expect(game.calculatePoints(1)).toBe(200); // 100 * (1 + 1)
    expect(game.calculatePoints(4)).toBe(1600); // 800 * (1 + 1)
  });

  it('should call onStateChange when state updates', () => {
    const callback = vi.fn();
    game.onStateChange = callback;
    
    game.updateState(1);
    
    expect(callback).toHaveBeenCalledWith({
      score: 100,
      lines: 1,
      level: 0
    });
  });

  it('should call drawNextPiece on spawn', () => {
    const spy = vi.spyOn(renderer, 'drawNextPiece');
    game.spawn();
    expect(spy).toHaveBeenCalled();
  });

  it('should spawn a piece and start loop on start()', () => {
    game.start();
    expect(game.piece).not.toBeNull();
    expect(game.nextPiece).not.toBeNull();
    expect(requestAnimationFrame).toHaveBeenCalled();
  });

  it('should not start multiple loops if start() is called while already running', () => {
    game.start();
    const firstAnimationId = game.animationId;
    game.start();
    expect(game.animationId).toBe(firstAnimationId);
    // requestAnimationFrame is called once in update() which is called once in start()
    expect(requestAnimationFrame).toHaveBeenCalledTimes(1);
  });

  it('should toggle pause state with pause()', () => {
    game.pause();
    expect(game.isPaused).toBe(true);
    game.pause();
    expect(game.isPaused).toBe(false);
  });

  it('should not update dropCounter when paused', () => {
    game.start();
    game.pause();
    
    const initialCounter = game.dropCounter;
    performance.now.mockReturnValue(2000);
    
    game.update(2000);
    
    expect(game.dropCounter).toBe(initialCounter);
    expect(game.lastTime).toBe(2000);
  });

  it('should update dropCounter and move piece down when interval reached', () => {
    game.start();
    const initialY = game.piece.y;
    
    // Advance time by more than dropInterval
    const nextTime = 1000 + game.dropInterval + 100;
    performance.now.mockReturnValue(nextTime);
    
    game.update(nextTime);
    
    expect(game.piece.y).toBe(initialY + 1);
    expect(game.dropCounter).toBe(0);
  });

  it('should stop the loop and set isGameOver when spawn fails', () => {
    // Fill the board so spawn fails
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < 10; x++) {
        board.grid[y][x] = 'I';
      }
    }
    
    game.start();
    expect(game.isGameOver).toBe(true);
    expect(game.animationId).toBeNull();
    expect(alert).toHaveBeenCalledWith('Game Over');
  });

  it('should move piece left when moveLeft() is called', () => {
    game.spawn();
    const initialX = game.piece.x;
    game.moveLeft();
    expect(game.piece.x).toBe(initialX - 1);
  });

  it('should move piece right when moveRight() is called', () => {
    game.spawn();
    const initialX = game.piece.x;
    game.moveRight();
    expect(game.piece.x).toBe(initialX + 1);
  });

  it('should rotate piece when rotate() is called', () => {
    game.spawn();
    // Ensure it's not an 'O' piece which doesn't rotate
    while (game.piece.type === 'O') {
      game.spawn();
    }
    const initialShape = JSON.stringify(game.piece.shape);
    game.rotate();
    expect(JSON.stringify(game.piece.shape)).not.toBe(initialShape);
  });

  it('should hard drop piece when hardDrop() is called', () => {
    game.spawn();
    const initialPiece = game.piece;
    game.hardDrop();
    // A new piece should be spawned
    expect(game.piece).not.toBe(initialPiece);
    // The board should contain the locked piece
    expect(board.grid.some(row => row.some(cell => cell !== 0))).toBe(true);
  });

  it('should reset dropCounter when hardDrop() is called', () => {
    game.spawn();
    game.dropCounter = 100;
    game.hardDrop();
    expect(game.dropCounter).toBe(0);
  });
});
