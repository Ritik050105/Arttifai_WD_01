import axios from 'axios';

const instance = axios.create({
  baseURL: '/api', // This will be proxied to http://localhost:5000/api
  timeout: 10000,
});

// Add interceptors for auth tokens
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;