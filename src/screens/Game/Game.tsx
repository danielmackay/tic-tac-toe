import { useEffect, useRef } from 'react';
import styles from './Game.module.css';
import GlassCard from '../../components/GlassCard/GlassCard';
import Board from '../../components/Board/Board';
import ScoreCard from '../../components/ScoreCard/ScoreCard';
import StatusBar from '../../components/StatusBar/StatusBar';
import { useSound } from '../../hooks/useSound';
import type { GameState, GameAction } from '../../types/game';

interface GameProps {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  onCellClick: (index: number) => void;
}

export default function Game({ state, dispatch, onCellClick }: GameProps) {
  const { playClick, playWin, playDraw } = useSound();
  const prevBoardRef = useRef(state.board);
  const prevWinnerRef = useRef(state.result.winner);

  // Play click sound when a new cell is placed
  useEffect(() => {
    const prev = prevBoardRef.current;
    const curr = state.board;
    const changed = curr.some((cell, i) => cell !== prev[i] && cell !== null);
    if (changed) playClick();
    prevBoardRef.current = curr;
  }, [state.board, playClick]);

  // Play win/draw sound when result changes
  useEffect(() => {
    const prev = prevWinnerRef.current;
    const curr = state.result.winner;
    if (curr !== prev && curr !== null) {
      if (curr === 'draw') playDraw();
      else playWin();
    }
    prevWinnerRef.current = curr;
  }, [state.result.winner, playWin, playDraw]);

  const isGameOver = state.result.winner !== null;
  const isBoardDisabled = state.isAiThinking || isGameOver;

  const handleCellClickWithSound = (index: number) => {
    onCellClick(index);
  };

  return (
    <div className={styles.wrapper}>
      <GlassCard className={styles.card}>
        <h1 className={styles.title}>Tic Tac Toe</h1>

        <ScoreCard playerName={state.playerName} scores={state.scores} />

        <StatusBar
          result={state.result}
          currentTurn={state.currentTurn}
          playerName={state.playerName}
          isAiThinking={state.isAiThinking}
        />

        <Board
          board={state.board}
          winningLine={state.result.winningLine}
          isDisabled={isBoardDisabled}
          onCellClick={handleCellClickWithSound}
        />

        <div className={styles.actions}>
          {isGameOver && (
            <button
              className={styles.nextButton}
              onClick={() => dispatch({ type: 'NEXT_ROUND' })}
            >
              Next Round
            </button>
          )}
          <button
            className={styles.quitButton}
            onClick={() => dispatch({ type: 'RESET_ALL' })}
          >
            Quit
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
