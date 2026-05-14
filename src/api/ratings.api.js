import api from './axios'

export const submitRating = (jobId, data) => api.post(`/ratings/${jobId}`, data)
export const getUserRatings = (userId) => api.get(`/ratings/user/${userId}`)