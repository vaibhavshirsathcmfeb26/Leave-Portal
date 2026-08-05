
// services/apiService.js
// Common Axios instance for frontend API calls.

import axios from 'axios';
import { getToken } from '../utils/authStorage';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Beginner-friendly helper function.
export function getAuthHeaders() {
  const token = getToken();

  return {
    headers: {
      Authorization: `Bearer ${token}` // token share frountend to backend
    }
  };
}

export default api;
