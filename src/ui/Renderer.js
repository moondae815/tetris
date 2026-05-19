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

  drawBlock(x, y, type) {
    const color = COLORS[type];
    this.boardCtx.fillStyle = color;
    this.boardCtx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    // Simple box-drawing logic for blocks (border)
    this.boardCtx.strokeStyle = '#ffffff';
    this.boardCtx.lineWidth = 1;
    this.boardCtx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    // Inner bevel effect (optional but nice)
    this.boardCtx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    this.boardCtx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, 2); // Top
    this.boardCtx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, 2, BLOCK_SIZE); // Left
    
    this.boardCtx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    this.boardCtx.fillRect(x * BLOCK_SIZE, (y + 1) * BLOCK_SIZE - 2, BLOCK_SIZE, 2); // Bottom
    this.boardCtx.fillRect((x + 1) * BLOCK_SIZE - 2, y * BLOCK_SIZE, 2, BLOCK_SIZE); // Right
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
    const color = COLORS[type];
    this.nextCtx.fillStyle = color;
    this.nextCtx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    this.nextCtx.strokeStyle = '#ffffff';
    this.nextCtx.lineWidth = 1;
    this.nextCtx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);

    // Inner bevel effect for next piece as well for consistency
    this.nextCtx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    this.nextCtx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, 2);
    this.nextCtx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, 2, BLOCK_SIZE);
    
    this.nextCtx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    this.nextCtx.fillRect(x * BLOCK_SIZE, (y + 1) * BLOCK_SIZE - 2, BLOCK_SIZE, 2);
    this.nextCtx.fillRect((x + 1) * BLOCK_SIZE - 2, y * BLOCK_SIZE, 2, BLOCK_SIZE);
  }
}
