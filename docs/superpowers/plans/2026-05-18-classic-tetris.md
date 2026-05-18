# Classic Tetris Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a classic Canvas-based Tetris game with modular JavaScript.

**Architecture:** Modular ESM with clear separation between Models (Board, Tetromino), Core (Game Loop), and UI (Renderer).

**Tech Stack:** Vanilla JS, HTML5 Canvas, Vitest (for testing).

---

## Task 1: Project Setup & Constants

**Files:**
- Create: `package.json`
- Create: `src/constants.js`
- Create: `index.html`
- Create: `style.css`

- [ ] **Step 1: Create package.json with Vitest**
- [ ] **Step 2: Define Game Constants (Grid size, Colors, Tetromino shapes)**
- [ ] **Step 3: Setup basic HTML/CSS layout with Canvas**
- [ ] **Step 4: Commit setup**

---

## Task 2: Tetromino Model (Logic & Rotation)

**Files:**
- Create: `src/models/Tetromino.js`
- Create: `tests/Tetromino.test.js`

- [ ] **Step 1: Write tests for Tetromino initialization and rotation**
- [ ] **Step 2: Implement Tetromino class with rotation logic**
- [ ] **Step 3: Verify tests pass**
- [ ] **Step 4: Commit**

---

## Task 3: Board Model (Collision & Locking)

**Files:**
- Create: `src/models/Board.js`
- Create: `tests/Board.test.js`

- [ ] **Step 1: Write tests for collision detection and out-of-bounds**
- [ ] **Step 2: Implement Board class (10x20 grid management)**
- [ ] **Step 3: Implement `isValidMove(tetromino)` method**
- [ ] **Step 4: Verify tests pass**
- [ ] **Step 5: Commit**

---

## Task 4: Line Clearing Logic

**Files:**
- Modify: `src/models/Board.js`
- Modify: `tests/Board.test.js`

- [ ] **Step 1: Write tests for line clearing (single and multiple rows)**
- [ ] **Step 2: Implement line detection and removal logic**
- [ ] **Step 3: Implement score calculation logic**
- [ ] **Step 4: Verify tests pass**
- [ ] **Step 5: Commit**

---

## Task 5: Basic Rendering (Canvas)

**Files:**
- Create: `src/ui/Renderer.js`

- [ ] **Step 1: Implement Renderer class to draw the Board and Tetromino**
- [ ] **Step 2: Add simple box-drawing logic for blocks**
- [ ] **Step 3: Manual verification of rendering (mock state)**
- [ ] **Step 4: Commit**

---

## Task 6: Game Engine & Gravity

**Files:**
- Create: `src/core/Game.js`
- Create: `src/main.js`

- [ ] **Step 1: Implement Game class with `requestAnimationFrame` loop**
- [ ] **Step 2: Implement automatic gravity (drop block every N ms)**
- [ ] **Step 3: Implement spawning of next tetromino**
- [ ] **Step 4: Commit**

---

## Task 7: User Input & Hard Drop

**Files:**
- Modify: `src/main.js` (Event listeners)
- Modify: `src/core/Game.js` (Action mapping)

- [ ] **Step 1: Map Arrow keys to movement and rotation**
- [ ] **Step 2: Implement Hard Drop (Space key)**
- [ ] **Step 3: Add Game Over state check**
- [ ] **Step 4: Commit**

---

## Task 8: UI Polishing & Final Score

**Files:**
- Modify: `index.html`
- Modify: `src/ui/Renderer.js`

- [ ] **Step 1: Add "Next" preview window**
- [ ] **Step 2: Update Score and Level displays in the UI**
- [ ] **Step 3: Final polish (CSS, colors)**
- [ ] **Step 4: Commit & Cleanup**
