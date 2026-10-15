import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../api/auth.api'
import useAuthStore from '../store/authStore'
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

export default function Login() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await loginUser(form)
      const { token, user } = res.data.data
      setAuth(user, token)
      toast.success(`Welcome back ${user.full_name}!`)
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed')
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
        <Link to="/register" style={{ fontSize: 13, color: COLORS.textMuted, textDecoration: 'none' }}>
          Don't have an account? <strong style={{ color: COLORS.yellow }}>Sign up</strong>
        </Link>
      </nav>

      {/* PAGE */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: 'calc(100vh - 64px)'
      }}
      className="jl-auth-grid"
      >
        {/* LEFT PANEL */}
        <div className="jl-left-panel" style={{
          background: COLORS.navy2,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '3rem 4rem',
          borderRight: `1px solid ${COLORS.border}`,
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: -120, left: -120, width: 380, height: 380,
            background: 'radial-gradient(circle, rgba(245,166,35,0.12) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(245,166,35,0.12)', border: '1px solid rgba(245,166,35,0.25)',
              color: COLORS.yellow, fontSize: 12, fontWeight: 600, padding: '5px 12px',
              borderRadius: 20, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1.5rem'
            }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><circle cx="5" cy="5" r="5"/></svg>
              Trusted by 12,000+ Nigerians
            </div>
            <h1 style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-1px', marginBottom: '1rem' }}>
              Welcome<br />back to<br /><span style={{ color: COLORS.yellow }}>JobsLink.</span>
            </h1>
            <p style={{ fontSize: 15, color: COLORS.textMuted, lineHeight: 1.7, maxWidth: 340, marginBottom: '2.5rem' }}>
              Your next job or your next hire is just one login away. Thousands of verified workers and clients are waiting.
            </p>
          </div>

          <div style={{ background: COLORS.navy3, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: '1.25rem 1.5rem', position: 'relative', zIndex: 1 }}>
            <p style={{ fontSize: 14, color: COLORS.textLight, lineHeight: 1.6, marginBottom: '0.75rem' }}>
              <span style={{ color: COLORS.yellow, fontSize: 20, fontWeight: 800, display: 'block', marginBottom: 4 }}>"</span>
              Found a reliable plumber in 10 minutes. The escrow payment system gave me total peace of mind.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', background: COLORS.yellow,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, color: COLORS.navy
              }}>CA</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Chinedu A.</div>
                <div style={{ fontSize: 11, color: COLORS.textMuted }}>Lagos · Client</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 2rem' }}>
          <div style={{ width: '100%', maxWidth: 420 }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 6 }}>Sign in</h2>
            <p style={{ fontSize: 14, color: COLORS.textMuted, marginBottom: '2rem' }}>
              New here? <Link to="/register" style={{ color: COLORS.yellow, fontWeight: 600, textDecoration: 'none' }}>Create a free account →</Link>
            </p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: COLORS.textLight, marginBottom: 6 }}>
                  Email address
                </label>
                <div style={{ position: 'relative' }}>
                  <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: COLORS.textMuted }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                  </svg>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: COLORS.textLight, marginBottom: 6 }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: COLORS.textMuted }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    style={inputStyle}
                  />
                </div>
              </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: COLORS.textLight, marginBottom: 6 }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: COLORS.textMuted }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ textAlign: 'right', marginBottom: '1.5rem', marginTop: '-0.75rem' }}>
                <Link to="/forgot-password" style={{ fontSize: 13, color: COLORS.yellow, textDecoration: 'none', fontWeight: 600 }}>
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', height: 48, background: loading ? COLORS.textMuted : COLORS.yellow,
                  color: COLORS.navy, border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700,
                  fontFamily: 'inherit', cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  letterSpacing: '0.2px', marginBottom: '1.25rem'
                }}
              >
                {loading ? 'Signing in...' : 'Sign in'}
                {!loading && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                )}
              </button>
            </form>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, paddingTop: '1rem', borderTop: `1px solid ${COLORS.border}` }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: COLORS.textMuted }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={COLORS.yellow} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                Secure login
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: COLORS.textMuted }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={COLORS.yellow} strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                Escrow protected
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .jl-auth-grid { grid-template-columns: 1fr !important; }
          .jl-left-panel { display: none !important; }
        }
      `}</style>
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