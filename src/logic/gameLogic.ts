import type { Board, CellValue, GameResult, WinningLine } from '../types/game';

export const WINNING_LINES: WinningLine[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkWinner(board: Board): GameResult {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as 'X' | 'O', winningLine: line };
    }
  }
  if (isBoardFull(board)) {
    return { winner: 'draw', winningLine: null };
  }
  return { winner: null, winningLine: null };
}

export function isBoardFull(board: Board): boolean {
  return board.every(cell => cell !== null);
}

export function getAvailableMoves(board: Board): number[] {
  return board.reduce<number[]>((acc, cell, i) => {
    if (cell === null) acc.push(i);
    return acc;
  }, []);
}

export function applyMove(board: Board, index: number, player: CellValue): Board {
  const next = [...board] as Board;
  next[index] = player;
  return next;
}

export function createEmptyBoard(): Board {
  return [null, null, null, null, null, null, null, null, null];
}
