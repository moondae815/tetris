import { BLOCK_SIZE, COLORS } from '../constants.js';

export class Renderer {
  constructor(boardCanvas, nextCanvas) {
    this.boardCanvas = boardCanvas;
    this.boardCtx = boardCanvas.getContext('2d');
    this.nextCanvas = nextCanvas;
    this.nextCtx = nextCanvas.getContext('2d');
  }

  clear() {
    this.boardCtx.clearRect(0, 0, this.boardCanvas.width, this.boardCanvas.height);
  }

  drawBoard(board) {
    board.grid.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value !== 0) {
          this.drawBlock(x, y, value);
        }
      });
    });
  }

  drawPiece(piece) {
    piece.shape.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value !== 0) {
          this.drawBlock(piece.x + x, piece.y + y, piece.type);
        }
      });
    });
  }

  renderBlock(ctx, x, y, type) {
    const color = COLORS[type];
    ctx.fillStyle = color;
    ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, 2);
    ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, 2, BLOCK_SIZE);
    
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(x * BLOCK_SIZE, (y + 1) * BLOCK_SIZE - 2, BLOCK_SIZE, 2);
    ctx.fillRect((x + 1) * BLOCK_SIZE - 2, y * BLOCK_SIZE, 2, BLOCK_SIZE);
  }

  drawBlock(x, y, type) {
    this.renderBlock(this.boardCtx, x, y, type);
  }

  drawNextPiece(piece) {
    this.nextCtx.clearRect(0, 0, this.nextCanvas.width, this.nextCanvas.height);
    
    // Center the piece
    const offsetX = (this.nextCanvas.width / BLOCK_SIZE - piece.shape[0].length) / 2;
    const offsetY = (this.nextCanvas.height / BLOCK_SIZE - piece.shape.length) / 2;

    piece.shape.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value !== 0) {
          this.drawNextBlock(offsetX + x, offsetY + y, piece.type);
        }
      });
    });
  }

  drawNextBlock(x, y, type) {
    this.renderBlock(this.nextCtx, x, y, type);
  }
}
