import api from './axios'

export const getWallet = () => api.get('/wallet')
export const fundWallet = (data) => api.post('/wallet/fund', data)
export const fundEscrow = (jobId) => api.post(`/wallet/escrow/${jobId}`)
export const releasePayment = (jobId) => api.post(`/wallet/release/${jobId}`)
export const getTransactions = () => api.get('/wallet/transactions')
export const updateBankDetails = (data) => api.put('/wallet/bank', data)
export const requestWithdrawal = (data) => api.post('/wallet/withdraw', data)