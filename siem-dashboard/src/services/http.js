import axios from 'axios';

export const http = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 15000,
});

http.interceptors.response.use(
  (res) => res,
  (error) => {
    // Standardize network errors a bit
    if (!error.response) {
      return Promise.reject(new Error('Network error: backend unreachable'));
    }
    return Promise.reject(error);
  }
);

