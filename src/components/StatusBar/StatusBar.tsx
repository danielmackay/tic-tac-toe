import styles from './StatusBar.module.css';
import type { GameResult } from '../../types/game';

interface StatusBarProps {
  result: GameResult;
  currentTurn: 'X' | 'O';
  playerName: string;
  isAiThinking: boolean;
}

export default function StatusBar({ result, currentTurn, playerName, isAiThinking }: StatusBarProps) {
  let message: string;
  let type: 'neutral' | 'win' | 'lose' | 'draw' | 'thinking' = 'neutral';

  if (result.winner === 'X') {
    message = `${playerName} wins!`;
    type = 'win';
  } else if (result.winner === 'O') {
    message = 'Computer wins!';
    type = 'lose';
  } else if (result.winner === 'draw') {
    message = "It's a draw!";
    type = 'draw';
  } else if (isAiThinking) {
    message = 'Computer is thinking...';
    type = 'thinking';
  } else if (currentTurn === 'X') {
    message = `${playerName}'s turn`;
  } else {
    message = 'Computer\'s turn';
  }

  return (
    <div className={`${styles.statusBar} ${styles[type]}`}>
      <span className={styles.text}>{message}</span>
      {isAiThinking && result.winner === null && (
        <span className={styles.dots}>
          <span>.</span><span>.</span><span>.</span>
        </span>
      )}
    </div>
  );
}
