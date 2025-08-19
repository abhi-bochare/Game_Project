import React from 'react';
import { User } from 'lucide-react';
import { Player } from '../../types';

interface PlayerAvatarProps {
  player: Player;
  isCurrentPlayer?: boolean;
  onClick?: () => void;
  showScore?: boolean;
  className?: string;
}

const PlayerAvatar: React.FC<PlayerAvatarProps> = ({ 
  player, 
  isCurrentPlayer = false, 
  onClick, 
  showScore = true,
  className = ''
}) => {
  return (
    <div 
      className={`flex flex-col items-center space-y-2 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      <div className={`relative p-3 rounded-full transition-all duration-200 ${
        isCurrentPlayer 
          ? 'bg-gradient-to-br from-saffron-400 to-saffron-600 ring-4 ring-saffron-300' 
          : 'bg-gradient-to-br from-gray-400 to-gray-600 hover:from-saffron-300 hover:to-saffron-500'
      }`}>
        <User className="w-8 h-8 text-white" />
        {player.isHost && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
            <span className="text-xs">👑</span>
          </div>
        )}
      </div>
      
      <div className="text-center">
        <div className={`font-semibold text-sm ${isCurrentPlayer ? 'text-saffron-600' : 'text-gray-700'}`}>
          {player.name}
        </div>
        {showScore && (
          <div className="text-xs text-gray-500">
            {player.totalScore} pts
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerAvatar;