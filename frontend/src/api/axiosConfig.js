import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Or use VITE_API_URL env variable
});

// Add a request interceptor to inject the token from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
