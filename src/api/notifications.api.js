import api from './axios'

export const getNotifications = () => api.get('/notifications')
export const markAllRead = () => api.put('/notifications/read-all')
export const markRead = (id) => api.put(`/notifications/${id}/read`)
export const clearAll = () => api.delete('/notifications/clear')