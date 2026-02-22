import { useReducer, useEffect } from 'react';
import { checkWinner, createEmptyBoard, applyMove } from '../logic/gameLogic';
import { getBestMove } from '../logic/minimax';
import type { GameState, GameAction } from '../types/game';

const initialState: GameState = {
  screen: 'name-entry',
  playerName: '',
  board: createEmptyBoard(),
  currentTurn: 'X',
  result: { winner: null, winningLine: null },
  scores: { player: 0, ai: 0, draws: 0 },
  isAiThinking: false,
};

function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_PLAYER_NAME':
      return { ...state, playerName: action.payload };

    case 'START_GAME':
      return {
        ...state,
        screen: 'game',
        board: createEmptyBoard(),
        currentTurn: 'X',
        result: { winner: null, winningLine: null },
        isAiThinking: false,
      };

    case 'MAKE_MOVE': {
      const { index } = action.payload;
      if (state.board[index] !== null || state.result.winner !== null) return state;

      const newBoard = applyMove(state.board, index, 'X');
      const result = checkWinner(newBoard);

      return {
        ...state,
        board: newBoard,
        currentTurn: result.winner !== null ? state.currentTurn : 'O',
        result,
        isAiThinking: result.winner === null,
      };
    }

    case 'AI_MOVE': {
      const { index } = action.payload;
      const newBoard = applyMove(state.board, index, 'O');
      const result = checkWinner(newBoard);

      let scores = state.scores;
      // Score update happens here only if the AI wins or draws
      // (player win score is updated in MAKE_MOVE result path via NEXT_ROUND)

      return {
        ...state,
        board: newBoard,
        currentTurn: 'X',
        result,
        isAiThinking: false,
        scores,
      };
    }

    case 'NEXT_ROUND': {
      const { winner } = state.result;
      const scores = { ...state.scores };
      if (winner === 'X') scores.player += 1;
      else if (winner === 'O') scores.ai += 1;
      else if (winner === 'draw') scores.draws += 1;

      return {
        ...state,
        board: createEmptyBoard(),
        currentTurn: 'X',
        result: { winner: null, winningLine: null },
        scores,
        isAiThinking: false,
      };
    }

    case 'RESET_ALL':
      return {
        ...initialState,
        // Keep player name so they don't have to retype after going back
        screen: 'name-entry',
      };

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // AI move effect — fires when isAiThinking flips to true
  useEffect(() => {
    if (!state.isAiThinking || state.result.winner !== null) return;

    const timer = setTimeout(() => {
      const index = getBestMove(state.board);
      dispatch({ type: 'AI_MOVE', payload: { index } });
    }, 500);

    return () => clearTimeout(timer);
  }, [state.isAiThinking, state.board, state.result.winner]);

  const handleCellClick = (index: number) => {
    if (
      state.board[index] !== null ||
      state.isAiThinking ||
      state.result.winner !== null ||
      state.currentTurn !== 'X'
    ) return;

    dispatch({ type: 'MAKE_MOVE', payload: { index } });
  };

  return { state, dispatch, handleCellClick };
}
