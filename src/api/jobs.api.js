import api from './axios'

export const getAllJobs = (params) => api.get('/jobs', { params })
export const getJob = (id) => api.get(`/jobs/${id}`)
export const getMyJobs = () => api.get('/jobs/client/my-jobs')
export const postJob = (data) => api.post('/jobs', data)
export const updateJob = (id, data) => api.put(`/jobs/${id}`, data)
export const deleteJob = (id) => api.delete(`/jobs/${id}`)
export const assignWorker = (jobId, bidId) => api.put(`/jobs/${jobId}/assign/${bidId}`)
export const markJobComplete = (id) => api.put(`/jobs/${id}/complete`)
export const getOngoingJobs = () => api.get('/jobs/client/my-jobs')
export const getQuickMatch = (jobId) => api.get(`/jobs/quick-match/${jobId}`)
export const quickMatchHire = (jobId, workerId) => api.post(`/jobs/${jobId}/hire/${workerId}`)
export const getMatchedWorkers = (jobId, page = 1) =>
  api.get(`/jobs/${jobId}/matched-workers?page=${page}`)
export const respondToHire = (jobId, action) => api.put(`/jobs/${jobId}/respond-hire`, { action })