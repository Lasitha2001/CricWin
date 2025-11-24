import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
  role?: 'user' | 'admin';
}

interface UserResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
}

export const authAPI = {
  /**
   * Login user with username and password
   */
  login: async (username: string, password: string): Promise<LoginResponse> => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/login`,
        {
          username,
          password,
          expiresInMins: 30,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true,
        }
      );
      
      return response.data;
    } catch (error: any) {
      if (error.response) {
        throw new Error(error.response.data.message || 'Login failed');
      }
      throw new Error('Network error. Please try again.');
    }
  },

  /**
   * Get current authenticated user
   */
  getCurrentUser: async (token: string): Promise<UserResponse> => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/auth/me`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );
      
      return response.data;
    } catch (error: any) {
      if (error.response) {
        throw new Error(error.response.data.message || 'Failed to fetch user');
      }
      throw new Error('Network error. Please try again.');
    }
  },

  /**
   * Refresh authentication token
   */
  refreshToken: async (refreshToken: string): Promise<RefreshResponse> => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/refresh`,
        {
          refreshToken,
          expiresInMins: 30,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true,
        }
      );
      
      return response.data;
    } catch (error: any) {
      if (error.response) {
        throw new Error(error.response.data.message || 'Token refresh failed');
      }
      throw new Error('Network error. Please try again.');
    }
  },
};
