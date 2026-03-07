import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const authClient = axios.create({
  baseURL: `${API_BASE_URL}/auth`,
});

export const register = (data) => authClient.post('/register', data);

export const login = (data) => authClient.post('/login', data);

export const getMe = () => {
  const token = localStorage.getItem('token');
  return authClient.get('/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};