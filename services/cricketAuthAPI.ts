import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Cricket API Authentication Configuration
const AUTH_URL_V2 = 'https://rest.cricketapi.com/rest/v2/auth/';
const AUTH_URL_V4 = 'https://rest.cricketapi.com/rest/v4/auth/';

// Storage key for access token
const ACCESS_TOKEN_KEY = 'cricket_api_access_token';
const TOKEN_EXPIRY_KEY = 'cricket_api_token_expiry';

interface AuthConfig {
  accessKey: string;
  secretKey: string;
  appId: string;
  deviceId: string;
}

interface AuthResponse {
  auth: {
    access_token: string;
    expires: string;
  };
}

// Get config from environment or fallback values
const getAuthConfig = (): AuthConfig => {
  return {
    accessKey: process.env.ACCESSKEY || '994bad400b86ea22b4e7d3c9004b2b9d',
    secretKey: process.env.SECRETKEY || '3362ff96575a3dc698f8854791a8da7d',
    appId: process.env.APPID || 'Cricket2001',
    deviceId: process.env.DEVICEID || '001',
  };
};

/**
 * Authenticate with Cricket API v2 (Metric Group 100 & 100B)
 */
export const authenticateV2 = async (): Promise<string> => {
  try {
    const config = getAuthConfig();
    
    const formData = new URLSearchParams();
    formData.append('access_key', config.accessKey);
    formData.append('secret_key', config.secretKey);
    formData.append('app_id', config.appId);
    formData.append('device_id', config.deviceId);

    const response = await axios.post<AuthResponse>(AUTH_URL_V2, formData.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    const { access_token, expires } = response.data.auth;
    
    // Store token and expiry
    await AsyncStorage.setItem(ACCESS_TOKEN_KEY, access_token);
    await AsyncStorage.setItem(TOKEN_EXPIRY_KEY, expires);

    console.log('Cricket API v2 authenticated successfully');
    console.log('Token expires at:', new Date(parseInt(expires) * 1000).toISOString());
    
    return access_token;
  } catch (error: any) {
    console.error('Cricket API v2 authentication failed:', error.response?.data || error.message);
    throw new Error('Failed to authenticate with Cricket API v2');
  }
};

/**
 * Authenticate with Cricket API v4 (Metric Group 101)
 */
export const authenticateV4 = async (): Promise<string> => {
  try {
    const config = getAuthConfig();
    
    const formData = new URLSearchParams();
    formData.append('access_key', config.accessKey);
    formData.append('secret_key', config.secretKey);
    formData.append('app_id', config.appId);
    formData.append('device_id', config.deviceId);

    const response = await axios.post<AuthResponse>(AUTH_URL_V4, formData.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    const { access_token, expires } = response.data.auth;
    
    // Store token and expiry
    await AsyncStorage.setItem(ACCESS_TOKEN_KEY, access_token);
    await AsyncStorage.setItem(TOKEN_EXPIRY_KEY, expires);

    console.log('Cricket API v4 authenticated successfully');
    console.log('Token expires at:', new Date(parseInt(expires) * 1000).toISOString());
    
    return access_token;
  } catch (error: any) {
    console.error('Cricket API v4 authentication failed:', error.response?.data || error.message);
    throw new Error('Failed to authenticate with Cricket API v4');
  }
};

/**
 * Check if the current access token is valid (not expired)
 */
export const isTokenValid = async (): Promise<boolean> => {
  try {
    const token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
    const expiry = await AsyncStorage.getItem(TOKEN_EXPIRY_KEY);

    if (!token || !expiry) {
      return false;
    }

    const expiryTimestamp = parseInt(expiry) * 1000; // Convert to milliseconds
    const currentTimestamp = Date.now();

    // Consider token invalid if it expires in less than 1 hour
    const bufferTime = 60 * 60 * 1000; // 1 hour in milliseconds
    
    return currentTimestamp < (expiryTimestamp - bufferTime);
  } catch (error) {
    console.error('Error checking token validity:', error);
    return false;
  }
};

/**
 * Get valid access token (fetch from storage or re-authenticate)
 */
export const getValidAccessToken = async (useV4: boolean = true): Promise<string> => {
  try {
    // Check if stored token is still valid
    const isValid = await isTokenValid();
    
    if (isValid) {
      const token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
      if (token) {
        console.log('Using cached Cricket API access token');
        return token;
      }
    }

    // Token is expired or doesn't exist, re-authenticate
    console.log('Access token expired or missing, re-authenticating...');
    return useV4 ? await authenticateV4() : await authenticateV2();
  } catch (error: any) {
    console.error('Error getting valid access token:', error);
    throw error;
  }
};

/**
 * Clear stored access token (for logout or error scenarios)
 */
export const clearAccessToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(ACCESS_TOKEN_KEY);
    await AsyncStorage.removeItem(TOKEN_EXPIRY_KEY);
    console.log('Cricket API access token cleared');
  } catch (error) {
    console.error('Error clearing access token:', error);
  }
};

/**
 * Handle InvalidAccessToken error by re-authenticating
 */
export const handleInvalidTokenError = async (useV4: boolean = true): Promise<string> => {
  console.log('Handling InvalidAccessToken error, re-authenticating...');
  await clearAccessToken();
  return useV4 ? await authenticateV4() : await authenticateV2();
};

export default {
  authenticateV2,
  authenticateV4,
  isTokenValid,
  getValidAccessToken,
  clearAccessToken,
  handleInvalidTokenError,
};
