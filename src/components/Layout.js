// src/components/Layout.js
import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import toast from 'react-hot-toast'
import {
  FiHome, FiBriefcase, FiPlusCircle, FiUsers,
  FiMessageSquare, FiDollarSign, FiUser, FiShield,
  FiHelpCircle, FiBell, FiMapPin, FiLogOut,
  FiChevronDown, FiSettings, FiClock, FiCheckCircle
} from 'react-icons/fi'
import { getNotifications } from '../api/notifications.api'

const clientNav = [
  { label: 'Home', path: '/dashboard', icon: FiHome },
  { label: 'Browse Jobs', path: '/jobs', icon: FiBriefcase },
  { label: 'Post a Job', path: '/jobs/post', icon: FiPlusCircle },
  { label: 'Find Workers', path: '/workers', icon: FiUsers },
  { label: 'Ongoing Jobs', path: '/ongoing', icon: FiClock },
  { label: 'Completed Jobs', path: '/completed', icon: FiCheckCircle },
  { label: 'Messages', path: '/chat', icon: FiMessageSquare },
  { label: 'Wallet', path: '/wallet', icon: FiDollarSign },
  { label: 'Profile', path: '/profile', icon: FiUser },
]

const workerNav = [
  { label: 'Dashboard', path: '/dashboard', icon: FiHome },
  { label: 'Find Jobs', path: '/jobs', icon: FiBriefcase },
  { label: 'Ongoing Jobs', path: '/ongoing', icon: FiClock },
  { label: 'Completed Jobs', path: '/completed', icon: FiCheckCircle },
  { label: 'Messages', path: '/chat', icon: FiMessageSquare },
  { label: 'Earnings', path: '/wallet', icon: FiDollarSign },
  { label: 'My Profile', path: '/profile', icon: FiUser },
]

export default function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [showMenu, setShowMenu] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

useEffect(() => {
  const fetchUnread = async () => {
    try {
      const res = await getNotifications()
      setUnreadCount(res.data.data.unread_count || 0)
    } catch (err) {
      console.error(err)
    }
  }
  fetchUnread()
}, [])

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const navItems = user?.role === 'worker' ? workerNav : clientNav

  return (
    <div style={{
      display: 'grid',
      gridTemplateRows: '56px 1fr',
      height: '100vh',
      overflow: 'hidden'
    }}>

      {/* TOP BAR */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem'
      }}>
        {/* LOGO */}
        <div style={{
          fontSize: '1.3rem',
          fontWeight: '800',
          color: '#0F6E56'
        }}>
          Jobs<span style={{ color: '#EF9F27' }}>Link</span>
        </div>

        {/* LOCATION */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontSize: '12px',
          color: '#888',
          background: '#f7f8f6',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '100px',
          padding: '5px 12px'
        }}>
          <FiMapPin size={12} />
          {user?.state || 'Nigeria'}
        </div>

        {/* RIGHT SIDE */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>

          {/* NOTIFICATIONS */}
          <Link to="/notifications" style={{
  width: '36px', height: '36px',
  borderRadius: '50%',
  background: '#f7f8f6',
  border: '1px solid rgba(0,0,0,0.08)',
  display: 'flex', alignItems: 'center',
  justifyContent: 'center', cursor: 'pointer',
  position: 'relative', color: '#555',
  textDecoration: 'none'
}}>
  <FiBell size={16} />
  {unreadCount > 0 && (
    <div style={{
      position: 'absolute', top: '-4px', right: '-4px',
      background: '#E24B4A', color: '#fff',
      fontSize: '9px', fontWeight: '700',
      width: '16px', height: '16px',
      borderRadius: '50%',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center',
      border: '1.5px solid #fff'
    }}>
      {unreadCount > 9 ? '9+' : unreadCount}
    </div>
  )}
</Link>

          {/* USER MENU */}
          <div style={{ position: 'relative' }}>
            <div
              onClick={() => setShowMenu(!showMenu)}
              style={{
                display: 'flex', alignItems: 'center',
                gap: '7px', cursor: 'pointer',
                padding: '5px 10px',
                borderRadius: '100px',
                border: '1px solid rgba(0,0,0,0.08)',
                background: '#f7f8f6'
              }}
            >
              <div style={{
                width: '26px', height: '26px',
                borderRadius: '50%',
                background: '#0F6E56', color: '#fff',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px', fontWeight: '700'
              }}>
                {user?.full_name?.charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#333' }}>
                {user?.full_name?.split(' ')[0]}
              </span>
              <FiChevronDown size={12} color="#888" />
            </div>

            {showMenu && (
              <div style={{
                position: 'absolute', right: 0, top: '44px',
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px', padding: '0.5rem',
                minWidth: '180px', zIndex: 100,
                boxShadow: '0 8px 30px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  padding: '0.6rem 0.9rem',
                  borderBottom: '1px solid rgba(0,0,0,0.06)',
                  marginBottom: '4px'
                }}>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>
                    {user?.full_name}
                  </div>
                  <div style={{
                    fontSize: '11px', color: '#888',
                    marginTop: '2px', textTransform: 'capitalize'
                  }}>
                    {user?.role} account
                  </div>
                </div>

                {[
                  { icon: FiUser, label: 'Profile', path: '/profile' },
                  { icon: FiSettings, label: 'Settings', path: '/settings' },
                ].map(item => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setShowMenu(false)}
                    style={{
                      display: 'flex', alignItems: 'center',
                      gap: '8px', padding: '7px 0.9rem',
                      fontSize: '13px', color: '#333',
                      textDecoration: 'none', borderRadius: '8px',
                      transition: 'background 0.12s'
                    }}
                  >
                    <item.icon size={14} />
                    {item.label}
                  </Link>
                ))}

                <div
                  onClick={handleLogout}
                  style={{
                    display: 'flex', alignItems: 'center',
                    gap: '8px', padding: '7px 0.9rem',
                    fontSize: '13px', color: '#A32D2D',
                    cursor: 'pointer', borderRadius: '8px',
                    marginTop: '4px',
                    borderTop: '1px solid rgba(0,0,0,0.06)',
                    paddingTop: '10px'
                  }}
                >
                  <FiLogOut size={14} />
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BODY */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '210px 1fr',
        overflow: 'hidden'
      }}>

        {/* SIDEBAR */}
        <div style={{
          background: '#fff',
          borderRight: '1px solid rgba(0,0,0,0.08)',
          padding: '1rem 0',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column'
        }}>

          {/* USER INFO */}
          <div style={{
            margin: '0 0.75rem 1rem',
            background: '#f0faf6',
            border: '1px solid #E1F5EE',
            borderRadius: '10px',
            padding: '0.75rem'
          }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{
                width: '32px', height: '32px',
                borderRadius: '50%', background: '#0F6E56',
                color: '#fff', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontSize: '12px', fontWeight: '700', flexShrink: 0
              }}>
                {user?.full_name?.charAt(0)}
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: '600' }}>
                  {user?.full_name?.split(' ')[0]}
                </div>
                <div style={{
                  fontSize: '10px', color: '#0F6E56',
                  fontWeight: '600', textTransform: 'capitalize'
                }}>
                  {user?.role}
                </div>
              </div>
            </div>
          </div>

          {/* NAV LABEL */}
          <div style={{
            fontSize: '10px', fontWeight: '700',
            letterSpacing: '1.2px', textTransform: 'uppercase',
            color: '#aaa', padding: '0 1.2rem',
            marginBottom: '0.3rem'
          }}>
            Main menu
          </div>

          {/* NAV ITEMS */}
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex', alignItems: 'center',
                  gap: '9px', padding: '9px 14px',
                  margin: '1px 6px', borderRadius: '9px',
                  fontSize: '13px', fontWeight: '500',
                  textDecoration: 'none',
                  color: isActive ? '#fff' : '#555',
                  background: isActive ? '#0F6E56' : 'transparent',
                  transition: 'all 0.12s'
                }}
              >
                <Icon
                  size={16}
                  color={isActive ? '#fff' : '#888'}
                />
                {item.label}
              </Link>
            )
          })}

          {/* DIVIDER */}
          <div style={{
            borderTop: '1px solid rgba(0,0,0,0.06)',
            margin: '0.8rem 0.75rem',
          }} />

          {/* SECONDARY NAV */}
          <div style={{
            fontSize: '10px', fontWeight: '700',
            letterSpacing: '1.2px', textTransform: 'uppercase',
            color: '#aaa', padding: '0 1.2rem',
            marginBottom: '0.3rem'
          }}>
            Support
          </div>

          {[
            { label: 'Trust & Safety', icon: FiShield, path: '/safety' },
            { label: 'Help Centre', icon: FiHelpCircle, path: '/help' }
          ].map(item => {
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex', alignItems: 'center',
                  gap: '9px', padding: '9px 14px',
                  margin: '1px 6px', borderRadius: '9px',
                  fontSize: '13px', fontWeight: '500',
                  textDecoration: 'none', color: '#555'
                }}
              >
                <Icon size={16} color="#888" />
                {item.label}
              </Link>
            )
          })}

          {/* LOGOUT AT BOTTOM */}
          <div style={{ marginTop: 'auto', padding: '0 0.75rem 0.5rem' }}>
            <div
              onClick={handleLogout}
              style={{
                display: 'flex', alignItems: 'center',
                gap: '9px', padding: '9px 14px',
                borderRadius: '9px', fontSize: '13px',
                fontWeight: '500', color: '#A32D2D',
                cursor: 'pointer', transition: 'all 0.12s'
              }}
            >
              <FiLogOut size={16} color="#A32D2D" />
              Logout
            </div>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div style={{ overflowY: 'auto', height: '100%' }}>
          {children}
        </div>
      </div>
    </div>
  )
}