import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Add token to all requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const authAPI = {
  signup: (data) => API.post('/auth/signup', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile')
};

// Consultation API calls
export const consultationAPI = {
  create: (data) => API.post('/consultations', data),
  getAll: () => API.get('/consultations'),
  getById: (id) => API.get(`/consultations/${id}`),
  update: (id, data) => API.put(`/consultations/${id}`, data),
  delete: (id) => API.delete(`/consultations/${id}`),
  getStats: () => API.get('/consultations/stats')
};

// Recording API calls
export const recordingAPI = {
  create: (data) => API.post('/recordings', data),
  getAll: () => API.get('/recordings'),
  getById: (id) => API.get(`/recordings/${id}`),
  update: (id, data) => API.put(`/recordings/${id}`, data),
  delete: (id) => API.delete(`/recordings/${id}`)
};

export default API;
