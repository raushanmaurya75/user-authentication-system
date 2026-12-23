import axios from 'axios';

// In development Vite proxies /api to the Express server.
// In production Express serves the built app, so /api is the same origin.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api'
});

// attach the JWT to every request if we have one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }
  return config;
});

export default api;
