import api from './axios'

export const getAllJobs = (params) => api.get('/jobs', { params })
export const getJob = (id) => api.get(`/jobs/${id}`)
export const getMyJobs = () => api.get('/jobs/client/my-jobs')
export const postJob = (data) => api.post('/jobs', data)
export const updateJob = (id, data) => api.put(`/jobs/${id}`, data)
export const deleteJob = (id) => api.delete(`/jobs/${id}`)
export const assignWorker = (jobId, bidId) => api.put(`/jobs/${jobId}/assign/${bidId}`)