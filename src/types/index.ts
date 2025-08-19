export interface Player {
  id: string;
  name: string;
  avatar?: string;
  totalScore: number;
  roundScore: number;
  isHost?: boolean;
}

export interface GameRoom {
  id: string;
  code: string;
  players: Player[];
  maxPlayers: number;
  isGameStarted: boolean;
  currentRound: number;
  maxRounds: number;
  host: string;
}

export type CardRole = 'raja' | 'mantri' | 'sipahi' | 'chor';

export interface GameCard {
  role: CardRole;
  points: number;
  name: string;
  nameHindi: string;
  description: string;
}

export interface RoundResult {
  round: number;
  playerRoles: Record<string, CardRole>;
  sipahiGuess?: string;
  isCorrectGuess: boolean;
  scores: Record<string, number>;
}

export interface GameState {
  currentPlayer: Player | null;
  room: GameRoom | null;
  playerRole: CardRole | null;
  gamePhase: 'lobby' | 'cardDistribution' | 'sipahiGuess' | 'roundResult' | 'gameEnd';
  roundResults: RoundResult[];
  guessTimeLeft: number;
  isConnected: boolean;
  error: string | null;
}

export const CARD_ROLES: Record<CardRole, GameCard> = {
  raja: {
    role: 'raja',
    points: 1000,
    name: 'Raja',
    nameHindi: 'राजा',
    description: 'The King - Always earns 1000 points'
  },
  mantri: {
    role: 'mantri',
    points: 800,
    name: 'Mantri',
    nameHindi: 'मंत्री',
    description: 'The Minister - Always earns 800 points'
  },
  sipahi: {
    role: 'sipahi',
    points: 500,
    name: 'Sipahi',
    nameHindi: 'सिपाही',
    description: 'The Police - Must catch the thief to earn points'
  },
  chor: {
    role: 'chor',
    points: 0,
    name: 'Chor',
    nameHindi: 'चोर',
    description: 'The Thief - Escape to earn bonus points'
  }
};