export type CellValue = 'X' | 'O' | null;

export type Board = [
  CellValue, CellValue, CellValue,
  CellValue, CellValue, CellValue,
  CellValue, CellValue, CellValue
];

export type WinningLine = [number, number, number];

export type Screen = 'name-entry' | 'game';

export interface GameResult {
  winner: 'X' | 'O' | 'draw' | null;
  winningLine: WinningLine | null;
}

export interface Scores {
  player: number;
  ai: number;
  draws: number;
}

export interface GameState {
  screen: Screen;
  playerName: string;
  board: Board;
  currentTurn: 'X' | 'O';
  result: GameResult;
  scores: Scores;
  isAiThinking: boolean;
}

export type GameAction =
  | { type: 'SET_PLAYER_NAME'; payload: string }
  | { type: 'START_GAME' }
  | { type: 'MAKE_MOVE'; payload: { index: number } }
  | { type: 'AI_MOVE'; payload: { index: number } }
  | { type: 'NEXT_ROUND' }
  | { type: 'RESET_ALL' };
