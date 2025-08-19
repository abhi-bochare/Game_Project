import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { GameState, Player, GameRoom, CardRole, RoundResult } from '../types';

// ✅ Load player from localStorage (if exists)
const savedPlayer = localStorage.getItem("currentPlayer");

const initialState: GameState = {
  currentPlayer: savedPlayer ? JSON.parse(savedPlayer) : null,
  room: null,
  playerRole: null,
  gamePhase: 'lobby',
  roundResults: [],
  guessTimeLeft: 10,
  isConnected: false,
  error: null,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setCurrentPlayer: (state, action: PayloadAction<Player>) => {
      state.currentPlayer = action.payload;
      localStorage.setItem("currentPlayer", JSON.stringify(action.payload)); // ✅ Persist
    },
    setRoom: (state, action: PayloadAction<GameRoom>) => {
      state.room = action.payload;
    },
    updatePlayers: (state, action: PayloadAction<Player[]>) => {
      if (state.room) {
        state.room.players = action.payload;
      }
    },
    setPlayerRole: (state, action: PayloadAction<CardRole>) => {
      state.playerRole = action.payload;
    },
    setGamePhase: (state, action: PayloadAction<GameState['gamePhase']>) => {
      state.gamePhase = action.payload;
    },
    addRoundResult: (state, action: PayloadAction<RoundResult>) => {
      state.roundResults.push(action.payload);
    },
    updateGuessTime: (state, action: PayloadAction<number>) => {
      state.guessTimeLeft = action.payload;
    },
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetGame: () => {
      localStorage.removeItem("currentPlayer"); // ✅ Clear persistence
      return initialState;
    },
  },
});

export const {
  setCurrentPlayer,
  setRoom,
  updatePlayers,
  setPlayerRole,
  setGamePhase,
  addRoundResult,
  updateGuessTime,
  setConnected,
  setError,
  resetGame,
} = gameSlice.actions;

export default gameSlice.reducer;
