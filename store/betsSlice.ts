import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

interface Bet {
  id: string;
  matchId: number;
  userId: number;
  team: string;
  amount: number;
  odds: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost' | 'cancelled';
  placedAt: string;
  settledAt?: string;
  matchDetails?: {
    team1: string;
    team2: string;
    date: string;
  };
}

interface BetsState {
  bets: Bet[];
  activeBets: Bet[];
  settledBets: Bet[];
  selectedBet: Bet | null;
  totalBets: number;
  totalWon: number;
  totalLost: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: BetsState = {
  bets: [],
  activeBets: [],
  settledBets: [],
  selectedBet: null,
  totalBets: 0,
  totalWon: 0,
  totalLost: 0,
  isLoading: false,
  error: null,
};

// Async thunks
export const placeBet = createAsyncThunk(
  'bets/place',
  async (
    betData: {
      matchId: number;
      team: string;
      amount: number;
      odds: number;
      matchDetails: { team1: string; team2: string; date: string };
    },
    { getState, rejectWithValue }
  ) => {
    try {
      // TODO: Replace with actual API call
      const state = getState() as any;
      const userId = state.auth.userId;

      const newBet: Bet = {
        id: `bet_${Date.now()}`,
        matchId: betData.matchId,
        userId,
        team: betData.team,
        amount: betData.amount,
        odds: betData.odds,
        potentialWin: betData.amount * betData.odds,
        status: 'pending',
        placedAt: new Date().toISOString(),
        matchDetails: betData.matchDetails,
      };

      // TODO: Save to database
      return newBet;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to place bet');
    }
  }
);

export const fetchUserBets = createAsyncThunk(
  'bets/fetchUser',
  async (userId: number, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API/database call
      const emptyBets: Bet[] = [];
      return emptyBets;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch bets');
    }
  }
);

export const settleBet = createAsyncThunk(
  'bets/settle',
  async (
    { betId, status }: { betId: string; status: 'won' | 'lost' },
    { rejectWithValue }
  ) => {
    try {
      // TODO: Replace with actual API call
      return { betId, status, settledAt: new Date().toISOString() };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to settle bet');
    }
  }
);

const betsSlice = createSlice({
  name: 'bets',
  initialState,
  reducers: {
    setSelectedBet: (state, action: PayloadAction<Bet | null>) => {
      state.selectedBet = action.payload;
    },
    cancelBet: (state, action: PayloadAction<string>) => {
      const bet = state.bets.find(b => b.id === action.payload);
      if (bet && bet.status === 'pending') {
        bet.status = 'cancelled';
        state.activeBets = state.activeBets.filter(b => b.id !== action.payload);
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Place bet
    builder
      .addCase(placeBet.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(placeBet.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bets.unshift(action.payload);
        state.activeBets.unshift(action.payload);
        state.totalBets += 1;
      })
      .addCase(placeBet.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch user bets
    builder
      .addCase(fetchUserBets.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchUserBets.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bets = action.payload;
        state.activeBets = action.payload.filter(b => b.status === 'pending');
        state.settledBets = action.payload.filter(b => b.status === 'won' || b.status === 'lost');
        state.totalBets = action.payload.length;
        state.totalWon = action.payload.filter(b => b.status === 'won').length;
        state.totalLost = action.payload.filter(b => b.status === 'lost').length;
      })
      .addCase(fetchUserBets.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Settle bet
    builder
      .addCase(settleBet.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(settleBet.fulfilled, (state, action) => {
        state.isLoading = false;
        const bet = state.bets.find(b => b.id === action.payload.betId);
        if (bet) {
          bet.status = action.payload.status;
          bet.settledAt = action.payload.settledAt;
          state.activeBets = state.activeBets.filter(b => b.id !== action.payload.betId);
          state.settledBets.push(bet);
          if (action.payload.status === 'won') {
            state.totalWon += 1;
          } else {
            state.totalLost += 1;
          }
        }
      })
      .addCase(settleBet.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedBet, cancelBet, clearError } = betsSlice.actions;
export default betsSlice.reducer;
