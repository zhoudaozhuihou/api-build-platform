import axios from 'axios';
import { modeConfig } from './modeConfig';

// Create axios instance with default configuration
const httpClient = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
httpClient.interceptors.request.use(
  (config) => {
    // Add base URL based on mode
    if (modeConfig.isMockMode) {
      config.baseURL = modeConfig.mockApiUrl || 'http://localhost:3002';
    } else {
      config.baseURL = modeConfig.apiUrl || process.env.VITE_API_URL || 'http://localhost:8080';
    }

    // Add authentication token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in development mode
    if (process.env.NODE_ENV === 'development') {
      console.log('🚀 API Request:', {
        method: config.method?.toUpperCase(),
        url: `${config.baseURL}${config.url}`,
        data: config.data,
        params: config.params
      });
    }

    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
httpClient.interceptors.response.use(
  (response) => {
    // Log response in development mode
    if (process.env.NODE_ENV === 'development') {
      console.log('✅ API Response:', {
        status: response.status,
        url: response.config.url,
        data: response.data
      });
    }

    return response;
  },
  (error) => {
    // Handle common error scenarios
    if (error.response) {
      const { status, data } = error.response;
      
      // Handle authentication errors
      if (status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = '/login';
        return Promise.reject(new Error('Authentication required'));
      }
      
      // Handle authorization errors
      if (status === 403) {
        return Promise.reject(new Error('Access denied'));
      }
      
      // Handle not found errors
      if (status === 404) {
        return Promise.reject(new Error('Resource not found'));
      }
      
      // Handle server errors
      if (status >= 500) {
        return Promise.reject(new Error('Server error occurred'));
      }
      
      // Handle other client errors
      const errorMessage = data?.message || data?.error || `Request failed with status ${status}`;
      return Promise.reject(new Error(errorMessage));
    }
    
    // Handle network errors
    if (error.request) {
      return Promise.reject(new Error('Network error - please check your connection'));
    }
    
    // Handle other errors
    return Promise.reject(error);
  }
);

export { httpClient };
export default httpClient;