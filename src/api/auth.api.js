import api from './axios'

export const registerUser = (data) => api.post('/auth/register', data)
export const loginUser = (data) => api.post('/auth/login', data)
export const verifyOTP = (data) => api.post('/auth/verify-otp', data)
export const getMe = () => api.get('/auth/me')
export const forgotPasswordRequest = (data) => api.post('/auth/forgot-password', data)
export const resetPasswordRequest = (data) => api.post('/auth/reset-password', data)