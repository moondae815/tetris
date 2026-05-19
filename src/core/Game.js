import { TETROMINOS, INITIAL_SPEED, COLS, POINTS } from '../constants.js';
import { Tetromino } from '../models/Tetromino.js';

export class Game {
  constructor(renderer, board) {
    this.renderer = renderer;
    this.board = board;
    this.piece = null;
    this.nextPiece = null;
    this.dropCounter = 0;
    this.dropInterval = INITIAL_SPEED;
    this.lastTime = 0;
    this.isPaused = false;
    this.isGameOver = false;
    this.animationId = null;
    this.score = 0;
    this.lines = 0;
    this.level = 0;
    this.onStateChange = null;
  }

  spawn() {
    const types = Object.keys(TETROMINOS);
    
    if (!this.nextPiece) {
      const type = types[Math.floor(Math.random() * types.length)];
      this.nextPiece = new Tetromino(type);
    }

    this.piece = this.nextPiece;
    const type = types[Math.floor(Math.random() * types.length)];
    this.nextPiece = new Tetromino(type);
    
    // Draw next piece
    this.renderer.drawNextPiece(this.nextPiece);

    // Position it at the top middle
    this.piece.x = Math.floor(COLS / 2) - Math.floor(this.piece.shape[0].length / 2);
    this.piece.y = 0;

    if (!this.board.isValidMove(this.piece)) {
      this.isGameOver = true;
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
        this.animationId = null;
      }
      alert('Game Over');
    }
  }

  updateState(linesCleared) {
    if (linesCleared > 0) {
      this.lines += linesCleared;
      this.score += this.calculatePoints(linesCleared);
      
      const newLevel = Math.floor(this.lines / 10);
      if (newLevel > this.level) {
        this.level = newLevel;
        this.dropInterval = Math.max(100, INITIAL_SPEED - (this.level * 100));
      }
    }
    
    if (this.onStateChange) {
      this.onStateChange({
        score: this.score,
        lines: this.lines,
        level: this.level
      });
    }
  }

  calculatePoints(lines) {
    const pointsMap = [0, POINTS.SINGLE, POINTS.DOUBLE, POINTS.TRIPLE, POINTS.TETRIS];
    const basePoints = pointsMap[lines] || 0;
    return basePoints * (this.level + 1);
  }

  start() {
    if (this.animationId) return;

    if (!this.piece) {
      this.spawn();
    }
    
    this.lastTime = performance.now();
    this.update();
  }

  update(time = performance.now()) {
    if (this.isGameOver) return;

    this.animationId = requestAnimationFrame((t) => this.update(t));

    if (this.isPaused) {
      this.lastTime = time;
      return;
    }

    const deltaTime = time - this.lastTime;
    this.lastTime = time;

    this.dropCounter += deltaTime;
    if (this.dropCounter > this.dropInterval) {
      this.drop();
    }

    this.draw();
  }

  pause() {
    this.isPaused = !this.isPaused;
  }

  drop() {
    this.piece.moveDown();
    if (!this.board.isValidMove(this.piece)) {
      this.piece.y--;
      this.lock();
    }
    this.dropCounter = 0;
  }

  moveLeft() {
    this.piece.moveLeft();
    if (!this.board.isValidMove(this.piece)) {
      this.piece.moveRight();
    }
  }

  moveRight() {
    this.piece.moveRight();
    if (!this.board.isValidMove(this.piece)) {
      this.piece.moveLeft();
    }
  }

  rotate() {
    this.piece.rotate();
    if (!this.board.isValidMove(this.piece)) {
      this.piece.rotate(false);
    }
  }

  hardDrop() {
    while (this.board.isValidMove(this.piece)) {
      this.piece.moveDown();
    }
    this.piece.y--;
    this.lock();
    this.dropCounter = 0;
  }

  lock() {
    this.board.lock(this.piece);
    const linesCleared = this.board.clearLines();
    this.updateState(linesCleared);
    this.spawn();
  }

  draw() {
    this.renderer.clear();
    this.renderer.drawBoard(this.board);
    this.renderer.drawPiece(this.piece);
  }
}
