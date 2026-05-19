# NEXT Box and UI Logic Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the NEXT piece preview layout/functionality and implement scoring/leveling UI updates.

**Architecture:** Extend the `Renderer` to handle multiple canvases and use an observer pattern (callback) in the `Game` class to decouple state updates from UI logic.

**Tech Stack:** Vanilla JS, HTML5 Canvas, CSS.

---

### Task 1: UI & Constants Setup

**Files:**
- Modify: `src/constants.js`
- Modify: `index.html`
- Modify: `style.css`

- [ ] **Step 1: Update Constants**
Add constants for NEXT box size.
```javascript
export const NEXT_COLS = 4;
export const NEXT_ROWS = 4;
```

- [ ] **Step 2: Fix HTML canvas and style**
Ensure NEXT canvas is ready.
```html
<!-- index.html side-panel section -->
<div class="next-piece">
    <h2>NEXT</h2>
    <canvas id="next"></canvas>
</div>
```

- [ ] **Step 3: Update CSS for layout consistency**
```css
/* style.css */
.side-panel {
    display: flex;
    flex-direction: column;
    justify-content: flex-start; /* Change from space-between to avoid stretching */
    width: 150px;
    gap: 10px;
}

.next-piece canvas {
    border: 2px solid #fff;
    background-color: #000;
    display: block; /* Ensure it respects width/height */
}
```

- [ ] **Step 4: Commit**
```bash
git add src/constants.js index.html style.css
git commit -m "chore: setup constants and basic layout for NEXT box"
```

---

### Task 2: Renderer Expansion (Dual Canvas Support)

**Files:**
- Modify: `src/ui/Renderer.js`

- [ ] **Step 1: Modify constructor to accept two canvases**
```javascript
export class Renderer {
  constructor(boardCanvas, nextCanvas) {
    this.boardCanvas = boardCanvas;
    this.boardCtx = boardCanvas.getContext('2d');
    this.nextCanvas = nextCanvas;
    this.nextCtx = nextCanvas.getContext('2d');
  }
  // ...
}
```

- [ ] **Step 2: Update existing methods to use boardCtx**
Rename `this.ctx` to `this.boardCtx` in `clear`, `drawBoard`, `drawPiece`, `drawBlock`.

- [ ] **Step 3: Implement `drawNextPiece` and `drawNextBlock`**
```javascript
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
  this.nextCtx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
}
```

- [ ] **Step 4: Commit**
```bash
git add src/ui/Renderer.js
git commit -m "feat: extend Renderer to support NEXT piece canvas"
```

---

### Task 3: Game State & Callback Logic

**Files:**
- Modify: `src/core/Game.js`
- Modify: `tests/Game.test.js`

- [ ] **Step 1: Add state variables to Game constructor**
```javascript
this.score = 0;
this.lines = 0;
this.level = 0;
this.onStateChange = null;
```

- [ ] **Step 2: Implement updateState method**
```javascript
updateState(linesCleared) {
  if (linesCleared > 0) {
    this.lines += linesCleared;
    this.score += this.calculatePoints(linesCleared);
    
    // Level up every 10 lines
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
  const pointsMap = [0, 100, 300, 500, 800];
  return (pointsMap[lines] || 0) * (this.level + 1);
}
```

- [ ] **Step 3: Trigger updateState in lock()**
```javascript
lock() {
  this.board.lock(this.piece);
  const linesCleared = this.board.clearLines();
  this.updateState(linesCleared);
  this.spawn();
}
```

- [ ] **Step 4: Update spawn() to draw NEXT piece**
```javascript
spawn() {
  // ... spawn logic ...
  this.renderer.drawNextPiece(this.nextPiece);
}
```

- [ ] **Step 5: Commit**
```bash
git add src/core/Game.js
git commit -m "feat: implement score/level logic and onStateChange callback"
```

---

### Task 4: Main Integration & UI Updates

**Files:**
- Modify: `src/main.js`

- [ ] **Step 1: Initialize dual canvases in main.js**
```javascript
const canvas = document.getElementById('board');
const nextCanvas = document.getElementById('next');

// Set dimensions
canvas.width = COLS * BLOCK_SIZE;
canvas.height = ROWS * BLOCK_SIZE;
nextCanvas.width = NEXT_COLS * BLOCK_SIZE;
nextCanvas.height = NEXT_ROWS * BLOCK_SIZE;

const renderer = new Renderer(canvas, nextCanvas);
```

- [ ] **Step 2: Connect UI callback**
```javascript
game.onStateChange = ({ score, lines, level }) => {
  document.getElementById('score').innerText = score;
  document.getElementById('lines').innerText = lines;
  document.getElementById('level').innerText = level;
};
```

- [ ] **Step 3: Initial UI sync**
Call `game.updateState(0)` or manually set initial values.

- [ ] **Step 4: Commit**
```bash
git add src/main.js
git commit -m "feat: connect Game state changes to UI elements"
```

---

### Task 5: Verification & Final Polish

- [ ] **Step 1: Run existing tests**
Run: `npm test`
- [ ] **Step 2: Manual Verification**
- Play the game.
- Check if NEXT piece updates correctly.
- Check if SCORE/LINES/LEVEL update when clearing lines.
- Check if game speeds up after 10 lines.
- [ ] **Step 3: Final Commit**
```bash
git commit -m "docs: finalize UI and NEXT box fixes"
```
