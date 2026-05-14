// src/api/axios.js
// This is the connection between your frontend and backend.
// Every API call goes through here.

import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const auth = JSON.parse(localStorage.getItem('jobslink-auth') || '{}')
  const token = auth?.state?.token

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Handle expired token globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('jobslink-auth')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api