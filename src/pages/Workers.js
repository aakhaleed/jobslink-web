// src/pages/Workers.js
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import api from '../api/axios'
import toast from 'react-hot-toast'

const categories = [
  'mechanic', 'barber', 'carpenter', 'plumber',
  'electrician', 'ac_repair', 'painter', 'cleaner',
  'delivery', 'generator_repair', 'tailor', 'other'
]

const avatarColors = [
  '#0F6E56', '#185FA5', '#854F0B', '#993C1D',
  '#534AB7', '#3B6D11', '#791F1F', '#0C447C'
]

export default function Workers() {
  const navigate = useNavigate()
  const [workers, setWorkers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [verifiedOnly, setVerifiedOnly] = useState(false)

  useEffect(() => { fetchWorkers() }, [category, verifiedOnly])

  const fetchWorkers = async () => {
    try {
      setLoading(true)
      const params = { role: 'worker' }
      if (category) params.category = category
      if (verifiedOnly) params.is_verified = true
      const res = await api.get('/auth/workers', { params })
      setWorkers(res.data.data.users || [])
    } catch (err) {
      toast.error('Could not load workers')
    } finally {
      setLoading(false)
    }
  }

  const filtered = workers.filter(w =>
    w.full_name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '3px' }}>
          Find workers
        </div>
        <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>
          Browse verified professionals across Nigeria
        </div>

        {/* FILTERS */}
        <div style={{
          display: 'flex', gap: '10px',
          marginBottom: '1.5rem', flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          <input
            placeholder="🔍 Search by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: '0.55rem 1rem', borderRadius: '100px',
              border: '1px solid rgba(0,0,0,0.1)',
              fontSize: '13px', outline: 'none', minWidth: '200px'
            }}
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            style={{
              padding: '0.55rem 1rem', borderRadius: '8px',
              border: '1px solid rgba(0,0,0,0.1)',
              fontSize: '13px', outline: 'none', background: '#fff'
            }}
          >
            <option value="">All categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{c.replace('_', ' ')}</option>
            ))}
          </select>
          <label style={{
            display: 'flex', alignItems: 'center',
            gap: '6px', fontSize: '13px', color: '#555', cursor: 'pointer'
          }}>
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={e => setVerifiedOnly(e.target.checked)}
              style={{ accentColor: '#0F6E56' }}
            />
            Verified only
          </label>
        </div>

        {/* WORKERS GRID */}
        {loading ? (
          <div style={{ textAlign: 'center', color: '#888', padding: '3rem' }}>
            Loading workers...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{
            textAlign: 'center', color: '#888', padding: '3rem',
            background: '#fff', borderRadius: '12px',
            border: '1px solid rgba(0,0,0,0.08)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>👷</div>
            <div>No workers found</div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px'
          }}>
            {filtered.map((worker, i) => (
              <div
                key={worker.id}
                style={{
                  background: '#fff',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: '12px', padding: '1.1rem',
                  cursor: 'pointer', transition: 'all 0.15s'
                }}
              >
                {/* WORKER TOP */}
                <div style={{
                  display: 'flex', gap: '10px',
                  alignItems: 'center', marginBottom: '0.8rem'
                }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: avatarColors[i % avatarColors.length],
                    color: '#fff', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: '14px',
                    fontWeight: '700', flexShrink: 0
                  }}>
                    {worker.full_name?.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: '600' }}>
                      {worker.full_name}
                    </div>
                    <div style={{ fontSize: '11px', color: '#888' }}>
                      {worker.workerProfile?.category?.replace('_', ' ') || 'General worker'}
                    </div>
                  </div>
                  {worker.is_verified && (
                    <div style={{
                      width: '8px', height: '8px',
                      borderRadius: '50%', background: '#22c55e'
                    }} />
                  )}
                </div>

                {/* RATING */}
                <div style={{
                  fontSize: '11px', color: '#EF9F27',
                  marginBottom: '4px'
                }}>
                  {'★'.repeat(Math.round(worker.workerProfile?.avg_rating || 0))}
                  {'☆'.repeat(5 - Math.round(worker.workerProfile?.avg_rating || 0))}
                  <span style={{ color: '#888', marginLeft: '4px' }}>
                    {worker.workerProfile?.avg_rating || '0'} · {worker.workerProfile?.total_jobs || 0} jobs
                  </span>
                </div>

                {/* LOCATION */}
                <div style={{
                  fontSize: '11px', color: '#888', marginBottom: '8px'
                }}>
                  📍 {worker.state || 'Nigeria'}
                </div>

                {/* BADGES */}
                <div style={{
                  display: 'flex', gap: '4px',
                  flexWrap: 'wrap', marginBottom: '10px'
                }}>
                  {worker.is_verified && (
                    <span style={{
                      fontSize: '10px', fontWeight: '600',
                      padding: '2px 7px', borderRadius: '100px',
                      background: '#E1F5EE', color: '#085041'
                    }}>
                      ✓ Verified
                    </span>
                  )}
                  {worker.workerProfile?.badges?.slice(0, 2).map(badge => (
                    <span key={badge} style={{
                      fontSize: '10px', fontWeight: '600',
                      padding: '2px 7px', borderRadius: '100px',
                      background: '#FAEEDA', color: '#633806'
                    }}>
                      {badge}
                    </span>
                  ))}
                </div>

                {/* RATE & HIRE */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{
                    fontSize: '13px', fontWeight: '700', color: '#0F6E56'
                  }}>
                    {worker.workerProfile?.hourly_rate
                      ? `₦${Number(worker.workerProfile.hourly_rate).toLocaleString()}/hr`
                      : 'Negotiable'
                    }
                  </div>
                  <button
                    onClick={() => navigate('/jobs/post')}
                    style={{
                      background: '#0F6E56', color: '#fff',
                      border: 'none', padding: '6px 14px',
                      borderRadius: '7px', fontSize: '12px',
                      fontWeight: '600', cursor: 'pointer'
                    }}
                  >
                    Hire
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}