import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Team {
  id: number;
  name: string;
  ranking: number;
  wins: number;
  losses: number;
  draws?: number;
  logo?: string;
  country: string;
}

interface TeamsState {
  teams: Team[];
  favouriteTeams: number[];
  selectedTeam: Team | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: TeamsState = {
  teams: [
    { id: 1, name: 'India', ranking: 1, wins: 45, losses: 12, country: 'India' },
    { id: 2, name: 'Australia', ranking: 2, wins: 42, losses: 15, country: 'Australia' },
    { id: 3, name: 'England', ranking: 3, wins: 38, losses: 18, country: 'England' },
    { id: 4, name: 'Pakistan', ranking: 4, wins: 35, losses: 20, country: 'Pakistan' },
    { id: 5, name: 'South Africa', ranking: 5, wins: 32, losses: 22, country: 'South Africa' },
    { id: 6, name: 'New Zealand', ranking: 6, wins: 30, losses: 24, country: 'New Zealand' },
    { id: 7, name: 'West Indies', ranking: 7, wins: 28, losses: 26, country: 'West Indies' },
    { id: 8, name: 'Sri Lanka', ranking: 8, wins: 25, losses: 28, country: 'Sri Lanka' },
  ],
  favouriteTeams: [],
  selectedTeam: null,
  isLoading: false,
  error: null,
};

const teamsSlice = createSlice({
  name: 'teams',
  initialState,
  reducers: {
    addFavouriteTeam: (state, action: PayloadAction<number>) => {
      if (!state.favouriteTeams.includes(action.payload)) {
        state.favouriteTeams.push(action.payload);
      }
    },
    removeFavouriteTeam: (state, action: PayloadAction<number>) => {
      state.favouriteTeams = state.favouriteTeams.filter(id => id !== action.payload);
    },
    setSelectedTeam: (state, action: PayloadAction<Team | null>) => {
      state.selectedTeam = action.payload;
    },
    updateTeamStats: (state, action: PayloadAction<{ teamId: number; wins?: number; losses?: number; draws?: number }>) => {
      const team = state.teams.find(t => t.id === action.payload.teamId);
      if (team) {
        if (action.payload.wins !== undefined) team.wins = action.payload.wins;
        if (action.payload.losses !== undefined) team.losses = action.payload.losses;
        if (action.payload.draws !== undefined) team.draws = action.payload.draws;
      }
    },
    updateTeamRanking: (state, action: PayloadAction<{ teamId: number; ranking: number }>) => {
      const team = state.teams.find(t => t.id === action.payload.teamId);
      if (team) {
        team.ranking = action.payload.ranking;
      }
    },
    setTeams: (state, action: PayloadAction<Team[]>) => {
      state.teams = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  addFavouriteTeam,
  removeFavouriteTeam,
  setSelectedTeam,
  updateTeamStats,
  updateTeamRanking,
  setTeams,
  clearError,
} = teamsSlice.actions;

export default teamsSlice.reducer;
