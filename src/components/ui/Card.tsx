import React from 'react';
import { CardRole, CARD_ROLES } from '../../types';

interface CardProps {
  role: CardRole;
  isRevealed?: boolean;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ role, isRevealed = true, className = '', onClick }) => {
  const card = CARD_ROLES[role];
  
  const roleColors = {
    raja: 'from-yellow-400 to-yellow-600 border-yellow-500',
    mantri: 'from-green-400 to-green-600 border-green-500',
    sipahi: 'from-blue-400 to-blue-600 border-blue-500',
    chor: 'from-red-400 to-red-600 border-red-500',
  };
  
  return (
    <div 
      className={`relative w-32 h-44 rounded-xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
        isRevealed ? `bg-gradient-to-br ${roleColors[role]}` : 'bg-gradient-to-br from-amber-600 to-amber-800 border-amber-700'
      } ${className}`}
      onClick={onClick}
    >
      <div className="absolute inset-1 bg-gradient-to-br from-white/20 to-transparent rounded-lg">
        <div className="h-full flex flex-col justify-between p-3">
          {isRevealed ? (
            <>
              <div className="text-center">
                <div className="text-white text-lg font-bold">{card.nameHindi}</div>
                <div className="text-white/90 text-sm">{card.name}</div>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">
                    {role === 'raja' && '👑'}
                    {role === 'mantri' && '🏛️'}
                    {role === 'sipahi' && '👮'}
                    {role === 'chor' && '🥷'}
                  </span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-white font-bold">{card.points} pts</div>
              </div>
            </>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-4xl">🃏</div>
            </div>
          )}
        </div>
      </div>
      
      {/* Traditional Indian decorative corners */}
      <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-white/30 rounded-tl"></div>
      <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-white/30 rounded-tr"></div>
      <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-white/30 rounded-bl"></div>
      <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-white/30 rounded-br"></div>
    </div>
  );
};

export default Card;