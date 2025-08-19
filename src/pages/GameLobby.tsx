import React from 'react';
import { Copy, Crown, Users, Play } from 'lucide-react';
import { useAppSelector } from '../store';
import { useSocket } from '../hooks/useSocket';
import GameLayout from '../components/GameLayout';
import PlayerAvatar from '../components/ui/PlayerAvatar';
import Button from '../components/ui/Button';

const GameLobby: React.FC = () => {
  const { room, currentPlayer } = useAppSelector((state) => state.game);
  const { startGame } = useSocket();

  const copyRoomCode = () => {
    if (room?.code) {
      navigator.clipboard.writeText(room.code);
      alert(`Room code ${room.code} copied to clipboard!`);
    }
  };

  const canStartGame = room?.players.length === 4 && currentPlayer?.isHost;

  if (!room) return null;

  return (
    <GameLayout title="Game Lobby" subtitle={`Room Code: ${room.code}`}>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Room Info */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-gold-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-saffron-400 to-saffron-600 rounded-lg">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Room {room.code}</h2>
                <p className="text-gray-600">{room.players.length} / {room.maxPlayers} players</p>
              </div>
            </div>
            
            <Button onClick={copyRoomCode} variant="secondary" size="sm">
              <Copy className="w-4 h-4 mr-2" />
              Copy Code
            </Button>
          </div>
          
          {room.players.length < 4 && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-amber-600" />
                <span className="text-amber-800 font-medium">
                  Waiting for {4 - room.players.length} more player{4 - room.players.length > 1 ? 's' : ''}
                </span>
              </div>
              <p className="text-amber-700 text-sm mt-2">
                Share the room code with your friends to join the game!
              </p>
            </div>
          )}
        </div>

        {/* Players Grid */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-gold-200">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Players</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }, (_, index) => {
              const player = room.players[index];
              
              return (
                <div key={index} className="flex flex-col items-center space-y-4">
                  {player ? (
                    <PlayerAvatar 
                      player={player} 
                      isCurrentPlayer={player.id === currentPlayer?.id}
                      showScore={false}
                    />
                  ) : (
                    <div className="flex flex-col items-center space-y-2">
                      <div className="w-20 h-20 rounded-full bg-gray-200 border-2 border-dashed border-gray-400 flex items-center justify-center">
                        <Users className="w-8 h-8 text-gray-400" />
                      </div>
                      <div className="text-gray-400 font-medium text-sm">Waiting...</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Start Game Button */}
        {canStartGame && (
          <div className="text-center">
            <Button onClick={startGame} size="lg" className="px-12">
              <Play className="w-5 h-5 mr-2" />
              Start Game
            </Button>
          </div>
        )}

        {/* Game Info */}
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gold-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">🎲 Game Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-saffron-600">{room.maxRounds}</div>
              <div className="text-gray-600 text-sm">Rounds</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">4</div>
              <div className="text-gray-600 text-sm">Players</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">10s</div>
              <div className="text-gray-600 text-sm">Guess Time</div>
            </div>
          </div>
        </div>
      </div>
    </GameLayout>
  );
};

export default GameLobby;