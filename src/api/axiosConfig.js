import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Add any auth headers here if needed in future
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle errors globally
    let errorMessage = 'An error occurred';

    if (error.response) {
      // Server responded with error status
      errorMessage = error.response.data?.message ||
        error.response.statusText ||
        `Error: ${error.response.status}`;
    } else if (error.request) {
      // Request made but no response
      errorMessage = 'No response from server. Please check if the backend is running.';
    } else {
      // Something else happened
      errorMessage = error.message;
    }

    toast.error(errorMessage);
    return Promise.reject(error);
  }
);

export default axiosInstance;
