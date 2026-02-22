import { applyMove, checkWinner, getAvailableMoves, isBoardFull } from './gameLogic';
import type { Board } from '../types/game';

interface MinimaxResult {
  score: number;
  index: number | null;
}

function minimax(
  board: Board,
  depth: number,
  isMaximizing: boolean,
  alpha: number,
  beta: number,
): MinimaxResult {
  const { winner } = checkWinner(board);

  if (winner === 'O') return { score: 10 - depth, index: null };
  if (winner === 'X') return { score: depth - 10, index: null };
  if (isBoardFull(board)) return { score: 0, index: null };

  const moves = getAvailableMoves(board);

  if (isMaximizing) {
    let best: MinimaxResult = { score: -Infinity, index: null };
    for (const move of moves) {
      const child = applyMove(board, move, 'O');
      const result = minimax(child, depth + 1, false, alpha, beta);
      if (result.score > best.score) {
        best = { score: result.score, index: move };
      }
      alpha = Math.max(alpha, best.score);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best: MinimaxResult = { score: Infinity, index: null };
    for (const move of moves) {
      const child = applyMove(board, move, 'X');
      const result = minimax(child, depth + 1, true, alpha, beta);
      if (result.score < best.score) {
        best = { score: result.score, index: move };
      }
      beta = Math.min(beta, best.score);
      if (beta <= alpha) break;
    }
    return best;
  }
}

export function getBestMove(board: Board): number {
  const result = minimax(board, 0, true, -Infinity, Infinity);
  if (result.index === null) {
    // Fallback: pick first available (should never happen mid-game)
    return getAvailableMoves(board)[0];
  }
  return result.index;
}
