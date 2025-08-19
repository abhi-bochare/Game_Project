import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { useAppSelector } from './store';
import HomePage from './pages/HomePage';
import GameLobby from './pages/GameLobby';
import GamePlay from './pages/GamePlay';

const GameRouter: React.FC = () => {
  const { room, gamePhase } = useAppSelector((state) => state.game);

  if (!room) {
    return <HomePage />;
  }

  if (room && !room.isGameStarted) {
    return <GameLobby />;
  }

  if (gamePhase && ['cardDistribution', 'sipahiGuess', 'roundResult', 'gameEnd'].includes(gamePhase)) {
    return <GamePlay />;
  }

  return <HomePage />;
};

function App() {
  return (
    <Provider store={store}>
      <GameRouter />
    </Provider>
  );
}

export default App;