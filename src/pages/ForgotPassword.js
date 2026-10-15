import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { forgotPasswordRequest } from '../api/auth.api'
import toast from 'react-hot-toast'

const COLORS = {
  navy: '#0D1117',
  navy2: '#161B22',
  navy3: '#1E2530',
  yellow: '#F5A623',
  yellowDark: '#D4891A',
  textMuted: '#8B9299',
  textLight: '#C9D1D9',
  border: 'rgba(255,255,255,0.08)'
}

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [emailOrPhone, setEmailOrPhone] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const isEmail = emailOrPhone.includes('@')
      const payload = isEmail
        ? { email: emailOrPhone.trim().toLowerCase() }
        : { phone: emailOrPhone.trim() }

      const res = await forgotPasswordRequest(payload)
      const userId = res.data.data.user_id

      toast.success('Reset code sent!')
      navigate('/reset-password', { state: { userId, contact: emailOrPhone.trim() } })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send reset code')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: COLORS.navy,
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Inter', sans-serif",
      color: '#fff'
    }}>
      {/* NAV */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem 2rem',
        borderBottom: `1px solid ${COLORS.border}`
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, background: COLORS.yellow, borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill={COLORS.navy}>
              <path d="M10 2C10 2 6 5.5 6 10c0 1.7.5 3.2 1.3 4.5L4 18h3l2-2.5c.9.5 1.9.8 3 .8s2.1-.3 3-.8L17 18h3l-3.3-3.5C17.5 13.2 18 11.7 18 10c0-4.5-4-8-8-8zm0 2c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6 2.7-6 6-6z"/>
            </svg>
          </div>
          <div style={{ lineHeight: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: '-0.3px' }}>JobsLink</div>
            <div style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 1 }}>Linking Talent. Building Futures.</div>
          </div>
        </Link>
        <Link to="/login" style={{ fontSize: 13, color: COLORS.textMuted, textDecoration: 'none' }}>
          Remember your password? <strong style={{ color: COLORS.yellow }}>Sign in</strong>
        </Link>
      </nav>

      {/* PAGE */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 2rem' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14, background: 'rgba(245,166,35,0.12)',
            border: `1px solid rgba(245,166,35,0.25)`, display: 'flex', alignItems: 'center',
            justifyContent: 'center', marginBottom: '1.5rem'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={COLORS.yellow} strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 8 }}>Forgot password?</h2>
          <p style={{ fontSize: 14, color: COLORS.textMuted, marginBottom: '2rem', lineHeight: 1.6 }}>
            Enter your email or phone number and we'll send you a code to reset your password.
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: COLORS.textLight, marginBottom: 6 }}>
                Email or phone number
              </label>
              <div style={{ position: 'relative' }}>
                <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: COLORS.textMuted }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="7" r="4" /><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                </svg>
                <input
                  type="text"
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder="you@example.com or 0801..."
                  required
                  style={inputStyle}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', height: 48, background: loading ? COLORS.textMuted : COLORS.yellow,
                color: COLORS.navy, border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700,
                fontFamily: 'inherit', cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
              }}
            >
              {loading ? 'Sending code...' : 'Send reset code'}
              {!loading && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

const inputStyle = {
  width: '100%',
  height: 46,
  background: '#161B22',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 10,
  color: '#fff',
  fontSize: 14,
  fontFamily: 'inherit',
  padding: '0 14px 0 42px',
  outline: 'none'
}