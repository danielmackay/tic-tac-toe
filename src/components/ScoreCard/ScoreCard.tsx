import styles from './ScoreCard.module.css';
import type { Scores } from '../../types/game';

interface ScoreCardProps {
  playerName: string;
  scores: Scores;
}

export default function ScoreCard({ playerName, scores }: ScoreCardProps) {
  return (
    <div className={styles.scoreCard}>
      <div className={styles.scoreItem}>
        <span className={styles.label}>{playerName}</span>
        <span className={`${styles.score} ${styles.scoreX}`}>{scores.player}</span>
      </div>
      <div className={styles.scoreItem}>
        <span className={styles.label}>Draws</span>
        <span className={`${styles.score} ${styles.scoreDraw}`}>{scores.draws}</span>
      </div>
      <div className={styles.scoreItem}>
        <span className={styles.label}>Computer</span>
        <span className={`${styles.score} ${styles.scoreO}`}>{scores.ai}</span>
      </div>
    </div>
  );
}
