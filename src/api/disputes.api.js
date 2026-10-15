import api from './axios'

export const raiseDispute = (data) => api.post('/disputes', data)
export const getMyDisputes = () => api.get('/disputes/mine')