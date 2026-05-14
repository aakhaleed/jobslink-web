// src/pages/Jobs.js
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { getAllJobs } from '../api/jobs.api'
import toast from 'react-hot-toast'

const categories = [
  'mechanic', 'barber', 'carpenter', 'plumber',
  'electrician', 'ac_repair', 'painter', 'cleaner',
  'delivery', 'generator_repair', 'tailor', 'other'
]

const urgencyStyles = {
  emergency: { bg: '#FCEBEB', color: '#791F1F', label: '🔴 Emergency' },
  same_day: { bg: '#FAEEDA', color: '#633806', label: '🟡 Same day' },
  scheduled: { bg: '#E1F5EE', color: '#085041', label: '🟢 Scheduled' }
}

export default function Jobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: '',
    urgency: '',
    search: ''
  })

  useEffect(() => {
    fetchJobs()
  }, [filters.category, filters.urgency])

  const fetchJobs = async () => {
    try {
      setLoading(true)
      const params = {}
      if (filters.category) params.category = filters.category
      if (filters.urgency) params.urgency = filters.urgency
      const res = await getAllJobs(params)
      setJobs(res.data.data.jobs || [])
    } catch (err) {
      toast.error('Could not load jobs')
    } finally {
      setLoading(false)
    }
  }

  const filtered = jobs.filter(j =>
    j.title.toLowerCase().includes(filters.search.toLowerCase())
  )

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem' }}>

        {/* HEADER */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>Browse jobs</div>
            <div style={{ fontSize: '13px', color: '#888' }}>
              {jobs.length} open jobs available
            </div>
          </div>
          <Link to="/jobs/post" style={{
            background: '#0F6E56',
            color: '#fff',
            padding: '8px 18px',
            borderRadius: '9px',
            textDecoration: 'none',
            fontSize: '13px',
            fontWeight: '600'
          }}>
            + Post a job
          </Link>
        </div>

        {/* FILTERS */}
        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '1.5rem',
          flexWrap: 'wrap'
        }}>
          <input
            placeholder="🔍 Search jobs..."
            value={filters.search}
            onChange={e => setFilters({ ...filters, search: e.target.value })}
            style={{
              padding: '0.55rem 1rem',
              borderRadius: '100px',
              border: '1px solid rgba(0,0,0,0.1)',
              fontSize: '13px',
              outline: 'none',
              minWidth: '200px'
            }}
          />
          <select
            value={filters.category}
            onChange={e => setFilters({ ...filters, category: e.target.value })}
            style={{
              padding: '0.55rem 1rem',
              borderRadius: '8px',
              border: '1px solid rgba(0,0,0,0.1)',
              fontSize: '13px',
              outline: 'none',
              background: '#fff'
            }}
          >
            <option value="">All categories</option>
            {categories.map(c => (
              <option key={c} value={c}>
                {c.replace('_', ' ')}
              </option>
            ))}
          </select>
          <select
            value={filters.urgency}
            onChange={e => setFilters({ ...filters, urgency: e.target.value })}
            style={{
              padding: '0.55rem 1rem',
              borderRadius: '8px',
              border: '1px solid rgba(0,0,0,0.1)',
              fontSize: '13px',
              outline: 'none',
              background: '#fff'
            }}
          >
            <option value="">All urgency</option>
            <option value="emergency">Emergency</option>
            <option value="same_day">Same day</option>
            <option value="scheduled">Scheduled</option>
          </select>
        </div>

        {/* JOBS LIST */}
        {loading ? (
          <div style={{ textAlign: 'center', color: '#888', padding: '3rem' }}>
            Loading jobs...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{
            textAlign: 'center',
            color: '#888',
            padding: '3rem',
            background: '#fff',
            borderRadius: '12px',
            border: '1px solid rgba(0,0,0,0.08)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>💼</div>
            <div>No jobs found</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filtered.map(job => {
              const urgency = urgencyStyles[job.urgency] || urgencyStyles.scheduled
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
                    padding: '1.1rem 1.3rem',
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}>
                    <div>
                      <div style={{
                        display: 'flex',
                        gap: '8px',
                        alignItems: 'center',
                        marginBottom: '4px'
                      }}>
                        <div style={{ fontSize: '14px', fontWeight: '600' }}>
                          {job.title}
                        </div>
                        <span style={{
                          fontSize: '10px',
                          fontWeight: '600',
                          padding: '2px 7px',
                          borderRadius: '100px',
                          background: urgency.bg,
                          color: urgency.color
                        }}>
                          {urgency.label}
                        </span>
                      </div>
                      <div style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>
                        {job.category?.replace('_', ' ')} · {job.state}
                      </div>
                      <div style={{
                        fontSize: '12px',
                        color: '#666',
                        lineHeight: '1.5',
                        marginBottom: '8px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {job.description}
                      </div>
                      <div style={{
                        display: 'flex',
                        gap: '12px',
                        fontSize: '11px',
                        color: '#888'
                      }}>
                        <span>📍 {job.address || job.state}</span>
                        <span>💬 {job.bids?.length || 0} bids</span>
                        <span>🕐 {new Date(job.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end'
                    }}>
                      <div style={{
                        fontSize: '15px',
                        fontWeight: '700',
                        color: '#0F6E56'
                      }}>
                        {job.budget_min && job.budget_max
                          ? `₦${Number(job.budget_min).toLocaleString()} - ₦${Number(job.budget_max).toLocaleString()}`
                          : 'Negotiable'
                        }
                      </div>
                      <div style={{
                        background: '#0F6E56',
                        color: '#fff',
                        padding: '6px 14px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        View job
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </Layout>
  )
}