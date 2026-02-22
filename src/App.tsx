import styles from './App.module.css';
import { useGameState } from './hooks/useGameState';
import NameEntry from './screens/NameEntry/NameEntry';
import Game from './screens/Game/Game';

export default function App() {
  const { state, dispatch, handleCellClick } = useGameState();

  return (
    <div className={styles.background}>
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      {state.screen === 'name-entry' && (
        <NameEntry
          initialName={state.playerName}
          onStart={(name) => {
            dispatch({ type: 'SET_PLAYER_NAME', payload: name });
            dispatch({ type: 'START_GAME' });
          }}
        />
      )}

      {state.screen === 'game' && (
        <Game
          state={state}
          dispatch={dispatch}
          onCellClick={handleCellClick}
        />
      )}
    </div>
  );
}
