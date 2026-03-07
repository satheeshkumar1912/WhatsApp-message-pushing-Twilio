import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const messageClient = axios.create({
  baseURL: `${API_BASE_URL}/messages`,
});

messageClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const sendMessage = (to, message) =>
  messageClient.post('/send', { to, message });

export const getMessages = () => messageClient.get('/');