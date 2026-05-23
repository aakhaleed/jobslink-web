// src/components/WorkerDashboard.js
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from './Layout'
import useAuthStore from '../store/authStore'
import { getAllJobs } from '../api/jobs.api'
import { getMyBids } from '../api/bids.api'
import { getWallet } from '../api/wallet.api'
import api from '../api/axios'
import toast from 'react-hot-toast'
import {
  FiBriefcase, FiDollarSign, FiStar,
  FiCheckCircle, FiClock, FiMapPin,
  FiAlertCircle, FiUser, FiEdit
} from 'react-icons/fi'

export default function WorkerDashboard() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [bids, setBids] = useState([])
  const [wallet, setWallet] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [jobsRes, bidsRes, walletRes, profileRes] = await Promise.all([
        getAllJobs({ state: user?.state, limit: 6 }),
        getMyBids(),
        getWallet(),
        api.get('/auth/me')
      ])
      setJobs(jobsRes.data.data.jobs || [])
      setBids(bidsRes.data.data.bids || [])
      setWallet(walletRes.data.data.wallet)
      setProfile(profileRes.data.data.user)
    } catch (err) {
      toast.error('Could not load dashboard')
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

  const activeBids = bids.filter(b => b.status === 'pending')
  const acceptedBids = bids.filter(b => b.status === 'accepted')
  const completedJobs = bids.filter(b => b.job?.status === 'completed')

  // Profile completion checker
  const workerProfile = profile?.workerProfile
  const profileFields = [
    { label: 'Bio', done: !!workerProfile?.bio },
    { label: 'Category', done: !!workerProfile?.category && workerProfile.category !== 'other' },
    { label: 'Hourly rate', done: !!workerProfile?.hourly_rate },
    { label: 'Experience', done: !!workerProfile?.experience_years },
  ]
  const profileComplete = profileFields.filter(f => f.done).length
  const profilePercent = Math.round((profileComplete / profileFields.length) * 100)

  const urgencyStyles = {
    emergency: { bg: '#FCEBEB', color: '#791F1F', label: 'Emergency' },
    same_day: { bg: '#FAEEDA', color: '#633806', label: 'Same day' },
    scheduled: { bg: '#E1F5EE', color: '#085041', label: 'Scheduled' }
  }

  if (loading) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
        Loading dashboard...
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
            Here are available jobs near you today
          </div>
        </div>

        {/* PROFILE COMPLETION */}
        {profilePercent < 100 && (
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px', padding: '1.1rem 1.3rem',
            marginBottom: '1.5rem',
            display: 'flex', gap: '1rem',
            alignItems: 'center'
          }}>
            <div style={{
              width: '44px', height: '44px',
              borderRadius: '50%', background: '#FAEEDA',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', flexShrink: 0
            }}>
              <FiUser size={20} color="#854F0B" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontSize: '13px', fontWeight: '600', marginBottom: '4px'
              }}>
                Complete your profile to get more jobs
              </div>
              <div style={{
                height: '6px', background: '#f0f0f0',
                borderRadius: '100px', overflow: 'hidden',
                marginBottom: '4px'
              }}>
                <div style={{
                  height: '100%', background: '#EF9F27',
                  borderRadius: '100px',
                  width: `${profilePercent}%`,
                  transition: 'width 0.3s'
                }} />
              </div>
              <div style={{ fontSize: '11px', color: '#888' }}>
                {profilePercent}% complete —
                {profileFields.filter(f => !f.done).map(f => f.label).join(', ')} missing
              </div>
            </div>
            <Link to="/setup-profile" style={{
              background: '#0F6E56', color: '#fff',
              border: 'none', padding: '7px 14px',
              borderRadius: '8px', fontSize: '12px',
              fontWeight: '600', cursor: 'pointer',
              textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: '5px'
            }}>
              <FiEdit size={12} />
              Complete
            </Link>
          </div>
        )}

        {/* STATS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px', marginBottom: '1.5rem'
        }}>
          {[
            {
              label: 'Active bids',
              value: activeBids.length,
              icon: FiClock,
              color: '#185FA5', bg: '#E6F1FB'
            },
            {
              label: 'Assigned jobs',
              value: acceptedBids.length,
              icon: FiBriefcase,
              color: '#854F0B', bg: '#FAEEDA'
            },
            {
              label: 'Completed jobs',
              value: completedJobs.length,
              icon: FiCheckCircle,
              color: '#3B6D11', bg: '#EAF3DE'
            },
            {
              label: 'Total earned',
              value: `₦${Number(wallet?.total_earned || 0).toLocaleString()}`,
              icon: FiDollarSign,
              color: '#0F6E56', bg: '#E1F5EE'
            }
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px', padding: '1rem 1.2rem',
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'flex-start'
              }}>
                <div>
                  <div style={{
                    fontSize: '11px', color: '#888', marginBottom: '6px'
                  }}>
                    {stat.label}
                  </div>
                  <div style={{
                    fontSize: '1.4rem', fontWeight: '700',
                    letterSpacing: '-0.5px'
                  }}>
                    {stat.value}
                  </div>
                </div>
                <div style={{
                  width: '36px', height: '36px',
                  borderRadius: '10px', background: stat.bg,
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon size={18} color={stat.color} />
                </div>
              </div>
            )
          })}
        </div>

        {/* RATING CARD */}
        {workerProfile?.avg_rating > 0 && (
          <div style={{
            background: '#0F6E56', borderRadius: '12px',
            padding: '1rem 1.3rem', marginBottom: '1.5rem',
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', color: '#fff'
          }}>
            <div>
              <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '3px' }}>
                Your rating
              </div>
              <div style={{
                fontSize: '1.8rem', fontWeight: '800',
                letterSpacing: '-0.5px'
              }}>
                {workerProfile.avg_rating} ★
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '3px' }}>
                Jobs completed
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>
                {workerProfile.total_jobs}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '3px' }}>
                Total earned
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>
                ₦{Number(workerProfile.total_earned || 0).toLocaleString()}
              </div>
            </div>
          </div>
        )}

        {/* AVAILABLE JOBS NEAR YOU */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: '1rem'
        }}>
          <div style={{ fontSize: '14px', fontWeight: '600' }}>
            Available jobs near you
          </div>
          <Link to="/jobs" style={{
            fontSize: '12px', color: '#0F6E56',
            fontWeight: '600', textDecoration: 'none'
          }}>
            See all →
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px', padding: '3rem',
            textAlign: 'center', color: '#888'
          }}>
            <FiBriefcase size={32} color="#ddd"
              style={{ marginBottom: '0.8rem', display: 'block', margin: '0 auto 0.8rem' }}
            />
            <div style={{ fontSize: '13px' }}>
              No jobs available in {user?.state} right now
            </div>
          </div>
        ) : (
          <div style={{
            display: 'flex', flexDirection: 'column', gap: '10px'
          }}>
            {jobs.slice(0, 5).map(job => {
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
                    borderRadius: '12px', padding: '1rem 1.2rem',
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: '1rem', cursor: 'pointer'
                  }}>
                    <div>
                      <div style={{
                        display: 'flex', gap: '8px',
                        alignItems: 'center', marginBottom: '4px'
                      }}>
                        <div style={{ fontSize: '13px', fontWeight: '600' }}>
                          {job.title}
                        </div>
                        <span style={{
                          fontSize: '10px', fontWeight: '600',
                          padding: '2px 7px', borderRadius: '100px',
                          background: urgency.bg, color: urgency.color
                        }}>
                          {urgency.label}
                        </span>
                      </div>
                      <div style={{
                        fontSize: '12px', color: '#888', marginBottom: '6px'
                      }}>
                        {job.category?.replace('_', ' ')}
                      </div>
                      <div style={{
                        display: 'flex', gap: '12px',
                        fontSize: '11px', color: '#888',
                        alignItems: 'center'
                      }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <FiMapPin size={10} /> {job.state}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <FiClock size={10} />
                          {new Date(job.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div style={{
                      display: 'flex', flexDirection: 'column',
                      justifyContent: 'space-between', alignItems: 'flex-end'
                    }}>
                      <div style={{
                        fontSize: '14px', fontWeight: '700', color: '#0F6E56'
                      }}>
                        {job.budget_min && job.budget_max
                          ? `₦${Number(job.budget_min).toLocaleString()}`
                          : 'Negotiable'
                        }
                      </div>
                      <div style={{
                        background: '#0F6E56', color: '#fff',
                        padding: '5px 12px', borderRadius: '7px',
                        fontSize: '11px', fontWeight: '600'
                      }}>
                        Place bid
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {/* MY ACTIVE BIDS */}
        {activeBids.length > 0 && (
          <>
            <div style={{
              fontSize: '14px', fontWeight: '600',
              margin: '1.5rem 0 1rem'
            }}>
              My active bids ({activeBids.length})
            </div>
            <div style={{
              display: 'flex', flexDirection: 'column', gap: '8px'
            }}>
              {activeBids.slice(0, 3).map(bid => (
                <Link
                  key={bid.id}
                  to={`/jobs/${bid.job_id}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div style={{
                    background: '#fff',
                    border: '1px solid rgba(0,0,0,0.08)',
                    borderRadius: '10px', padding: '0.9rem 1.1rem',
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '2px' }}>
                        {bid.job?.title}
                      </div>
                      <div style={{ fontSize: '11px', color: '#888' }}>
                        Your bid: ₦{Number(bid.amount).toLocaleString()}
                      </div>
                    </div>
                    <span style={{
                      fontSize: '10px', fontWeight: '600',
                      padding: '3px 9px', borderRadius: '100px',
                      background: '#FAEEDA', color: '#633806'
                    }}>
                      Pending
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  )
}