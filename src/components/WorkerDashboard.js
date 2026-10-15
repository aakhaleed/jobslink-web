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
  FiBriefcase, FiDollarSign, FiCheckCircle, FiClock,
  FiMapPin, FiEdit, FiUser, FiArrowRight, FiSearch,
  FiTrendingUp, FiBell, FiStar, FiZap
} from 'react-icons/fi'

const G = '#16A34A'
const Y = '#EAB308'
const D = '#0F172A'

const urgencyStyles = {
  emergency: { bg: '#FEE2E2', color: '#DC2626', label: 'Emergency' },
  same_day:  { bg: '#FEF3C7', color: '#D97706', label: 'Same day' },
  scheduled: { bg: '#DCFCE7', color: '#16A34A', label: 'Scheduled' }
}

export default function WorkerDashboard() {
  const { user }  = useAuthStore()
  const navigate  = useNavigate()
  const [jobs,    setJobs]    = useState([])
  const [bids,    setBids]    = useState([])
  const [wallet,  setWallet]  = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [jobsRes, bidsRes, walletRes, profileRes] = await Promise.all([
        getAllJobs({ limit: 8 }),
        getMyBids(),
        getWallet(),
        api.get('/auth/me')
      ])
      setJobs(jobsRes.data.data.jobs || [])
      setBids(bidsRes.data.data.bids || [])
      setWallet(walletRes.data.data.wallet)
      setProfile(profileRes.data.data.user)
    } catch { toast.error('Could not load dashboard') }
    finally { setLoading(false) }
  }

  const greeting = () => {
    const h = new Date().getHours()
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  }

  const workerProfile  = profile?.workerProfile
  const activeBids     = bids.filter(b => b.status === 'pending')
  const acceptedBids   = bids.filter(b => b.status === 'accepted')
  const completedBids  = bids.filter(b => b.job?.status === 'completed')

  const profileFields = [
    { label: 'Bio',        done: !!workerProfile?.bio },
    { label: 'Category',   done: !!workerProfile?.category },
    { label: 'Rate',       done: !!workerProfile?.hourly_rate },
    { label: 'Experience', done: !!workerProfile?.experience_years }
  ]
  const profilePercent = Math.round((profileFields.filter(f => f.done).length / profileFields.length) * 100)

  if (loading) return (
    <Layout>
      <div style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>
        Loading dashboard...
      </div>
    </Layout>
  )

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem', maxWidth: '1200px' }}>

        {/* ── HEADER ── */}
        <div style={{
          background: `linear-gradient(135deg, ${D}, #1E293B)`,
          borderRadius: '18px', padding: '1.8rem 2rem',
          marginBottom: '1.5rem', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.04,
            backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Worker Dashboard
              </div>
              <h1 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#fff', margin: '0 0 6px', letterSpacing: '-0.5px' }}>
                {greeting()}, {user?.full_name?.split(' ')[0]} 👋
              </h1>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', margin: 0 }}>
                Ready to earn today? Here are available jobs
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => navigate('/notifications')}
                style={{
                  width: 40, height: 40, borderRadius: '10px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                <FiBell size={17} color="#fff" />
              </button>
              <button
                onClick={() => navigate('/jobs')}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '0 1.2rem', height: 40, borderRadius: '10px',
                  background: Y, border: 'none', cursor: 'pointer',
                  fontSize: '13px', fontWeight: '700', color: D
                }}
              >
                <FiSearch size={14} /> Browse jobs
              </button>
            </div>
          </div>

          {/* MINI STATS */}
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {[
              { label: 'Active bids',    value: activeBids.length },
              { label: 'Assigned jobs',  value: acceptedBids.length },
              { label: 'Completed',      value: completedBids.length },
              { label: 'Total earned',   value: `₦${Number(wallet?.total_earned || 0).toLocaleString()}` }
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '1.3rem', fontWeight: '900', color: i === 3 ? Y : '#fff' }}>{s.value}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── PROFILE COMPLETION ── */}
        {profilePercent < 100 && (
          <div style={{
            background: '#FFFBEB', border: '1px solid #FDE68A',
            borderRadius: '14px', padding: '1rem 1.3rem',
            display: 'flex', gap: '1rem', alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '12px',
              background: '#FEF3C7', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <FiUser size={20} color="#D97706" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#92400E', marginBottom: '6px' }}>
                Complete your profile to get more jobs — {profilePercent}% done
              </div>
              <div style={{ height: 6, background: '#FEF3C7', borderRadius: '100px', overflow: 'hidden' }}>
                <div style={{ height: '100%', background: Y, borderRadius: '100px', width: `${profilePercent}%`, transition: 'width 0.3s' }} />
              </div>
              <div style={{ fontSize: '11px', color: '#B45309', marginTop: '4px' }}>
                Missing: {profileFields.filter(f => !f.done).map(f => f.label).join(', ')}
              </div>
            </div>
            <Link to="/setup-profile" style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              background: D, color: '#fff', padding: '8px 14px',
              borderRadius: '8px', fontSize: '12px',
              fontWeight: '700', textDecoration: 'none', flexShrink: 0
            }}>
              <FiEdit size={12} /> Complete
            </Link>
          </div>
        )}

        {/* ── STATS ROW ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '1.5rem' }}>
          {[
            { label: 'Active bids',    value: activeBids.length,    icon: FiClock,       color: '#2563EB', bg: '#DBEAFE' },
            { label: 'Assigned jobs',  value: acceptedBids.length,  icon: FiBriefcase,   color: '#D97706', bg: '#FEF3C7' },
            { label: 'Completed jobs', value: completedBids.length, icon: FiCheckCircle, color: G,         bg: '#DCFCE7' },
            { label: 'Total earned',   value: `₦${Number(wallet?.total_earned || 0).toLocaleString()}`, icon: FiTrendingUp, color: G, bg: '#DCFCE7' }
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} style={{
                background: '#fff', borderRadius: '14px',
                border: '1px solid #E5E7EB', padding: '1.1rem 1.2rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'
              }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#888', marginBottom: '8px', fontWeight: '500' }}>{stat.label}</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-0.5px', color: D }}>{stat.value}</div>
                </div>
                <div style={{ width: 38, height: 38, borderRadius: '10px', background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color={stat.color} />
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem' }}>
          <div>
            {/* ── AVAILABLE JOBS ── */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ fontSize: '15px', fontWeight: '800', color: D }}>Available jobs</div>
              <Link to="/jobs" style={{ fontSize: '12px', color: G, fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                See all <FiArrowRight size={12} />
              </Link>
            </div>

            {jobs.length === 0 ? (
              <div style={{
                background: '#fff', border: '1px solid #E5E7EB',
                borderRadius: '14px', padding: '3rem', textAlign: 'center'
              }}>
                <div style={{ width: 56, height: 56, borderRadius: '16px', background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                  <FiBriefcase size={24} color={G} />
                </div>
                <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '6px', color: D }}>No jobs near you right now</div>
                <div style={{ fontSize: '13px', color: '#888' }}>Check back later or browse all available jobs</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {jobs.slice(0, 6).map(job => {
                  const urgency = urgencyStyles[job.urgency] || urgencyStyles.scheduled
                  return (
                    <Link key={job.id} to={`/jobs/${job.id}`} style={{ textDecoration: 'none' }}>
                      <div
                        style={{
                          background: '#fff', border: '1px solid #E5E7EB',
                          borderRadius: '12px', padding: '1rem 1.2rem',
                          display: 'flex', justifyContent: 'space-between',
                          alignItems: 'center', gap: '1rem', cursor: 'pointer'
                        }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = G}
                        onMouseLeave={e => e.currentTarget.style.borderColor = '#E5E7EB'}
                      >
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <div style={{ fontSize: '14px', fontWeight: '700', color: D, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {job.title}
                            </div>
                            <span style={{ fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '100px', background: urgency.bg, color: urgency.color, whiteSpace: 'nowrap', flexShrink: 0 }}>
                              {urgency.label}
                            </span>
                          </div>
                          <div style={{ fontSize: '12px', color: '#888', marginBottom: '4px', textTransform: 'capitalize' }}>
                            {job.category?.replace(/_/g, ' ')}
                          </div>
                          <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#888' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <FiMapPin size={10} /> {job.state}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <FiClock size={10} /> {new Date(job.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
                          <div style={{ fontSize: '15px', fontWeight: '800', color: G }}>
                            {job.budget_max ? `₦${Number(job.budget_max).toLocaleString()}` : 'Negotiable'}
                          </div>
                          <div style={{
                            background: G, color: '#fff', padding: '5px 12px',
                            borderRadius: '7px', fontSize: '11px', fontWeight: '700'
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

            {/* ── MY ACTIVE BIDS ── */}
            {activeBids.length > 0 && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1.5rem 0 1rem' }}>
                  <div style={{ fontSize: '15px', fontWeight: '800', color: D }}>My active bids</div>
                  <span style={{
                    background: '#DBEAFE', color: '#2563EB',
                    fontSize: '11px', fontWeight: '700',
                    padding: '3px 10px', borderRadius: '100px'
                  }}>
                    {activeBids.length} pending
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {activeBids.slice(0, 3).map(bid => (
                    <Link key={bid.id} to={`/jobs/${bid.job_id}`} style={{ textDecoration: 'none' }}>
                      <div style={{
                        background: '#fff', border: '1px solid #E5E7EB',
                        borderRadius: '12px', padding: '0.9rem 1.1rem',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                      }}>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: '700', color: D, marginBottom: '3px' }}>{bid.job?.title}</div>
                          <div style={{ fontSize: '12px', color: '#888' }}>Your bid: <span style={{ color: G, fontWeight: '700' }}>₦{Number(bid.amount).toLocaleString()}</span></div>
                        </div>
                        <span style={{ fontSize: '11px', fontWeight: '700', padding: '4px 10px', borderRadius: '100px', background: '#FEF3C7', color: '#D97706' }}>
                          Pending
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* EARNINGS CARD */}
            <div style={{
              background: `linear-gradient(135deg, ${G}, #15803D)`,
              borderRadius: '16px', padding: '1.3rem',
              position: 'relative', overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', inset: 0, opacity: 0.06, backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>Available balance</div>
              <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff', letterSpacing: '-1px', marginBottom: '4px' }}>
                ₦{Number(wallet?.available_balance || 0).toLocaleString()}
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginBottom: '1rem' }}>
                Pending: ₦{Number(wallet?.pending_balance || 0).toLocaleString()}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Link to="/wallet" style={{
                  flex: 1, textAlign: 'center', background: '#fff',
                  color: G, padding: '7px', borderRadius: '8px',
                  fontSize: '12px', fontWeight: '700', textDecoration: 'none'
                }}>
                  Withdraw
                </Link>
                <Link to="/wallet" style={{
                  flex: 1, textAlign: 'center', background: 'rgba(255,255,255,0.15)',
                  color: '#fff', padding: '7px', borderRadius: '8px',
                  fontSize: '12px', fontWeight: '700', textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.25)'
                }}>
                  Earnings
                </Link>
              </div>
            </div>

            {/* RATING CARD */}
            {workerProfile?.avg_rating > 0 && (
              <div style={{ background: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '1.2rem' }}>
                <div style={{ fontSize: '13px', fontWeight: '800', color: D, marginBottom: '1rem' }}>Your reputation</div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ flex: 1, textAlign: 'center', background: '#FFFBEB', borderRadius: '10px', padding: '0.8rem' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#D97706' }}>
                      {workerProfile.avg_rating}★
                    </div>
                    <div style={{ fontSize: '10px', color: '#888', marginTop: '2px' }}>Rating</div>
                  </div>
                  <div style={{ flex: 1, textAlign: 'center', background: '#F0FDF4', borderRadius: '10px', padding: '0.8rem' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: '900', color: G }}>
                      {workerProfile.total_jobs}
                    </div>
                    <div style={{ fontSize: '10px', color: '#888', marginTop: '2px' }}>Jobs done</div>
                  </div>
                </div>
              </div>
            )}

            {/* QUICK ACTIONS */}
            <div style={{ background: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '1.2rem' }}>
              <div style={{ fontSize: '13px', fontWeight: '800', color: D, marginBottom: '1rem' }}>Quick actions</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { label: 'Browse all jobs',  icon: FiSearch,      path: '/jobs',          color: G,         bg: '#F0FDF4' },
                  { label: 'My messages',      icon: FiBriefcase,   path: '/chat',          color: '#2563EB', bg: '#EFF6FF' },
                  { label: 'Wallet & earnings',icon: FiDollarSign,  path: '/wallet',        color: '#D97706', bg: '#FFFBEB' },
                  { label: 'Edit profile',     icon: FiEdit,        path: '/setup-profile', color: '#7C3AED', bg: '#F3E8FF' }
                ].map((a, i) => {
                  const Icon = a.icon
                  return (
                    <Link key={i} to={a.path} style={{ textDecoration: 'none' }}>
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        padding: '0.7rem 0.8rem', borderRadius: '9px',
                        background: a.bg, cursor: 'pointer'
                      }}>
                        <Icon size={16} color={a.color} />
                        <span style={{ fontSize: '12px', fontWeight: '700', color: a.color }}>{a.label}</span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* FIND WORK CTA */}
            <div style={{ background: Y, borderRadius: '14px', padding: '1.3rem', textAlign: 'center' }}>
              <div style={{ fontSize: '14px', fontWeight: '900', color: D, marginBottom: '6px' }}>
                Ready to earn more?
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(15,23,42,0.7)', marginBottom: '1rem' }}>
                Browse new jobs and send a bid to get hired today
              </div>
              <Link to="/jobs" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '6px', background: D, color: '#fff',
                padding: '9px', borderRadius: '9px',
                textDecoration: 'none', fontSize: '13px', fontWeight: '700'
              }}>
                <FiZap size={14} /> Find work now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}