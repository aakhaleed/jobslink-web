import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import { getMyJobs } from '../api/jobs.api'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { FiBriefcase, FiMessageSquare, FiClock, FiMapPin } from 'react-icons/fi'

export default function OngoingJobs() {
  const { user } = useAuthStore()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchJobs() }, [])

  const fetchJobs = async () => {
    try {
      let res
      if (user.role === 'client') {
        res = await getMyJobs()
        const all = res.data.data.jobs || []
        setJobs(all.filter(j =>
          ['assigned', 'in_progress', 'awaiting_confirmation'].includes(j.status)
        ))
      } else {
        res = await api.get('/bids/my-bids')
        const bids = res.data.data.bids || []
        setJobs(bids
          .filter(b => ['assigned', 'in_progress', 'awaiting_confirmation'].includes(b.job?.status))
          .map(b => b.job)
        )
      }
    } catch (err) {
      toast.error('Could not load ongoing jobs')
    } finally {
      setLoading(false)
    }
  }

  const statusStyles = {
    assigned: { bg: '#FAEEDA', color: '#633806', label: 'Assigned — fund escrow' },
    in_progress: { bg: '#E1F5EE', color: '#085041', label: 'In progress' },
    awaiting_confirmation: { bg: '#E6F1FB', color: '#0C447C', label: 'Awaiting your confirmation' }
  }

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '3px' }}>
          Ongoing jobs
        </div>
        <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>
          Jobs currently in progress
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', color: '#888', padding: '3rem' }}>
            Loading...
          </div>
        ) : jobs.length === 0 ? (
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '14px', padding: '4rem',
            textAlign: 'center', color: '#888'
          }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#f7f8f6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
              <FiBriefcase size={24} color="#ddd" />
            </div>
            <div style={{ fontSize: '14px', marginBottom: '4px' }}>No ongoing jobs</div>
            <div style={{ fontSize: '12px', color: '#aaa' }}>
              Jobs you are currently working on will appear here
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {jobs.map(job => {
              const status = statusStyles[job.status] || statusStyles.in_progress
              return (
                <div key={job.id} style={{
                  background: '#fff',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: '14px', padding: '1.3rem'
                }}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'flex-start', marginBottom: '1rem'
                  }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px' }}>
                        {job.title}
                      </div>
                      <div style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>
                        {job.category?.replace('_', ' ')}
                      </div>
                      <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#888' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <FiMapPin size={11} /> {job.state}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <FiClock size={11} />
                          {new Date(job.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '16px', fontWeight: '700', color: '#0F6E56', marginBottom: '6px' }}>
                        ₦{Number(job.final_price || 0).toLocaleString()}
                      </div>
                      <span style={{
                        fontSize: '11px', fontWeight: '600',
                        padding: '3px 10px', borderRadius: '100px',
                        background: status.bg, color: status.color
                      }}>
                        {status.label}
                      </span>
                    </div>
                  </div>

                  {/* JOB DESCRIPTION */}
                  <div style={{
                    fontSize: '13px', color: '#555',
                    lineHeight: '1.6', marginBottom: '1rem',
                    padding: '0.8rem', background: '#f7f8f6',
                    borderRadius: '8px'
                  }}>
                    {job.description}
                  </div>

                  {/* WORKER INFO — shown to client */}
                  {user.role === 'client' && job.worker && (
                    <div style={{
                      display: 'flex', alignItems: 'center',
                      gap: '10px', padding: '0.8rem',
                      background: '#f0faf6',
                      border: '1px solid #E1F5EE',
                      borderRadius: '10px', marginBottom: '1rem'
                    }}>
                      <div style={{
                        width: '36px', height: '36px',
                        borderRadius: '50%', background: '#0F6E56',
                        color: '#fff', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        fontSize: '13px', fontWeight: '700'
                      }}>
                        {job.worker?.full_name?.charAt(0)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '13px', fontWeight: '600' }}>
                          {job.worker?.full_name}
                        </div>
                        <div style={{ fontSize: '11px', color: '#888' }}>
                          Assigned worker
                        </div>
                      </div>
                      <Link
                        to="/chat"
                        style={{
                          display: 'flex', alignItems: 'center',
                          gap: '5px', padding: '6px 14px',
                          borderRadius: '8px', background: '#0F6E56',
                          color: '#fff', textDecoration: 'none',
                          fontSize: '12px', fontWeight: '600'
                        }}
                      >
                        <FiMessageSquare size={13} />
                        Chat
                      </Link>
                    </div>
                  )}

                  {/* CLIENT INFO — shown to worker */}
                  {user.role === 'worker' && job.client && (
                    <div style={{
                      display: 'flex', alignItems: 'center',
                      gap: '10px', padding: '0.8rem',
                      background: '#f0faf6',
                      border: '1px solid #E1F5EE',
                      borderRadius: '10px', marginBottom: '1rem'
                    }}>
                      <div style={{
                        width: '36px', height: '36px',
                        borderRadius: '50%', background: '#185FA5',
                        color: '#fff', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        fontSize: '13px', fontWeight: '700'
                      }}>
                        {job.client?.full_name?.charAt(0)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '13px', fontWeight: '600' }}>
                          {job.client?.full_name}
                        </div>
                        <div style={{ fontSize: '11px', color: '#888' }}>
                          Client
                        </div>
                      </div>
                      <Link
                        to="/chat"
                        style={{
                          display: 'flex', alignItems: 'center',
                          gap: '5px', padding: '6px 14px',
                          borderRadius: '8px', background: '#0F6E56',
                          color: '#fff', textDecoration: 'none',
                          fontSize: '12px', fontWeight: '600'
                        }}
                      >
                        <FiMessageSquare size={13} />
                        Chat
                      </Link>
                    </div>
                  )}

                  {/* ACTIONS */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Link
                      to={`/jobs/${job.id}`}
                      style={{
                        flex: 1, textAlign: 'center',
                        padding: '8px', borderRadius: '8px',
                        border: '1px solid rgba(0,0,0,0.1)',
                        fontSize: '13px', fontWeight: '600',
                        color: '#333', textDecoration: 'none',
                        background: '#fff'
                      }}
                    >
                      View full details
                    </Link>
                    {user.role === 'worker' && job.status === 'in_progress' && (
                      <Link
                        to={`/jobs/${job.id}`}
                        style={{
                          flex: 1, textAlign: 'center',
                          padding: '8px', borderRadius: '8px',
                          background: '#0F6E56', color: '#fff',
                          fontSize: '13px', fontWeight: '600',
                          textDecoration: 'none'
                        }}
                      >
                        ✓ Mark as complete
                      </Link>
                    )}
                    {user.role === 'client' && job.status === 'awaiting_confirmation' && (
                      <Link
                        to={`/jobs/${job.id}`}
                        style={{
                          flex: 1, textAlign: 'center',
                          padding: '8px', borderRadius: '8px',
                          background: '#EF9F27', color: '#fff',
                          fontSize: '13px', fontWeight: '600',
                          textDecoration: 'none'
                        }}
                      >
                        ✅ Confirm completion
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </Layout>
  )
}