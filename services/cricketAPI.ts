import axios, { AxiosError } from 'axios';
import { getValidAccessToken, handleInvalidTokenError } from './cricketAuthAPI';

// Cricket API Base URL
const BASE_URL = 'https://rest.cricketapi.com/rest/v4';

// API Client
const cricketAPI = axios.create({
  baseURL: BASE_URL,
});

// Request interceptor to add access token
cricketAPI.interceptors.request.use(
  async (config) => {
    try {
      const accessToken = await getValidAccessToken(true); // Use v4 by default
      config.params = {
        ...config.params,
        access_token: accessToken,
      };
      return config;
    } catch (error) {
      console.error('Failed to get access token:', error);
      return Promise.reject(error);
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle InvalidAccessToken errors
cricketAPI.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<any>) => {
    const originalRequest = error.config as any;

    // Check if error is InvalidAccessToken and retry hasn't been attempted
    if (
      error.response?.data?.error === 'InvalidAccessToken' ||
      error.response?.status === 401
    ) {
      if (!originalRequest._retry) {
        originalRequest._retry = true;

        try {
          // Re-authenticate and get new token
          const newToken = await handleInvalidTokenError(true);
          
          // Retry original request with new token
          originalRequest.params = {
            ...originalRequest.params,
            access_token: newToken,
          };
          
          return cricketAPI(originalRequest);
        } catch (retryError) {
          console.error('Failed to retry request after re-authentication:', retryError);
          return Promise.reject(retryError);
        }
      }
    }

    return Promise.reject(error);
  }
);

// Types
export interface Team {
  key: string;
  name: string;
  short_name?: string;
  logo_url?: string;
}

export interface Match {
  key: string;
  name: string;
  short_name: string;
  subtitle: string;
  format: string;
  format_str: string;
  status: string;
  status_str: string;
  status_note?: string;
  verified: boolean;
  venue: {
    name: string;
    location: string;
    country: string;
  };
  teams: {
    a: Team;
    b: Team;
  };
  date_start: string;
  date_end: string;
  date_start_ist: string;
  date_end_ist: string;
  game_state: number;
  game_state_str: string;
  domestic_international_str?: string;
  competition?: {
    key: string;
    title: string;
    abbr?: string;
  };
  season?: {
    key: string;
    name: string;
  };
}

export interface ScheduleDay {
  day: number;
  current_day: boolean;
  matches: Match[];
}

export interface ScheduleMonth {
  month: string;
  days: ScheduleDay[];
}

export interface ScheduleResponse {
  data: {
    months: ScheduleMonth[];
  };
}

export interface Board {
  key: string;
  name: string;
  country?: string;
  seasons?: Array<{
    key: string;
    name: string;
    start_date: string;
    end_date: string;
  }>;
}

export interface CoverageResponse {
  data: {
    items: Board[];
  };
}

// API Functions

/**
 * Get general cricket schedule
 * @param date - Optional date filter (YYYY-MM or YYYY-MM-DD)
 */
export const getGeneralSchedule = async (date?: string): Promise<ScheduleResponse> => {
  try {
    const params = date ? { date } : {};
    const response = await cricketAPI.get('/schedule/', { params });
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message;
    console.error('Error fetching general schedule:', errorMessage);
    throw error;
  }
};

/**
 * Get season-based schedule
 * @param seasonKey - Season key from Coverage API
 * @param date - Optional date filter (YYYY-MM or YYYY-MM-DD)
 */
export const getSeasonSchedule = async (seasonKey: string, date?: string): Promise<ScheduleResponse> => {
  try {
    const params = date ? { date } : {};
    const response = await cricketAPI.get(`/season/${seasonKey}/schedule/`, { params });
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message;
    console.error('Error fetching season schedule:', errorMessage);
    throw error;
  }
};

/**
 * Get board schedule (e.g., ICC, BCCI)
 * @param boardKey - Board key from Coverage API
 * @param date - Optional date filter (YYYY-MM or YYYY-MM-DD)
 */
export const getBoardSchedule = async (boardKey: string, date?: string): Promise<ScheduleResponse> => {
  try {
    const params = date ? { date } : {};
    const response = await cricketAPI.get(`/board/${boardKey}/schedule/`, { params });
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message;
    console.error('Error fetching board schedule:', errorMessage);
    throw error;
  }
};

/**
 * Get coverage information (boards and competitions)
 */
export const getCoverage = async (): Promise<CoverageResponse> => {
  try {
    const response = await cricketAPI.get('/coverage/');
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message;
    console.error('Error fetching coverage:', errorMessage);
    throw error;
  }
};

/**
 * Get upcoming matches (today and future)
 */
export const getUpcomingMatches = async (): Promise<Match[]> => {
  try {
    const currentDate = new Date();
    const currentMonth = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
    
    const scheduleData = await getGeneralSchedule(currentMonth);
    
    const allMatches: Match[] = [];
    
    scheduleData.data.months.forEach((month) => {
      month.days.forEach((day) => {
        allMatches.push(...day.matches);
      });
    });

    // Filter upcoming matches (not completed)
    const upcomingMatches = allMatches.filter(
      (match) => match.game_state !== 5 // game_state 5 means completed
    );

    return upcomingMatches;
  } catch (error: any) {
    console.error('Error fetching upcoming matches:', error);
    throw error;
  }
};

/**
 * Get live matches
 */
export const getLiveMatches = async (): Promise<Match[]> => {
  try {
    const currentDate = new Date();
    const currentMonth = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
    
    const scheduleData = await getGeneralSchedule(currentMonth);
    
    const allMatches: Match[] = [];
    
    scheduleData.data.months.forEach((month) => {
      month.days.forEach((day) => {
        if (day.current_day) {
          allMatches.push(...day.matches);
        }
      });
    });

    // Filter live matches (game_state 2, 3, 4)
    const liveMatches = allMatches.filter(
      (match) => [2, 3, 4].includes(match.game_state)
    );

    return liveMatches;
  } catch (error: any) {
    console.error('Error fetching live matches:', error);
    throw error;
  }
};

/**
 * Transform API match to app match format
 */
export const transformMatch = (apiMatch: Match) => {
  const startDate = new Date(apiMatch.date_start_ist || apiMatch.date_start);
  
  return {
    id: apiMatch.key,
    team1: apiMatch.teams.a.name,
    team2: apiMatch.teams.b.name,
    team1Logo: apiMatch.teams.a.logo_url,
    team2Logo: apiMatch.teams.b.logo_url,
    date: startDate.toISOString().split('T')[0],
    time: startDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    venue: `${apiMatch.venue.name}, ${apiMatch.venue.location}`,
    status: apiMatch.game_state_str?.toLowerCase() || 'upcoming',
    matchType: apiMatch.format_str,
    league: apiMatch.competition?.title || apiMatch.season?.name,
    statusNote: apiMatch.status_note,
  };
};

export default {
  getGeneralSchedule,
  getSeasonSchedule,
  getBoardSchedule,
  getCoverage,
  getUpcomingMatches,
  getLiveMatches,
  transformMatch,
};
