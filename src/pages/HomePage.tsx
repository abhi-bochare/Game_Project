import React, { useState } from 'react';
import { Users, Plus, Hash } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store';
import { setCurrentPlayer } from '../store/gameSlice';
import { useSocket } from '../hooks/useSocket';
import { Player } from '../types';
import GameLayout from '../components/GameLayout';
import Button from '../components/ui/Button';

const HomePage: React.FC = () => {
  const [playerName, setPlayerName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [mode, setMode] = useState<'join' | 'create' | null>(null);
  const { error } = useAppSelector((state) => state.game);
  const dispatch = useAppDispatch();
  const { joinRoom, createRoom } = useSocket();

  const handleCreateRoom = () => {
    if (!playerName.trim()) return;
    
    const player: Player = {
      id: Date.now().toString(),
      name: playerName.trim(),
      totalScore: 0,
      roundScore: 0,
      isHost: true,
    };
    
    dispatch(setCurrentPlayer(player));
    createRoom(playerName.trim());
  };

  const handleJoinRoom = () => {
    if (!playerName.trim() || !roomCode.trim()) return;
    
    const player: Player = {
      id: Date.now().toString(),
      name: playerName.trim(),
      totalScore: 0,
      roundScore: 0,
    };
    
    dispatch(setCurrentPlayer(player));
    joinRoom(roomCode.trim(), playerName.trim());
  };

  return (
    <GameLayout title="Welcome" subtitle="Choose your game mode">
      <div className="max-w-md mx-auto">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-gold-200">
          {!mode ? (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">🎮</div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Let's Play!</h2>
                <p className="text-gray-600">How would you like to join the game?</p>
              </div>
              
              <Button
                onClick={() => setMode('create')}
                className="w-full flex items-center justify-center space-x-2"
                size="lg"
              >
                <Plus className="w-5 h-5" />
                <span>Create New Room</span>
              </Button>
              
              <Button
                onClick={() => setMode('join')}
                variant="secondary"
                className="w-full flex items-center justify-center space-x-2"
                size="lg"
              >
                <Hash className="w-5 h-5" />
                <span>Join with Code</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">
                  {mode === 'create' ? '🏰' : '🔑'}
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {mode === 'create' ? 'Create Room' : 'Join Room'}
                </h2>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500"
                  placeholder="Enter your name"
                  maxLength={20}
                />
              </div>
              
              {mode === 'join' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room Code
                  </label>
                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 font-mono"
                    placeholder="Enter room code"
                    maxLength={6}
                  />
                </div>
              )}
              
              <div className="flex space-x-3">
                <Button
                  onClick={() => setMode(null)}
                  variant="secondary"
                  className="flex-1"
                >
                  Back
                </Button>
                
                <Button
                  onClick={mode === 'create' ? handleCreateRoom : handleJoinRoom}
                  disabled={!playerName.trim() || (mode === 'join' && !roomCode.trim())}
                  className="flex-1"
                >
                  {mode === 'create' ? 'Create' : 'Join'}
                </Button>
              </div>
              
              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm text-center">{error}</p>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Game Rules */}
        <div className="mt-8 bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gold-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">🎯 Game Rules</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start space-x-2">
              <span className="text-yellow-500">👑</span>
              <div><strong>Raja (King):</strong> Always earns 1000 points</div>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-green-500">🏛️</span>
              <div><strong>Mantri (Minister):</strong> Always earns 800 points</div>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-blue-500">👮</span>
              <div><strong>Sipahi (Police):</strong> 500 points if catches thief, 0 if wrong</div>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-red-500">🥷</span>
              <div><strong>Chor (Thief):</strong> 500 points if escapes, 0 if caught</div>
            </div>
          </div>
        </div>
      </div>
    </GameLayout>
  );
};

export default HomePage;