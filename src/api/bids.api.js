import api from './axios'

export const placeBid = (jobId, data) => api.post(`/bids/${jobId}`, data)
export const getJobBids = (jobId) => api.get(`/bids/job/${jobId}`)
export const getMyBids = () => api.get('/bids/my-bids')
export const updateBid = (bidId, data) => api.put(`/bids/${bidId}`, data)
export const withdrawBid = (bidId) => api.delete(`/bids/${bidId}`)