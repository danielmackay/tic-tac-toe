import { useState, useRef, useEffect } from 'react';
import styles from './NameEntry.module.css';
import GlassCard from '../../components/GlassCard/GlassCard';

interface NameEntryProps {
  initialName?: string;
  onStart: (name: string) => void;
}

export default function NameEntry({ initialName = '', onStart }: NameEntryProps) {
  const [name, setName] = useState(initialName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed) onStart(trimmed);
  };

  return (
    <div className={styles.wrapper}>
      <GlassCard className={styles.card}>
        <div className={styles.logoRow}>
          <span className={styles.logoX}>X</span>
          <span className={styles.logoDivider}>vs</span>
          <span className={styles.logoO}>O</span>
        </div>
        <h1 className={styles.title}>Tic Tac Toe</h1>
        <p className={styles.subtitle}>Play against an unbeatable AI</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label} htmlFor="player-name">
            Your name
          </label>
          <input
            id="player-name"
            ref={inputRef}
            className={styles.input}
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your name..."
            maxLength={20}
            autoComplete="off"
          />
          <button
            type="submit"
            className={styles.playButton}
            disabled={!name.trim()}
          >
            Play
          </button>
        </form>
      </GlassCard>
    </div>
  );
}
