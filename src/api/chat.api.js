import api from './axios'

export const getConversations = () => api.get('/chat/conversations')
export const getMessages = (jobId) => api.get(`/chat/${jobId}`)
export const sendMessage = (jobId, data) => api.post(`/chat/${jobId}`, data)