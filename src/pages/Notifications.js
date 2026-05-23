import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { getNotifications, markAllRead, clearAll, markRead } from '../api/notifications.api'
import toast from 'react-hot-toast'
import { FiBell, FiBriefcase, FiDollarSign, FiMessageSquare, FiCheckCircle, FiAlertCircle, FiTrash2, FiCheck } from 'react-icons/fi'

const notifStyles = {
  bid_received: { icon: FiBriefcase, bg: '#E6F1FB', color: '#0C447C' },
  bid_accepted: { icon: FiCheckCircle, bg: '#E1F5EE', color: '#085041' },
  bid_rejected: { icon: FiAlertCircle, bg: '#FCEBEB', color: '#791F1F' },
  job_assigned: { icon: FiBriefcase, bg: '#FAEEDA', color: '#633806' },
  job_completed: { icon: FiCheckCircle, bg: '#E1F5EE', color: '#085041' },
  payment_received: { icon: FiDollarSign, bg: '#E1F5EE', color: '#085041' },
  payment_released: { icon: FiDollarSign, bg: '#E1F5EE', color: '#085041' },
  escrow_funded: { icon: FiDollarSign, bg: '#FAEEDA', color: '#633806' },
  new_message: { icon: FiMessageSquare, bg: '#EEEDFE', color: '#3C3489' },
  dispute_opened: { icon: FiAlertCircle, bg: '#FCEBEB', color: '#791F1F' },
  general: { icon: FiBell, bg: '#F1EFE8', color: '#444' }
}

const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000)
  if (seconds < 60) return 'Just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  return `${Math.floor(seconds / 86400)}d ago`
}

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchNotifications() }, [])

  const fetchNotifications = async () => {
    try {
      const res = await getNotifications()
      setNotifications(res.data.data.notifications || [])
      setUnreadCount(res.data.data.unread_count || 0)
    } catch (err) {
      toast.error('Could not load notifications')
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAllRead = async () => {
    try {
      await markAllRead()
      setNotifications(notifications.map(n => ({ ...n, is_read: true })))
      setUnreadCount(0)
      toast.success('All notifications marked as read')
    } catch (err) {
      toast.error('Could not update notifications')
    }
  }

  const handleClearAll = async () => {
    try {
      await clearAll()
      setNotifications([])
      setUnreadCount(0)
      toast.success('All notifications cleared')
    } catch (err) {
      toast.error('Could not clear notifications')
    }
  }

  const handleMarkRead = async (id) => {
    try {
      await markRead(id)
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n))
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (err) {
      console.error(err)
    }
  }
  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem', maxWidth: '700px' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '3px' }}>
              Notifications
              {unreadCount > 0 && (
                <span style={{ marginLeft: '10px', background: '#E24B4A', color: '#fff', fontSize: '12px', fontWeight: '700', padding: '2px 8px', borderRadius: '100px' }}>
                  {unreadCount} new
                </span>
              )}
            </div>
            <div style={{ fontSize: '13px', color: '#888' }}>
              Stay updated on your jobs and payments
            </div>
          </div>
          {notifications.length > 0 && (
            <div style={{ display: 'flex', gap: '8px' }}>
              {unreadCount > 0 && (
                <button onClick={handleMarkAllRead} style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', background: '#fff', fontSize: '12px', fontWeight: '600', cursor: 'pointer', color: '#333' }}>
                  <FiCheck size={13} />
                  Mark all read
                </button>
              )}
              <button onClick={handleClearAll} style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', background: '#fff', fontSize: '12px', fontWeight: '600', cursor: 'pointer', color: '#A32D2D' }}>
                <FiTrash2 size={13} />
                Clear all
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', color: '#888', padding: '3rem', fontSize: '13px' }}>
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '4rem', textAlign: 'center', color: '#888' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#f7f8f6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
              <FiBell size={24} color="#ddd" />
            </div>
            <div style={{ fontSize: '14px', marginBottom: '4px' }}>No notifications yet</div>
            <div style={{ fontSize: '12px', color: '#aaa' }}>You will see updates about your jobs and payments here</div>
          </div>
        ) : (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', overflow: 'hidden' }}>
            {notifications.map((notif, i) => {
              const style = notifStyles[notif.type] || notifStyles.general
              const Icon = style.icon
              return (
                <div
                  key={notif.id}
                  onClick={() => !notif.is_read && handleMarkRead(notif.id)}
                  style={{ display: 'flex', gap: '12px', padding: '1rem 1.2rem', borderBottom: i < notifications.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none', background: notif.is_read ? '#fff' : '#fafffe', borderLeft: notif.is_read ? '3px solid transparent' : '3px solid #0F6E56', cursor: notif.is_read ? 'default' : 'pointer' }}
                >
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: style.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} color={style.color} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3px' }}>
                      <div style={{ fontSize: '13px', fontWeight: notif.is_read ? '500' : '700', color: '#111' }}>
                        {notif.title}
                      </div>
                      <div style={{ fontSize: '10px', color: '#aaa', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                        {timeAgo(notif.createdAt)}
                      </div>
                    </div>
                    <div style={{ fontSize: '12px', color: '#666', lineHeight: '1.5', marginBottom: '5px' }}>
                      {notif.message}
                    </div>
                    {notif.link && (
                      <a href={notif.link} style={{ fontSize: '11px', color: '#0F6E56', fontWeight: '600', display: 'inline-block', textDecoration: 'none' }}>
                        View details
                      </a>
                    )}
                  </div>
                  {!notif.is_read && (
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0F6E56', flexShrink: 0, marginTop: '6px' }} />
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </Layout>
  )
}