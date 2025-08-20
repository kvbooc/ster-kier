import axios from 'axios';

// Replace with your actual backend URL
// For Expo development, use your computer's IP address
// You can find your IP by running: ipconfig (Windows) or ifconfig (Mac/Linux)
// For web browser testing, use localhost
// For mobile device testing, use your IP: http://192.168.0.108:3001/api
const API_BASE_URL = 'http://192.168.0.108:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      if (error.response) {
        return { success: false, message: error.response.data.message || 'Login failed' };
      }
      throw new Error('Network error. Please check your connection.');
    }
  },

  register: async (userData) => {
    try {
      console.log('Attempting registration with:', userData);
      console.log('API URL:', API_BASE_URL);
      const response = await api.post('/auth/register', userData);
      console.log('Registration response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Registration error:', error);
      if (error.response) {
        console.error('Error response:', error.response.data);
        return { success: false, message: error.response.data.message || 'Registration failed' };
      }
      console.error('Network error:', error.message);
      throw new Error('Network error. Please check your connection.');
    }
  },

  updateProfile: async (userData) => {
    try {
      const response = await api.put('/auth/profile', userData);
      return response.data;
    } catch (error) {
      if (error.response) {
        return { success: false, message: error.response.data.message || 'Profile update failed' };
      }
      throw new Error('Network error. Please check your connection.');
    }
  },

  getUserProfile: async () => {
    try {
      const response = await api.get('/auth/profile');
      return response.data;
    } catch (error) {
      if (error.response) {
        return { success: false, message: error.response.data.message || 'Failed to fetch profile' };
      }
      throw new Error('Network error. Please check your connection.');
    }
  }
};
