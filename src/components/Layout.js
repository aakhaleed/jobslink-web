// src/components/Layout.js
// This is the shell that wraps all pages after login.
// It contains the sidebar navigation and top bar.

import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import toast from 'react-hot-toast'

const navItems = [
  { label: 'Home', path: '/dashboard', icon: '🏠' },
  { label: 'Browse Jobs', path: '/jobs', icon: '💼' },
  { label: 'Post a Job', path: '/jobs/post', icon: '➕' },
  { label: 'Find Workers', path: '/workers', icon: '👷' },
  { label: 'Messages', path: '/chat', icon: '💬' },
  { label: 'Wallet', path: '/wallet', icon: '💰' },
  { label: 'Profile', path: '/profile', icon: '👤' },
]

export default function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [showMenu, setShowMenu] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateRows: '52px 1fr',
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
        <div style={{
          fontSize: '1.3rem',
          fontWeight: '800',
          color: '#0F6E56',
          fontFamily: 'sans-serif'
        }}>
          Jobs<span style={{ color: '#EF9F27' }}>Link</span>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '12px',
          color: '#888',
          background: '#f7f8f6',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '100px',
          padding: '5px 12px'
        }}>
          📍 {user?.state || 'Nigeria'}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: '#0F6E56',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
              onClick={() => setShowMenu(!showMenu)}
            >
              {user?.full_name?.charAt(0).toUpperCase() || 'U'}
            </div>

            {showMenu && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: '40px',
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '10px',
                padding: '0.5rem',
                minWidth: '160px',
                zIndex: 100,
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  padding: '0.5rem 0.8rem',
                  fontSize: '13px',
                  fontWeight: '600',
                  borderBottom: '1px solid rgba(0,0,0,0.06)',
                  marginBottom: '4px'
                }}>
                  {user?.full_name}
                  <div style={{ fontSize: '11px', color: '#888', fontWeight: '400' }}>
                    {user?.role}
                  </div>
                </div>
                <Link
                  to="/profile"
                  style={{
                    display: 'block',
                    padding: '7px 0.8rem',
                    fontSize: '13px',
                    color: '#333',
                    textDecoration: 'none',
                    borderRadius: '7px'
                  }}
                  onClick={() => setShowMenu(false)}
                >
                  👤 Profile
                </Link>
                <div
                  onClick={handleLogout}
                  style={{
                    padding: '7px 0.8rem',
                    fontSize: '13px',
                    color: '#A32D2D',
                    cursor: 'pointer',
                    borderRadius: '7px'
                  }}
                >
                  🚪 Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BODY */}
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', overflow: 'hidden' }}>

        {/* SIDEBAR */}
        <div style={{
          background: '#fff',
          borderRight: '1px solid rgba(0,0,0,0.08)',
          padding: '0.8rem 0',
          overflowY: 'auto'
        }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '8px 12px',
                  margin: '1px 6px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '500',
                  textDecoration: 'none',
                  color: isActive ? '#fff' : '#666',
                  background: isActive ? '#0F6E56' : 'transparent',
                  transition: 'all 0.12s'
                }}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </div>

        {/* PAGE CONTENT */}
        <div style={{ overflowY: 'auto', height: '100%' }}>
          {children}
        </div>

      </div>
    </div>
  )
}