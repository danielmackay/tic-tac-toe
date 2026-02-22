import styles from './Cell.module.css';
import type { CellValue } from '../../types/game';

interface CellProps {
  value: CellValue;
  index: number;
  isWinning: boolean;
  isDisabled: boolean;
  onClick: (index: number) => void;
}

export default function Cell({ value, index, isWinning, isDisabled, onClick }: CellProps) {
  const classNames = [
    styles.cell,
    value === 'X' ? styles.cellX : '',
    value === 'O' ? styles.cellO : '',
    isWinning ? styles.cellWinning : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classNames}
      onClick={() => onClick(index)}
      disabled={isDisabled || value !== null}
      aria-label={value ?? `Cell ${index + 1}`}
    >
      <span className={styles.symbol}>{value}</span>
    </button>
  );
}
