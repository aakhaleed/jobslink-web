// src/App.jsx
// This is the main router for JobsLink web app.
// It decides which page to show based on the URL.

import { Routes, Route, Navigate } from 'react-router-dom'
import useAuthStore from './store/authStore'

// Pages (we'll create these next)
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import PostJob from './pages/PostJob'
import JobDetail from './pages/JobDetail'
import Workers from './pages/Workers'
import Chat from './pages/Chat'
import Wallet from './pages/Wallet'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import OngoingJobs from './pages/OngoingJobs'
import CompletedJobs from './pages/CompletedJobs'
import QuickMatch from './pages/QuickMatch'
import WorkerSetup from './pages/WorkerSetup'
import WorkerPublicProfile from './pages/WorkerProfile' 
import HireRequest from './pages/HireRequest'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

// Protected route — redirects to login if not authenticated
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected pages — must be logged in */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
      <Route path="/jobs/post" element={<ProtectedRoute><PostJob /></ProtectedRoute>} />
      <Route path="/jobs/:id" element={<ProtectedRoute><JobDetail /></ProtectedRoute>} />
      <Route path="/workers" element={<ProtectedRoute><Workers /></ProtectedRoute>} />
      <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
      <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/ongoing" element={<ProtectedRoute><OngoingJobs /></ProtectedRoute>} />
      <Route path="/completed" element={<ProtectedRoute><CompletedJobs /></ProtectedRoute>} />
      <Route path="/quick-match/:jobId" element={<ProtectedRoute><QuickMatch /></ProtectedRoute>} />
      <Route path="/setup-profile" element={<ProtectedRoute><WorkerSetup /></ProtectedRoute>} />
      <Route path="/worker/:workerId" element={<ProtectedRoute><WorkerPublicProfile /></ProtectedRoute>} />
      <Route path="/worker/:workerId/job/:jobId" element={<ProtectedRoute><WorkerPublicProfile /></ProtectedRoute>} />
      <Route path="/hire-request/:jobId" element={<ProtectedRoute><HireRequest /></ProtectedRoute>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
    </Routes>
  )
}