# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (http://localhost:5173)
npm run build     # Type-check with tsc, then bundle with Vite
npm run preview   # Serve the production build locally
```

There is no test runner or linter configured.

## Architecture

This is a React 18 + TypeScript single-page app built with Vite. The game is **Player vs. Unbeatable AI**.

### State Management

All game state lives in `src/hooks/useGameState.ts` via `useReducer`. The reducer handles:
- `SET_PLAYER_NAME` → `START_GAME` → `MAKE_MOVE` → `AI_MOVE` → `NEXT_ROUND` / `RESET_ALL`

AI moves are triggered as a side effect inside the hook with a 500ms delay for UX. The hook also wires in sound effects via `useSound`.

### Game Logic

- `src/logic/gameLogic.ts` — win detection (8 line combos), move validation, board creation
- `src/logic/minimax.ts` — unbeatable AI via Minimax with Alpha-Beta Pruning; player is `'X'`, AI is `'O'`

### Screens

Two top-level screens rendered by `App.tsx` based on `gamePhase`:
- `src/screens/NameEntry/` — player name input
- `src/screens/Game/` — main gameplay, score display, board

### Styling

CSS Modules (`*.module.css`) for all component styles. Global styles and the animated glassmorphism background (floating orbs, backdrop-blur) are in `src/index.css`. Fluid sizing uses `clamp()`.

### Audio

`src/hooks/useSound.ts` generates all audio procedurally via the Web Audio API — no audio files.

### TypeScript Config

Strict mode is on (`strict`, `noUnusedLocals`, `noUnusedParameters`). Target is ES2020 with `react-jsx` transform.
