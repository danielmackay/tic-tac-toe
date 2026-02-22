import styles from './Board.module.css';
import Cell from '../Cell/Cell';
import type { Board as BoardType, WinningLine } from '../../types/game';

interface BoardProps {
  board: BoardType;
  winningLine: WinningLine | null;
  isDisabled: boolean;
  onCellClick: (index: number) => void;
}

export default function Board({ board, winningLine, isDisabled, onCellClick }: BoardProps) {
  return (
    <div className={styles.grid}>
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          index={index}
          isWinning={winningLine?.includes(index) ?? false}
          isDisabled={isDisabled}
          onClick={onCellClick}
        />
      ))}
    </div>
  );
}
