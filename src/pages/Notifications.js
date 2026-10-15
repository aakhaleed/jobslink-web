import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FiBell, FiBriefcase, FiCheckCircle, FiAlertCircle,
  FiDollarSign, FiMessageSquare, FiTrash2, FiCheck,
  FiZap, FiLock, FiRefreshCw
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import Layout from '../components/Layout'
import { getNotifications, markAllRead, clearAll, markRead } from '../api/notifications.api'
import useAuthStore from '../store/authStore'

const notifConfig = {
  bid_received:     { icon: FiBriefcase,    bg: '#EFF6FF', color: '#2563EB', label: 'New bid' },
  bid_accepted:     { icon: FiCheckCircle,  bg: '#DCFCE7', color: '#16A34A', label: 'Bid accepted' },
  bid_rejected:     { icon: FiAlertCircle,  bg: '#FEE2E2', color: '#DC2626', label: 'Bid rejected' },
  job_assigned:     { icon: FiZap,          bg: '#FEF3C7', color: '#D97706', label: 'Job assigned' },
  job_completed:    { icon: FiCheckCircle,  bg: '#DCFCE7', color: '#16A34A', label: 'Job completed' },
  job_cancelled:    { icon: FiAlertCircle,  bg: '#FEE2E2', color: '#DC2626', label: 'Job cancelled' },
  payment_received: { icon: FiDollarSign,   bg: '#DCFCE7', color: '#16A34A', label: 'Payment received' },
  payment_released: { icon: FiDollarSign,   bg: '#DCFCE7', color: '#16A34A', label: 'Payment released' },
  escrow_funded:    { icon: FiLock,         bg: '#FEF3C7', color: '#D97706', label: 'Escrow funded' },
  new_message:      { icon: FiMessageSquare,bg: '#F3E8FF', color: '#7C3AED', label: 'New message' },
  refund:           { icon: FiRefreshCw,    bg: '#DCFCE7', color: '#16A34A', label: 'Refund' },
  dispute_opened:   { icon: FiAlertCircle,  bg: '#FEE2E2', color: '#DC2626', label: 'Dispute opened' },
  general:          { icon: FiBell,         bg: '#F9FAFB', color: '#6B7280', label: 'Notification' }
}

const timeAgo = (date) => {
  const s = Math.floor((Date.now() - new Date(date)) / 1000)
  if (s < 60)    return 'Just now'
  if (s < 3600)  return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago`
}

export default function Notifications() {
  const navigate  = useNavigate()
  const { user }  = useAuthStore()
  const [notifications, setNotifications] = useState([])
  const [unreadCount,   setUnreadCount]   = useState(0)
  const [loading,       setLoading]       = useState(true)
  const [filter,        setFilter]        = useState('all')

  useEffect(() => { fetchNotifications() }, [])

  const fetchNotifications = async () => {
    try {
      const res = await getNotifications()
      setNotifications(res.data.data.notifications || [])
      setUnreadCount(res.data.data.unread_count || 0)
    } catch {
      toast.error('Could not load notifications')
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAllRead = async () => {
    try {
      await markAllRead()
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })))
      setUnreadCount(0)
      toast.success('All marked as read')
    } catch { toast.error('Could not update') }
  }

  const handleClearAll = async () => {
    if (!window.confirm('Clear all notifications?')) return
    try {
      await clearAll()
      setNotifications([])
      setUnreadCount(0)
      toast.success('Notifications cleared')
    } catch { toast.error('Could not clear') }
  }

  const handleMarkRead = async (id) => {
    try {
      await markRead(id)
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n))
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch { console.error('Mark read failed') }
  }

  // Smart routing based on notification type and user role
  const getRoute = (notif) => {
    const data   = notif.data || {}
    const jobId  = data.job_id
    const role   = user?.role

    if (notif.type === 'job_assigned' && role === 'worker') {
      // Check if this is a quick match hire request
      if (data.type === 'hire_request') {
        return `/hire-request/${jobId}`
      }
      return `/jobs/${jobId}`
    }

    if (notif.type === 'job_assigned' && role === 'client') {
      return `/jobs/${jobId}`
    }

    if (notif.type === 'new_message' && jobId) {
      return `/chat?job=${jobId}`
    }

    if (['bid_received', 'bid_accepted', 'bid_rejected'].includes(notif.type) && jobId) {
      return `/jobs/${jobId}`
    }

    if (['payment_released', 'payment_received', 'escrow_funded', 'refund'].includes(notif.type)) {
      return '/wallet'
    }

    if (notif.type === 'job_completed' && jobId) {
      return `/jobs/${jobId}`
    }

    if (notif.type === 'job_cancelled' && jobId) {
      return `/jobs/${jobId}`
    }

    // Fall back to the link field from backend
    if (notif.link) return notif.link

    return null
  }

  const handleNotifClick = async (notif) => {
    if (!notif.is_read) await handleMarkRead(notif.id)
    const route = getRoute(notif)
    if (route) navigate(route)
  }

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.is_read
    if (filter === 'jobs')   return ['job_assigned','job_completed','job_cancelled','bid_received','bid_accepted','bid_rejected'].includes(n.type)
    if (filter === 'payments') return ['payment_received','payment_released','escrow_funded','refund'].includes(n.type)
    if (filter === 'messages') return n.type === 'new_message'
    return true
  })

  const G = '#16A34A'

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem', maxWidth: '760px' }}>

        {/* HEADER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: '800', margin: 0 }}>Notifications</h1>
              {unreadCount > 0 && (
                <span style={{
                  background: '#DC2626', color: '#fff',
                  fontSize: '11px', fontWeight: '800',
                  padding: '2px 8px', borderRadius: '100px'
                }}>
                  {unreadCount} new
                </span>
              )}
            </div>
            <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>
              Stay updated on your jobs, payments and messages
            </p>
          </div>

          {notifications.length > 0 && (
            <div style={{ display: 'flex', gap: '8px' }}>
              {unreadCount > 0 && (
                <button onClick={handleMarkAllRead} style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '7px 14px', borderRadius: '8px',
                  border: '1px solid #E5E7EB', background: '#fff',
                  fontSize: '12px', fontWeight: '600', cursor: 'pointer', color: '#333'
                }}>
                  <FiCheck size={13} /> Mark all read
                </button>
              )}
              <button onClick={handleClearAll} style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                padding: '7px 14px', borderRadius: '8px',
                border: '1px solid #E5E7EB', background: '#fff',
                fontSize: '12px', fontWeight: '600', cursor: 'pointer', color: '#DC2626'
              }}>
                <FiTrash2 size={13} /> Clear all
              </button>
            </div>
          )}
        </div>

        {/* FILTER TABS */}
        <div style={{
          display: 'flex', gap: '6px', marginBottom: '1.2rem',
          background: '#F9FAFB', padding: '4px', borderRadius: '10px',
          width: 'fit-content'
        }}>
          {[
            { value: 'all',      label: 'All' },
            { value: 'unread',   label: 'Unread' },
            { value: 'jobs',     label: 'Jobs' },
            { value: 'payments', label: 'Payments' },
            { value: 'messages', label: 'Messages' },
          ].map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              style={{
                padding: '6px 14px', borderRadius: '7px', border: 'none',
                fontSize: '12px', fontWeight: '600', cursor: 'pointer',
                background: filter === f.value ? '#fff' : 'transparent',
                color: filter === f.value ? '#111' : '#888',
                boxShadow: filter === f.value ? '0 1px 4px rgba(0,0,0,0.08)' : 'none'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {loading ? (
          <div style={{
            background: '#fff', borderRadius: '14px',
            border: '1px solid #E5E7EB', padding: '3rem',
            textAlign: 'center', color: '#888', fontSize: '13px'
          }}>
            Loading notifications...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{
            background: '#fff', border: '1px solid #E5E7EB',
            borderRadius: '14px', padding: '4rem', textAlign: 'center'
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: '20px',
              background: '#F0FDF4', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1rem'
            }}>
              <FiBell size={26} color={G} />
            </div>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '6px' }}>
              {filter === 'all' ? 'No notifications yet' : `No ${filter} notifications`}
            </div>
            <div style={{ fontSize: '13px', color: '#888' }}>
              {filter === 'all'
                ? 'Updates about your jobs, payments and messages will appear here'
                : `Switch to "All" to see everything`}
            </div>
          </div>
        ) : (
          <div style={{
            background: '#fff', border: '1px solid #E5E7EB',
            borderRadius: '14px', overflow: 'hidden'
          }}>
            {filtered.map((notif, i) => {
              const cfg   = notifConfig[notif.type] || notifConfig.general
              const Icon  = cfg.icon
              const route = getRoute(notif)
              const isHireRequest = notif.type === 'job_assigned' &&
                notif.data?.type === 'hire_request' &&
                user?.role === 'worker'

              return (
                <div
                  key={notif.id}
                  onClick={() => handleNotifClick(notif)}
                  style={{
                    display: 'flex', gap: '14px', padding: '1rem 1.2rem',
                    borderBottom: i < filtered.length - 1 ? '1px solid #F3F4F6' : 'none',
                    background: notif.is_read ? '#fff' : '#F0FDF4',
                    borderLeft: notif.is_read ? '3px solid transparent' : `3px solid ${G}`,
                    cursor: route ? 'pointer' : 'default',
                    transition: 'background 0.15s'
                  }}
                  onMouseEnter={e => { if (route) e.currentTarget.style.background = '#F9FAFB' }}
                  onMouseLeave={e => { e.currentTarget.style.background = notif.is_read ? '#fff' : '#F0FDF4' }}
                >
                  {/* ICON */}
                  <div style={{
                    width: 44, height: 44, borderRadius: '12px',
                    background: cfg.bg, display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <Icon size={20} color={cfg.color} />
                  </div>

                  {/* CONTENT */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3px' }}>
                      <div style={{ fontSize: '13px', fontWeight: notif.is_read ? '500' : '700', color: '#111' }}>
                        {notif.title}
                      </div>
                      <div style={{ fontSize: '11px', color: '#AAA', whiteSpace: 'nowrap', marginLeft: '12px', flexShrink: 0 }}>
                        {timeAgo(notif.createdAt)}
                      </div>
                    </div>
                    <div style={{ fontSize: '12px', color: '#666', lineHeight: 1.55, marginBottom: '6px' }}>
                      {notif.message}
                    </div>

                    {/* HIRE REQUEST CTA */}
                    {isHireRequest && (
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        background: '#FEF3C7', color: '#D97706',
                        fontSize: '11px', fontWeight: '700',
                        padding: '4px 10px', borderRadius: '100px',
                        border: '1px solid #FDE68A'
                      }}>
                        <FiZap size={11} />
                        Tap to review hire request
                      </div>
                    )}

                    {/* REGULAR LINK */}
                    {route && !isHireRequest && (
                      <span style={{
                        fontSize: '11px', color: G,
                        fontWeight: '600', cursor: 'pointer'
                      }}>
                        View details →
                      </span>
                    )}
                  </div>

                  {/* UNREAD DOT */}
                  {!notif.is_read && (
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: G, flexShrink: 0, marginTop: '8px'
                    }} />
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* COUNT */}
        {notifications.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '12px', color: '#AAA' }}>
            {filtered.length} of {notifications.length} notifications
          </div>
        )}
      </div>
    </Layout>
  )
}