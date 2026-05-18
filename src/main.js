import { Board } from './models/Board.js';
import { Renderer } from './ui/Renderer.js';
import { Game } from './core/Game.js';
import { COLS, ROWS, BLOCK_SIZE } from './constants.js';

const canvas = document.getElementById('board');
canvas.width = COLS * BLOCK_SIZE;
canvas.height = ROWS * BLOCK_SIZE;

const board = new Board();
const renderer = new Renderer(canvas);
const game = new Game(renderer, board);

const playButton = document.getElementById('play-button');
playButton.addEventListener('click', () => {
  game.start();
  playButton.style.display = 'none';
});

document.addEventListener('keydown', (event) => {
  if (game.isGameOver) return;

  if (event.code === 'KeyP') {
    game.pause();
    return;
  }

  if (game.isPaused) return;

  switch (event.code) {
    case 'ArrowLeft':
      game.moveLeft();
      break;
    case 'ArrowRight':
      game.moveRight();
      break;
    case 'ArrowDown':
      game.drop();
      break;
    case 'ArrowUp':
      game.rotate();
      break;
    case 'Space':
      game.hardDrop();
      break;
  }
});
