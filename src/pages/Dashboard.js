// src/pages/Dashboard.js
// This is a smart dashboard that shows different content
// depending on whether the user is a client or a worker.

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import ClientDashboard from '../components/ClientDashboard'
import WorkerDashboard from '../components/WorkerDashboard'

export default function Dashboard() {
  const { user } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) navigate('/login')
  }, [user])

  if (!user) return null

  // Show different dashboard based on role
  if (user.role === 'worker') return <WorkerDashboard />
  return <ClientDashboard />
}