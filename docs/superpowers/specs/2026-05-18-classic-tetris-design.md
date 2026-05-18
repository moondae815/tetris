# Classic Tetris Implementation Spec (Canvas API)

**Date:** 2026-05-18
**Topic:** Classic Tetris Web Implementation

## 1. Overview
A web-based implementation of the classic Tetris game using HTML5 Canvas API and Vanilla JavaScript. The goal is to provide a clean, responsive, and faithful reproduction of the original arcade-style Tetris.

## 2. Architecture
The application will be structured into modular components to ensure separation of concerns:

- **`GameEngine`**: Manages the main game loop (`requestAnimationFrame`), state updates, and timing (levels/speed).
- **`Board`**: A 10x20 grid (2D array) representing the play area. Handles collision detection and line clearing.
- **`Tetromino`**: Logic for the 7 classic shapes (I, J, L, O, S, T, Z). Manages rotation and positioning.
- **`Renderer`**: Responsible for drawing the board, active tetromino, and UI elements (Score, Level, Next) onto the Canvas.

## 3. Data Flow & Logic
- **Input Handling**: Keyboard events map to movement/rotation logic.
- **Collision Detection**: Every move or rotation is validated against board boundaries and existing locked blocks.
- **Locking & Line Clearing**: When a tetromino cannot move down further, it is "locked" into the board grid. Full rows are detected, removed, and the board above is shifted down.
- **Scoring**:
  - 1 line: 100 pts
  - 2 lines: 300 pts
  - 3 lines: 500 pts
  - 4 lines (Tetris): 800 pts
  - Points are multiplied by current level.
- **Game Over**: Triggered if a new tetromino cannot be spawned at the top of the board.

## 4. UI & Control
- **Controls**:
  - `Left / Right Arrow`: Move horizontally.
  - `Up Arrow`: Rotate clockwise.
  - `Down Arrow`: Soft drop (increase gravity).
  - `Space`: Hard drop (instant landing).
- **Layout**:
  - Central 10x20 Canvas.
  - Side panel for "NEXT" preview.
  - Score and Level displays.

## 5. Visual Style
- **Classic Aesthetics**: Solid color blocks with simple borders.
- **Responsive Design**: The canvas will scale to fit the screen while maintaining a 1:2 aspect ratio for the play field.

## 6. Testing Strategy
- **Unit Tests**:
  - Tetromino rotation logic (especially boundary cases).
  - Collision detection scenarios.
  - Line clearing and scoring calculations.
- **Integration Tests**:
  - Game loop timing and level progression.
  - Key event mapping to game actions.
