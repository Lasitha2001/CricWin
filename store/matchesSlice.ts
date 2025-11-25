import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getUpcomingMatches, getLiveMatches, transformMatch, Match as APIMatch } from '../services/cricketAPI';

interface Match {
  id: string;
  team1: string;
  team2: string;
  team1Logo?: string;
  team2Logo?: string;
  date: string;
  time: string;
  venue: string;
  status: string;
  matchType?: string;
  league?: string;
  statusNote?: string;
}

interface MatchesState {
  matches: Match[];
  liveMatches: Match[];
  upcomingMatches: Match[];
  completedMatches: Match[];
  selectedMatch: Match | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: MatchesState = {
  matches: [],
  liveMatches: [],
  upcomingMatches: [],
  completedMatches: [],
  selectedMatch: null,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchMatches = createAsyncThunk(
  'matches/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      // Fetch from Cricket API
      const apiMatches = await getUpcomingMatches();
      const transformedMatches = apiMatches.map(transformMatch);
      return transformedMatches;
    } catch (error: any) {
      console.error('Error in fetchMatches:', error);
      // Fallback to mock data if API fails
      const mockMatches: Match[] = [
        {
          id: '1',
          team1: 'India',
          team2: 'Australia',
          date: '2025-11-26',
          time: '14:00',
          venue: 'Melbourne Cricket Ground',
          status: 'upcoming',
          matchType: 'ODI',
          league: 'ICC World Cup',
        },
        {
          id: '2',
          team1: 'England',
          team2: 'Pakistan',
          date: '2025-11-27',
          time: '18:30',
          venue: 'Lords Cricket Ground',
          status: 'upcoming',
          matchType: 'Test',
          league: 'Test Series',
        },
        {
          id: '3',
          team1: 'South Africa',
          team2: 'New Zealand',
          date: '2025-11-25',
          time: '10:00',
          venue: 'Cape Town Stadium',
          status: 'live',
          matchType: 'T20',
          league: 'T20 Series',
        },
      ];
      return mockMatches;
    }
  }
);

export const fetchLiveMatches = createAsyncThunk(
  'matches/fetchLive',
  async (_, { rejectWithValue }) => {
    try {
      const apiMatches = await getLiveMatches();
      const transformedMatches = apiMatches.map(transformMatch);
      return transformedMatches;
    } catch (error: any) {
      console.error('Error in fetchLiveMatches:', error);
      return rejectWithValue(error.message || 'Failed to fetch live matches');
    }
  }
);

export const fetchMatchById = createAsyncThunk(
  'matches/fetchById',
  async (matchId: string, { rejectWithValue }) => {
    try {
      // TODO: Implement match details API call
      return null;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch match');
    }
  }
);

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {
    setSelectedMatch: (state, action: PayloadAction<Match | null>) => {
      state.selectedMatch = action.payload;
    },
    updateMatchStatus: (state, action: PayloadAction<{ matchId: string; status: string }>) => {
      const match = state.matches.find(m => m.id === action.payload.matchId);
      if (match) {
        match.status = action.payload.status;
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch all matches
    builder
      .addCase(fetchMatches.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.isLoading = false;
        state.matches = action.payload;
        state.liveMatches = action.payload.filter(m => m.status.toLowerCase().includes('live') || m.status.toLowerCase().includes('in progress'));
        state.upcomingMatches = action.payload.filter(m => m.status.toLowerCase().includes('upcoming') || m.status.toLowerCase().includes('scheduled'));
        state.completedMatches = action.payload.filter(m => m.status.toLowerCase().includes('completed') || m.status.toLowerCase().includes('finished'));
      })
      .addCase(fetchMatches.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch match by ID
    builder
      .addCase(fetchMatchById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMatchById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedMatch = action.payload;
      })
      .addCase(fetchMatchById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch live matches
    builder
      .addCase(fetchLiveMatches.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchLiveMatches.fulfilled, (state, action) => {
        state.isLoading = false;
        state.liveMatches = action.payload;
      })
      .addCase(fetchLiveMatches.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedMatch, updateMatchStatus, clearError } = matchesSlice.actions;
export default matchesSlice.reducer;
