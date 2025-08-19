import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { 
  setConnected, 
  setRoom, 
  updatePlayers, 
  setPlayerRole, 
  setGamePhase, 
  addRoundResult, 
  updateGuessTime,
  setError 
} from '../store/gameSlice';

// ✅ Mock socket service with localStorage persistence
class MockSocketService {
  private listeners: Record<string, Function[]> = {};

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event: string, data?: any) {
    console.log('Socket emit:', event, data);

    setTimeout(() => {
      if (event === 'createRoom' && data?.playerName) {
        const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();

        const room = {
          id: Date.now().toString(),
          code: roomCode,
          players: [
            { id: Date.now().toString(), name: data.playerName, totalScore: 0, roundScore: 0, isHost: true }
          ],
          maxPlayers: 4,
          isGameStarted: false,
          currentRound: 1,
          maxRounds: 5,
          host: data.playerName
        };

        // ✅ Save room in localStorage
        const allRooms = JSON.parse(localStorage.getItem("mockRooms") || "{}");
        allRooms[roomCode] = room;
        localStorage.setItem("mockRooms", JSON.stringify(allRooms));

        this.trigger('roomCreated', { room });
      }

      if (event === 'joinRoom' && data?.code) {
        const allRooms = JSON.parse(localStorage.getItem("mockRooms") || "{}");
        const existingRoom = allRooms[data.code];

        if (existingRoom && existingRoom.players.length < 4) {
          const newPlayer = {
            id: Date.now().toString(),
            name: data.playerName,
            totalScore: 0,
            roundScore: 0
          };

          existingRoom.players.push(newPlayer);

          // ✅ Update localStorage (triggers `storage` event in other tabs)
          allRooms[data.code] = existingRoom;
          localStorage.setItem("mockRooms", JSON.stringify(allRooms));

          this.trigger('roomJoined', { room: existingRoom });
        } else {
          this.trigger('error', { message: 'Room not found or full' });
        }
      }

      if (event === 'startGame' && data?.code) {
        // mark room as started
        const allRooms = JSON.parse(localStorage.getItem("mockRooms") || "{}");
        if (allRooms[data.code]) {
          allRooms[data.code].isGameStarted = true;
          localStorage.setItem("mockRooms", JSON.stringify(allRooms));
        }
        this.trigger('gameStarted', { code: data.code });
      }
    }, 500);
  }

  private trigger(event: string, data?: any) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }

  connect() {
    setTimeout(() => {
      this.trigger('connect');
    }, 100);
  }

  disconnect() {
    this.trigger('disconnect');
  }
}

const socket = new MockSocketService();

export const useSocket = () => {
  const dispatch = useAppDispatch();
  const room = useAppSelector((state) => state.game.room); // ✅ access current room from redux

  useEffect(() => {
    socket.connect();

    socket.on('connect', () => {
      dispatch(setConnected(true));
    });

    socket.on('disconnect', () => {
      dispatch(setConnected(false));
    });

    socket.on('roomCreated', (data: any) => {
      dispatch(setRoom(data.room));
    });

    socket.on('roomJoined', (data: any) => {
      dispatch(setRoom(data.room));
      dispatch(updatePlayers(data.room.players));
    });

    socket.on('playersUpdated', (data: any) => {
      dispatch(updatePlayers(data.players));
    });

    socket.on('gameStarted', (data: any) => {
  if (room) {
    dispatch(setRoom({ ...room, isGameStarted: true })); // ✅ mark game started in Redux
  }
  dispatch(setGamePhase('cardDistribution'));

  // Mock role assignment
  const roles = ['raja', 'mantri', 'sipahi', 'chor'];
  const randomRole = roles[Math.floor(Math.random() * roles.length)];
  setTimeout(() => {
    dispatch(setPlayerRole(randomRole as any));
  }, 1000);
});

    socket.on('roleAssigned', (data: any) => {
      dispatch(setPlayerRole(data.role));
      setTimeout(() => {
        dispatch(setGamePhase('sipahiGuess'));
      }, 3000);
    });

    socket.on('guessTimeUpdate', (data: any) => {
      dispatch(updateGuessTime(data.timeLeft));
    });

    socket.on('roundResult', (data: any) => {
      dispatch(addRoundResult(data.result));
      dispatch(setGamePhase('roundResult'));
    });

    socket.on('error', (data: any) => {
      dispatch(setError(data.message));
      setTimeout(() => {
        dispatch(setError(null));
      }, 3000);
    });

    // ✅ Listen for localStorage changes from other tabs
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "mockRooms") {
        const allRooms = JSON.parse(localStorage.getItem("mockRooms") || "{}");

        if (room?.code && allRooms[room.code]) {
          const updatedRoom = allRooms[room.code];
          dispatch(setRoom(updatedRoom));
          dispatch(updatePlayers(updatedRoom.players));
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      socket.disconnect();
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [dispatch, room?.code]);

  const joinRoom = useCallback((code: string, playerName: string) => {
    socket.emit('joinRoom', { code, playerName });
  }, []);

  const createRoom = useCallback((playerName: string) => {
    socket.emit('createRoom', { playerName });
  }, []);

  const startGame = useCallback(() => {
    if (!room?.code) {
      console.error("⚠️ No active room found, cannot start game");
      return;
    }
    socket.emit('startGame', { code: room.code });
  }, [room?.code]);

  const makeGuess = useCallback((targetPlayerId: string) => {
    socket.emit('sipahiGuess', { targetPlayerId });
  }, []);

  return {
    joinRoom,
    createRoom,
    startGame,
    makeGuess,
  };
};
