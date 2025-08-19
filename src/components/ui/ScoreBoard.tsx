import React from 'react';
import { Player } from '../../types';
import PlayerAvatar from './PlayerAvatar';

interface ScoreBoardProps {
  players: Player[];
  currentRound: number;
  maxRounds: number;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ players, currentRound, maxRounds }) => {
  const sortedPlayers = [...players].sort((a, b) => b.totalScore - a.totalScore);
  
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-gold-200">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">📊 Scoreboard</h2>
        <p className="text-gray-600">Round {currentRound} of {maxRounds}</p>
      </div>
      
      <div className="space-y-4">
        {sortedPlayers.map((player, index) => (
          <div 
            key={player.id} 
            className={`flex items-center justify-between p-4 rounded-lg transition-all duration-200 ${
              index === 0 
                ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-300' 
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                index === 0 ? 'bg-yellow-400 text-yellow-900' : 'bg-gray-300 text-gray-700'
              }`}>
                {index === 0 ? '👑' : index + 1}
              </div>
              <PlayerAvatar player={player} showScore={false} />
            </div>
            
            <div className="text-right">
              <div className="font-bold text-lg text-gray-800">{player.totalScore}</div>
              {player.roundScore > 0 && (
                <div className="text-sm text-green-600">+{player.roundScore}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScoreBoard;