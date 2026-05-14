// src/pages/Dashboard.js
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import { getMyJobs } from '../api/jobs.api'
import { getWallet } from '../api/wallet.api'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const { user } = useAuthStore()
  const [jobs, setJobs] = useState([])
  const [wallet, setWallet] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [jobsRes, walletRes] = await Promise.all([
        getMyJobs(),
        getWallet()
      ])
      setJobs(jobsRes.data.data.jobs || [])
      setWallet(walletRes.data.data.wallet)
    } catch (err) {
      toast.error('Could not load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const activeJobs = jobs.filter(j => ['open', 'assigned', 'in_progress'].includes(j.status))
  const completedJobs = jobs.filter(j => j.status === 'completed')
  const totalBids = jobs.reduce((sum, j) => sum + (j.bids?.length || 0), 0)

  const urgencyColors = {
    emergency: { bg: '#FCEBEB', color: '#791F1F', label: '🔴 Emergency' },
    same_day: { bg: '#FAEEDA', color: '#633806', label: '🟡 Same day' },
    scheduled: { bg: '#E1F5EE', color: '#085041', label: '🟢 Scheduled' }
  }

  const statusColors = {
    open: { bg: '#E6F1FB', color: '#0C447C' },
    assigned: { bg: '#FAEEDA', color: '#633806' },
    in_progress: { bg: '#E1F5EE', color: '#085041' },
    completed: { bg: '#F1EFE8', color: '#444' },
    cancelled: { bg: '#FCEBEB', color: '#791F1F' }
  }

  if (loading) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
        Loading your dashboard...
      </div>
    </Layout>
  )

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem' }}>

        {/* HEADER */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '3px' }}>
            {getGreeting()}, {user?.full_name?.split(' ')[0]} 👋
          </div>
          <div style={{ fontSize: '13px', color: '#888' }}>
            Here's what's happening on JobsLink today
          </div>
        </div>

        {/* STATS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px',
          marginBottom: '1.5rem'
        }}>
          {[
            { label: 'Active jobs', value: activeJobs.length, change: 'In progress' },
            { label: 'Wallet balance', value: `₦${Number(wallet?.available_balance || 0).toLocaleString()}`, change: 'Available' },
            { label: 'Bids received', value: totalBids, change: 'Total bids' },
            { label: 'Completed', value: completedJobs.length, change: 'All time' }
          ].map((stat, i) => (
            <div key={i} style={{
              background: '#fff',
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: '12px',
              padding: '1rem 1.2rem'
            }}>
              <div style={{ fontSize: '11px', color: '#888', marginBottom: '6px' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: '700', letterSpacing: '-0.5px' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '11px', color: '#0F6E56', marginTop: '3px' }}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* ESCROW BANNER */}
        <div style={{
          background: '#f0faf6',
          border: '1px solid #E1F5EE',
          borderRadius: '12px',
          padding: '0.9rem 1.2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '1.5rem',
          fontSize: '13px',
          color: '#085041'
        }}>
          🔒 <div><strong>Your money is always protected.</strong> JobsLink holds payment in escrow until you confirm the job is done.</div>
        </div>

        {/* ACTIVE JOBS */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem'
        }}>
          <div style={{ fontSize: '14px', fontWeight: '600' }}>
            Your active jobs
          </div>
          <Link to="/jobs/post" style={{
            fontSize: '12px',
            color: '#fff',
            background: '#0F6E56',
            padding: '6px 14px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '600'
          }}>
            + Post a job
          </Link>
        </div>

        {activeJobs.length === 0 ? (
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px',
            padding: '3rem',
            textAlign: 'center',
            color: '#888'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>💼</div>
            <div style={{ fontSize: '14px', marginBottom: '1rem' }}>
              No active jobs yet
            </div>
            <Link to="/jobs/post" style={{
              background: '#0F6E56',
              color: '#fff',
              padding: '8px 20px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: '600'
            }}>
              Post your first job
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            marginBottom: '1.5rem'
          }}>
            {activeJobs.slice(0, 6).map(job => {
              const urgency = urgencyColors[job.urgency] || urgencyColors.scheduled
              const status = statusColors[job.status] || statusColors.open
              return (
                <Link
                  key={job.id}
                  to={`/jobs/${job.id}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div style={{
                    background: '#fff',
                    border: '1px solid rgba(0,0,0,0.08)',
                    borderRadius: '12px',
                    padding: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '6px'
                    }}>
                      <div style={{ fontSize: '13px', fontWeight: '600', flex: 1, marginRight: '8px' }}>
                        {job.title}
                      </div>
                      <span style={{
                        fontSize: '10px',
                        fontWeight: '600',
                        padding: '2px 7px',
                        borderRadius: '100px',
                        background: urgency.bg,
                        color: urgency.color,
                        whiteSpace: 'nowrap'
                      }}>
                        {urgency.label}
                      </span>
                    </div>
                    <div style={{ fontSize: '11px', color: '#888', marginBottom: '8px' }}>
                      {job.category?.replace('_', ' ')}
                    </div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div style={{ display: 'flex', gap: '8px', fontSize: '11px', color: '#888' }}>
                        <span>📍 {job.state}</span>
                        <span>💬 {job.bids?.length || 0} bids</span>
                      </div>
                      <span style={{
                        fontSize: '10px',
                        padding: '2px 7px',
                        borderRadius: '100px',
                        background: status.bg,
                        color: status.color,
                        fontWeight: '600'
                      }}>
                        {job.status}
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {/* QUICK ACTIONS */}
        <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
          Quick actions
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {[
            { label: 'Post a job', icon: '➕', path: '/jobs/post', color: '#0F6E56' },
            { label: 'Find workers', icon: '👷', path: '/workers', color: '#185FA5' },
            { label: 'My messages', icon: '💬', path: '/chat', color: '#854F0B' },
            { label: 'My wallet', icon: '💰', path: '/wallet', color: '#3B6D11' }
          ].map((action, i) => (
            <Link key={i} to={action.path} style={{ textDecoration: 'none' }}>
              <div style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px',
                padding: '1.2rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{action.icon}</div>
                <div style={{ fontSize: '12px', fontWeight: '600', color: action.color }}>
                  {action.label}
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </Layout>
  )
}