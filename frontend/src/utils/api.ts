// API Configuration
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const getApiUrl = () => API_URL;

export const getAuthHeaders = (token?: string) => {
  const authToken = token || localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(authToken && { Authorization: `Bearer ${authToken}` })
  };
};

export const getFormDataHeaders = (token?: string) => {
  const authToken = token || localStorage.getItem('token');
  return {
    'Content-Type': 'multipart/form-data',
    ...(authToken && { Authorization: `Bearer ${authToken}` })
  };
};
