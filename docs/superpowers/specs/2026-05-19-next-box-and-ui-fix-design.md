# NEXT Box and UI Logic Fix Design Spec

**Date:** 2026-05-19
**Topic:** Fixing NEXT box layout/logic and implementing Score/Level updates.

## 1. Overview
Current implementation lacks NEXT piece preview functionality, has a broken NEXT box layout, and does not update the Score, Lines, or Level in the UI. This spec outlines the structural changes to enable these features while maintaining clean separation of concerns.

## 2. Renderer Extension
The `Renderer` class will be expanded to manage two separate canvas contexts.

- **Dual Canvas Management**: The constructor will accept `boardCanvas` and `nextCanvas`.
- **Initialization**: `nextCanvas` will be sized to accommodate a 4x4 grid (120x120 pixels if BLOCK_SIZE is 30).
- **`drawNextPiece(piece)`**:
  - Clears the NEXT canvas.
  - Calculates the centering offset for the piece's shape.
  - Draws the piece type using the existing `drawBlock` logic but directed to the NEXT canvas context.

## 3. Game Logic & State Management
The `Game` class will handle the authoritative state for scoring and level progression.

- **State Properties**: `score`, `lines`, `level` initialized to 0.
- **Scoring & Leveling**:
  - `lock()` method will retrieve the count of cleared lines from `Board`.
  - Points will be calculated: `Points(lines) * (level + 1)`.
  - Level will increment every 10 lines cleared.
  - `dropInterval` will decrease as level increases (speed up).
- **Observer Pattern**:
  - `Game` will accept an `onStateChange` callback (initially null or a no-op).
  - This callback is triggered whenever `score`, `lines`, or `level` changes.

## 4. UI Integration (Main.js)
The entry point will bridge the game state and the DOM.

- **Renderer Setup**: Pass both `#board` and `#next` canvas elements to the `Renderer`.
- **UI Callback**: Provide a function to `Game` that:
  - Updates `document.getElementById('score').innerText`
  - Updates `document.getElementById('lines').innerText`
  - Updates `document.getElementById('level').innerText`

## 5. Layout Fix (CSS)
Ensure the side panel and NEXT box are visually consistent.

- Remove hardcoded width constraints that conflict with canvas sizes.
- Ensure the NEXT canvas border and background match the main board.

## 6. Testing Strategy
- **Renderer**: Verify `drawNextPiece` correctly maps piece shapes to the separate canvas.
- **Game**: Unit test score calculations and level-up thresholds.
- **Integration**: Ensure `onStateChange` is called exactly once per line clearing event.
