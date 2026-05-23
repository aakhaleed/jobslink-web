import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import { getMyJobs } from '../api/jobs.api'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { FiCheckCircle, FiStar, FiMapPin, FiClock } from 'react-icons/fi'

export default function CompletedJobs() {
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
        setJobs(all.filter(j => j.status === 'completed'))
      } else {
        res = await api.get('/bids/my-bids')
        const bids = res.data.data.bids || []
        setJobs(bids
          .filter(b => b.job?.status === 'completed')
          .map(b => b.job)
        )
      }
    } catch (err) {
      toast.error('Could not load completed jobs')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '3px' }}>
          Completed jobs
        </div>
        <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>
          Your full job history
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
              <FiCheckCircle size={24} color="#ddd" />
            </div>
            <div style={{ fontSize: '14px', marginBottom: '4px' }}>No completed jobs yet</div>
            <div style={{ fontSize: '12px', color: '#aaa' }}>
              Finished jobs will appear here
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {jobs.map(job => (
              <div key={job.id} style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '14px', padding: '1.3rem'
              }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', marginBottom: '0.8rem'
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <FiCheckCircle size={16} color="#0F6E56" />
                      <div style={{ fontSize: '15px', fontWeight: '700' }}>
                        {job.title}
                      </div>
                    </div>
                    <div style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>
                      {job.category?.replace('_', ' ')}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#888' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <FiMapPin size={10} /> {job.state}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <FiClock size={10} />
                        Completed {new Date(job.completed_at || job.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '16px', fontWeight: '700', color: '#0F6E56', marginBottom: '4px' }}>
                      ₦{Number(job.final_price || 0).toLocaleString()}
                    </div>
                    <span style={{
                      fontSize: '11px', fontWeight: '600',
                      padding: '3px 10px', borderRadius: '100px',
                      background: '#E1F5EE', color: '#085041'
                    }}>
                      Completed
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '0.8rem' }}>
                  <Link
                    to={`/jobs/${job.id}`}
                    style={{
                      flex: 1, textAlign: 'center',
                      padding: '7px', borderRadius: '8px',
                      border: '1px solid rgba(0,0,0,0.1)',
                      fontSize: '12px', fontWeight: '600',
                      color: '#333', textDecoration: 'none'
                    }}
                  >
                    View details
                  </Link>
                  <Link
                    to={`/jobs/${job.id}`}
                    style={{
                      flex: 1, textAlign: 'center',
                      padding: '7px', borderRadius: '8px',
                      background: '#FAEEDA', color: '#633806',
                      fontSize: '12px', fontWeight: '600',
                      textDecoration: 'none',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'center', gap: '4px'
                    }}
                  >
                    <FiStar size={12} />
                    Leave a review
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}