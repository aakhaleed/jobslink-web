import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from './Layout'
import useAuthStore from '../store/authStore'
import { getMyJobs } from '../api/jobs.api'
import { getWallet } from '../api/wallet.api'
import toast from 'react-hot-toast'
import {
  FiPlusCircle, FiUsers, FiMessageSquare, FiDollarSign,
  FiBriefcase, FiClock, FiCheckCircle, FiLock,
  FiMapPin, FiTrendingUp, FiBell, FiArrowRight
} from 'react-icons/fi'

const G  = '#16A34A'
const Y  = '#EAB308'
const D  = '#0F172A'

const urgencyStyles = {
  emergency: { bg: '#FEE2E2', color: '#DC2626', label: 'Emergency' },
  same_day:  { bg: '#FEF3C7', color: '#D97706', label: 'Same day' },
  scheduled: { bg: '#DCFCE7', color: '#16A34A', label: 'Scheduled' }
}

const statusStyles = {
  open:                  { bg: '#DBEAFE', color: '#2563EB',  label: 'Open' },
  assigned:              { bg: '#FEF3C7', color: '#D97706',  label: 'Assigned' },
  in_progress:           { bg: '#DCFCE7', color: '#16A34A',  label: 'In progress' },
  awaiting_confirmation: { bg: '#F3E8FF', color: '#7C3AED',  label: 'Awaiting confirm' },
  completed:             { bg: '#F0FDF4', color: '#16A34A',  label: 'Completed' },
  cancelled:             { bg: '#FEE2E2', color: '#DC2626',  label: 'Cancelled' }
}

const quickActions = [
  { label: 'Post a job',    icon: FiPlusCircle,    path: '/jobs/post',  color: '#fff',    bg: G },
  { label: 'Find workers',  icon: FiUsers,          path: '/workers',    color: D,         bg: Y },
  { label: 'My messages',   icon: FiMessageSquare, path: '/chat',       color: '#2563EB', bg: '#DBEAFE' },
  { label: 'My wallet',     icon: FiDollarSign,    path: '/wallet',     color: G,         bg: '#DCFCE7' }
]

export default function ClientDashboard() {
  const { user } = useAuthStore()
  const navigate  = useNavigate()
  const [jobs,    setJobs]    = useState([])
  const [wallet,  setWallet]  = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [jobsRes, walletRes] = await Promise.all([getMyJobs(), getWallet()])
      setJobs(jobsRes.data.data.jobs || [])
      setWallet(walletRes.data.data.wallet)
    } catch { toast.error('Could not load dashboard') }
    finally { setLoading(false) }
  }

  const greeting = () => {
    const h = new Date().getHours()
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  }

  const activeJobs    = jobs.filter(j => ['open','assigned','in_progress','awaiting_confirmation'].includes(j.status))
  const completedJobs = jobs.filter(j => j.status === 'completed')
  const totalBids     = jobs.reduce((s, j) => s + (j.bids?.length || 0), 0)

  const card = (children, style = {}) => (
    <div style={{
      background: '#fff', borderRadius: '14px',
      border: '1px solid #E5E7EB', ...style
    }}>
      {children}
    </div>
  )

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
                Client Dashboard
              </div>
              <h1 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#fff', margin: '0 0 6px', letterSpacing: '-0.5px' }}>
                {greeting()}, {user?.full_name?.split(' ')[0]} 👋
              </h1>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', margin: 0 }}>
                Here's what's happening on JobsLink today
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => navigate('/notifications')}
                style={{
                  width: 40, height: 40, borderRadius: '10px',
                  background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                <FiBell size={17} color="#fff" />
              </button>
              <button
                onClick={() => navigate('/jobs/post')}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '0 1.2rem', height: 40, borderRadius: '10px',
                  background: Y, border: 'none', cursor: 'pointer',
                  fontSize: '13px', fontWeight: '700', color: D
                }}
              >
                <FiPlusCircle size={15} /> Post a job
              </button>
            </div>
          </div>

          {/* MINI STATS IN HEADER */}
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {[
              { label: 'Active jobs',   value: activeJobs.length },
              { label: 'Total bids',    value: totalBids },
              { label: 'Completed',     value: completedJobs.length },
              { label: 'Wallet',        value: `₦${Number(wallet?.available_balance || 0).toLocaleString()}` }
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '1.3rem', fontWeight: '900', color: i === 3 ? Y : '#fff' }}>{s.value}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── STATS ROW ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '1.5rem' }}>
          {[
            { label: 'Active jobs',       value: activeJobs.length,       icon: FiBriefcase,   color: '#2563EB', bg: '#DBEAFE' },
            { label: 'Wallet balance',    value: `₦${Number(wallet?.available_balance || 0).toLocaleString()}`, icon: FiDollarSign, color: G, bg: '#DCFCE7' },
            { label: 'Bids received',     value: totalBids,               icon: FiClock,       color: '#D97706', bg: '#FEF3C7' },
            { label: 'Completed',         value: completedJobs.length,    icon: FiCheckCircle, color: G,         bg: '#DCFCE7' }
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
                <div style={{
                  width: 38, height: 38, borderRadius: '10px',
                  background: stat.bg, display: 'flex',
                  alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon size={18} color={stat.color} />
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem' }}>
          <div>
            {/* ── ESCROW BANNER ── */}
            <div style={{
              background: '#F0FDF4', border: '1px solid #DCFCE7',
              borderRadius: '12px', padding: '1rem 1.2rem',
              display: 'flex', alignItems: 'center', gap: '10px',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: '10px',
                background: '#DCFCE7', display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <FiLock size={17} color={G} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#15803D' }}>Payments are 100% protected</div>
                <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>Money stays in escrow until you confirm work is done</div>
              </div>
            </div>

            {/* ── ACTIVE JOBS ── */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ fontSize: '15px', fontWeight: '800', color: D }}>Active jobs</div>
              <Link to="/jobs" style={{ fontSize: '12px', color: G, fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                View all <FiArrowRight size={12} />
              </Link>
            </div>

            {activeJobs.length === 0 ? (
              <div style={{
                background: '#fff', border: '1px solid #E5E7EB',
                borderRadius: '14px', padding: '3rem', textAlign: 'center'
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '16px',
                  background: '#F0FDF4', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem'
                }}>
                  <FiBriefcase size={24} color={G} />
                </div>
                <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '6px', color: D }}>No active jobs</div>
                <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.2rem' }}>Post a job and get matched with skilled workers</div>
                <Link to="/jobs/post" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: G, color: '#fff', padding: '8px 20px',
                  borderRadius: '8px', textDecoration: 'none',
                  fontSize: '13px', fontWeight: '700'
                }}>
                  <FiPlusCircle size={14} /> Post your first job
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {activeJobs.slice(0, 5).map(job => {
                  const urgency = urgencyStyles[job.urgency] || urgencyStyles.scheduled
                  const status  = statusStyles[job.status]   || statusStyles.open
                  return (
                    <Link key={job.id} to={`/jobs/${job.id}`} style={{ textDecoration: 'none' }}>
                      <div style={{
                        background: '#fff', border: '1px solid #E5E7EB',
                        borderRadius: '12px', padding: '1rem 1.2rem',
                        display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', gap: '1rem',
                        transition: 'border-color 0.15s', cursor: 'pointer'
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
                          <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#888' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <FiMapPin size={10} /> {job.state}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <FiMessageSquare size={10} /> {job.bids?.length || 0} bids
                            </span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px', flexShrink: 0 }}>
                          <div style={{ fontSize: '14px', fontWeight: '800', color: G }}>
                            {job.budget_max ? `₦${Number(job.budget_max).toLocaleString()}` : 'Negotiable'}
                          </div>
                          <span style={{ fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '100px', background: status.bg, color: status.color }}>
                            {status.label}
                          </span>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* WALLET CARD */}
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
                  Fund wallet
                </Link>
                <Link to="/wallet" style={{
                  flex: 1, textAlign: 'center',
                  background: 'rgba(255,255,255,0.15)',
                  color: '#fff', padding: '7px', borderRadius: '8px',
                  fontSize: '12px', fontWeight: '700', textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.25)'
                }}>
                  History
                </Link>
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div style={{ background: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '1.2rem' }}>
              <div style={{ fontSize: '13px', fontWeight: '800', color: D, marginBottom: '1rem' }}>Quick actions</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {quickActions.map((a, i) => {
                  const Icon = a.icon
                  return (
                    <Link key={i} to={a.path} style={{ textDecoration: 'none' }}>
                      <div style={{
                        background: a.bg, borderRadius: '10px',
                        padding: '0.8rem', textAlign: 'center', cursor: 'pointer'
                      }}>
                        <Icon size={20} color={a.color} style={{ marginBottom: '5px' }} />
                        <div style={{ fontSize: '11px', fontWeight: '700', color: a.color }}>{a.label}</div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* RECENT STATS */}
            <div style={{ background: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '1.2rem' }}>
              <div style={{ fontSize: '13px', fontWeight: '800', color: D, marginBottom: '1rem' }}>Spending overview</div>
              {[
                { label: 'Total spent',   value: `₦${Number(wallet?.total_spent || 0).toLocaleString()}`,   color: '#DC2626' },
                { label: 'In escrow',     value: `₦${Number(wallet?.pending_balance || 0).toLocaleString()}`, color: '#D97706' },
                { label: 'Jobs posted',   value: jobs.length,                                                 color: D }
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '8px 0', borderBottom: i < 2 ? '1px solid #F3F4F6' : 'none'
                }}>
                  <span style={{ fontSize: '12px', color: '#888' }}>{item.label}</span>
                  <span style={{ fontSize: '13px', fontWeight: '800', color: item.color }}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* POST JOB CTA */}
            <div style={{
              background: Y, borderRadius: '14px',
              padding: '1.3rem', textAlign: 'center'
            }}>
              <div style={{ fontSize: '14px', fontWeight: '900', color: D, marginBottom: '6px' }}>
                Need something done?
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(15,23,42,0.7)', marginBottom: '1rem' }}>
                Post a job and get bids from verified workers in minutes
              </div>
              <Link to="/jobs/post" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '6px', background: D, color: '#fff',
                padding: '9px', borderRadius: '9px',
                textDecoration: 'none', fontSize: '13px', fontWeight: '700'
              }}>
                <FiPlusCircle size={14} /> Post a job now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}