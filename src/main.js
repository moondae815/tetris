import { Board } from './models/Board.js';
import { Renderer } from './ui/Renderer.js';
import { Game } from './core/Game.js';
import { COLS, ROWS, NEXT_COLS, NEXT_ROWS, BLOCK_SIZE } from './constants.js';

const canvas = document.getElementById('board');
canvas.width = COLS * BLOCK_SIZE;
canvas.height = ROWS * BLOCK_SIZE;

const nextCanvas = document.getElementById('next');
nextCanvas.width = NEXT_COLS * BLOCK_SIZE;
nextCanvas.height = NEXT_ROWS * BLOCK_SIZE;

const board = new Board();
const renderer = new Renderer(canvas, nextCanvas);
const game = new Game(renderer, board);

// Connect UI elements to game state
game.onStateChange = ({ score, lines, level }) => {
  document.getElementById('score').innerText = score;
  document.getElementById('lines').innerText = lines;
  document.getElementById('level').innerText = level;
};

// Initial UI sync
game.updateState(0);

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

  if (game.isPaused || !game.piece) return;

  switch (event.code) {
    case 'ArrowLeft':
      event.preventDefault();
      game.moveLeft();
      break;
    case 'ArrowRight':
      event.preventDefault();
      game.moveRight();
      break;
    case 'ArrowDown':
      event.preventDefault();
      game.drop();
      break;
    case 'ArrowUp':
      event.preventDefault();
      game.rotate();
      break;
    case 'Space':
      event.preventDefault();
      game.hardDrop();
      break;
  }
});
