import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { setGamePhase, setPlayerRole } from '../store/gameSlice';
import GameLayout from '../components/GameLayout';
import Card from '../components/ui/Card';
import PlayerAvatar from '../components/ui/PlayerAvatar';
import Button from '../components/ui/Button';
import ScoreBoard from '../components/ui/ScoreBoard';
import { useSocket } from '../hooks/useSocket';
import { CardRole } from '../types';

const GamePlay: React.FC = () => {
  const { room, currentPlayer, playerRole, gamePhase, guessTimeLeft } = useAppSelector((state) => state.game);
  const dispatch = useAppDispatch();
  const { makeGuess } = useSocket();

  // Mock role assignment for demo
  useEffect(() => {
    if (gamePhase === 'cardDistribution' && !playerRole) {
      const roles: CardRole[] = ['raja', 'mantri', 'sipahi', 'chor'];
      const randomRole = roles[Math.floor(Math.random() * roles.length)];
      setTimeout(() => {
        dispatch(setPlayerRole(randomRole));
        setTimeout(() => {
          dispatch(setGamePhase('sipahiGuess'));
        }, 3000);
      }, 1000);
    }
  }, [gamePhase, playerRole, dispatch]);

  const handlePlayerGuess = (targetPlayerId: string) => {
    if (playerRole === 'sipahi') {
      makeGuess(targetPlayerId);
      dispatch(setGamePhase('roundResult'));
    }
  };

  if (!room || !currentPlayer) return null;

  return (
    <GameLayout 
      title={`Round ${room.currentRound}`} 
      subtitle={`${room.currentRound} of ${room.maxRounds}`}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Card Distribution Phase */}
        {gamePhase === 'cardDistribution' && (
          <div className="text-center space-y-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-gold-200">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">🎴 Cards Being Distributed</h2>
              <div className="flex justify-center space-x-4 mb-8">
                {(['raja', 'mantri', 'sipahi', 'chor'] as CardRole[]).map((role) => (
                  <Card key={role} role={role} isRevealed={false} />
                ))}
              </div>
              <div className="animate-pulse text-saffron-600 font-semibold">
                Shuffling and dealing cards...
              </div>
            </div>
          </div>
        )}

        {/* Role Reveal Phase */}
        {gamePhase === 'cardDistribution' && playerRole && (
          <div className="text-center space-y-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-gold-200">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Role</h2>
              <div className="flex justify-center mb-6">
                <Card role={playerRole} />
              </div>
              <div className="text-lg text-gray-600">
                Remember your role and get ready for the next phase!
              </div>
            </div>
          </div>
        )}

        {/* Sipahi Guess Phase */}
        {gamePhase === 'sipahiGuess' && (
          <div className="space-y-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-gold-200 text-center">
              {playerRole === 'sipahi' ? (
                <>
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">👮 Your Turn, Sipahi!</h2>
                  <p className="text-lg text-gray-600 mb-6">
                    You have <span className="font-bold text-red-600">{guessTimeLeft}s</span> to identify the Chor
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">🕵️ Sipahi is Thinking...</h2>
                  <p className="text-lg text-gray-600 mb-6">
                    Wait while the Sipahi makes their guess
                  </p>
                </>
              )}
            </div>

            {/* Players to choose from (for Sipahi) */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-gold-200">
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Players</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {room.players.map((player) => (
                  <PlayerAvatar
                    key={player.id}
                    player={player}
                    isCurrentPlayer={player.id === currentPlayer.id}
                    onClick={playerRole === 'sipahi' && player.id !== currentPlayer.id ? 
                      () => handlePlayerGuess(player.id) : undefined
                    }
                    className={playerRole === 'sipahi' && player.id !== currentPlayer.id ? 
                      'hover:scale-110 transition-transform duration-200' : ''}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Round Result Phase */}
        {gamePhase === 'roundResult' && (
          <div className="space-y-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-gold-200 text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">🎯 Round Results</h2>
              <div className="text-lg text-gray-600 mb-6">
                The Sipahi {Math.random() > 0.5 ? 'caught' : 'missed'} the Chor!
              </div>
            </div>

            <ScoreBoard 
              players={room.players}
              currentRound={room.currentRound}
              maxRounds={room.maxRounds}
            />

            <div className="text-center">
              <Button 
                onClick={() => dispatch(setGamePhase('cardDistribution'))}
                size="lg"
              >
                Next Round
              </Button>
            </div>
          </div>
        )}

        {/* Your Role Display */}
        {playerRole && gamePhase !== 'cardDistribution' && (
          <div className="fixed bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-gold-200">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">Your Role</div>
              <Card role={playerRole} className="w-20 h-28" />
            </div>
          </div>
        )}
      </div>
    </GameLayout>
  );
};

export default GamePlay;