import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api/auth.api'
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

const nigerianStates = [
  'Abuja', 'Lagos', 'Kano', 'Rivers', 'Oyo', 'Kaduna',
  'Enugu', 'Delta', 'Anambra', 'Ogun', 'Imo', 'Edo',
  'Kwara', 'Kogi', 'Benue', 'Plateau', 'Adamawa',
  'Akwa Ibom', 'Bauchi', 'Bayelsa', 'Borno', 'Cross River',
  'Ebonyi', 'Ekiti', 'Gombe', 'Jigawa', 'Kebbi', 'Katsina',
  'Nasarawa', 'Niger', 'Ondo', 'Osun', 'Sokoto', 'Taraba',
  'Yobe', 'Zamfara'
]

export default function Register() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    role: 'client',
    state: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const setRole = (role) => setForm({ ...form, role })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await registerUser(form)
      const { token, user } = res.data.data
      setAuth(user, token)
      toast.success('Account created successfully!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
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
          Already have an account? <strong style={{ color: COLORS.yellow }}>Sign in</strong>
        </Link>
      </nav>

      {/* PAGE */}
      <div className="jl-auth-grid" style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: 'calc(100vh - 64px)'
      }}>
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
            position: 'absolute', top: -80, right: -80, width: 320, height: 320,
            background: 'radial-gradient(circle, rgba(245,166,35,0.10) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(245,166,35,0.12)', border: '1px solid rgba(245,166,35,0.25)',
            color: COLORS.yellow, fontSize: 12, fontWeight: 600, padding: '5px 12px',
            borderRadius: 20, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1.5rem',
            position: 'relative', zIndex: 1, width: 'fit-content'
          }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><circle cx="5" cy="5" r="5"/></svg>
            Free to join
          </div>

          <h1 style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-1px', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
            Start earning<br />or hiring<br /><span style={{ color: COLORS.yellow }}>today.</span>
          </h1>
          <p style={{ fontSize: 15, color: COLORS.textMuted, lineHeight: 1.7, maxWidth: 340, marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
            Join Nigeria's fastest-growing platform connecting skilled workers with clients across 36 states.
          </p>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14, marginBottom: '2.5rem', position: 'relative', zIndex: 1, padding: 0 }}>
            {[
              {
                title: 'Verified & background-checked',
                desc: 'Every worker goes through our verification process before going live.',
                icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              },
              {
                title: 'Escrow-protected payments',
                desc: 'Your money is held safely until the job is done to your satisfaction.',
                icon: <><rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" /></>
              },
              {
                title: '5,000+ verified workers',
                desc: 'Plumbers, electricians, cleaners, carpenters, and more — near you.',
                icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>
              }
            ].map((perk, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{
                  width: 32, height: 32, background: 'rgba(245,166,35,0.12)', border: '1px solid rgba(245,166,35,0.2)',
                  borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={COLORS.yellow} strokeWidth="2">{perk.icon}</svg>
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: 14, fontWeight: 700, marginBottom: 2 }}>{perk.title}</strong>
                  <span style={{ fontSize: 12, color: COLORS.textMuted, lineHeight: 1.5 }}>{perk.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT PANEL */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', overflowY: 'auto' }}>
          <div style={{ width: '100%', maxWidth: 440, padding: '0.5rem 0' }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 6 }}>Create your account</h2>
            <p style={{ fontSize: 14, color: COLORS.textMuted, marginBottom: '1.75rem' }}>
              Already on JobsLink? <Link to="/login" style={{ color: COLORS.yellow, fontWeight: 600, textDecoration: 'none' }}>Sign in →</Link>
            </p>

            {/* Role toggle */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', background: COLORS.navy2,
              border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 4, marginBottom: '1.5rem', gap: 4
            }}>
              <button
                type="button"
                onClick={() => setRole('client')}
                style={roleBtnStyle(form.role === 'client')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
                I'm a Client
              </button>
              <button
                type="button"
                onClick={() => setRole('worker')}
                style={roleBtnStyle(form.role === 'worker')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
                I'm a Worker
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>Full name</label>
                <div style={{ position: 'relative' }}>
                  <svg style={iconStyle} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                  <input
                    type="text"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleChange}
                    placeholder="Khalid Abdullahi"
                    autoComplete="name"
                    required
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Email</label>
                  <div style={{ position: 'relative' }}>
                    <svg style={iconStyle} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                    </svg>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      style={inputStyle}
                    />
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Phone</label>
                  <div style={{ position: 'relative' }}>
                    <svg style={iconStyle} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.49 5.49l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="08012345678"
                      autoComplete="tel"
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>State</label>
                <div style={{ position: 'relative' }}>
                  <svg style={iconStyle} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                  <select
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    required
                    style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}
                  >
                    <option value="" disabled>Select your state...</option>
                    {nigerianStates.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={labelStyle}>Password</label>
                <div style={{ position: 'relative' }}>
                  <svg style={iconStyle} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min 8 characters"
                    autoComplete="new-password"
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
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  letterSpacing: '0.2px', marginBottom: '1.25rem'
                }}
              >
                {loading ? 'Creating account...' : 'Create account'}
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
                Verified accounts only
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: COLORS.textMuted }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={COLORS.yellow} strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                Data encrypted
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

const labelStyle = {
  display: 'block',
  fontSize: 13,
  fontWeight: 600,
  color: '#C9D1D9',
  marginBottom: 6
}

const iconStyle = {
  position: 'absolute',
  left: 14,
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#8B9299'
}

function roleBtnStyle(active) {
  return {
    padding: '10px 0',
    border: 'none',
    borderRadius: 9,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    background: active ? '#F5A623' : 'transparent',
    color: active ? '#0D1117' : '#8B9299',
    fontFamily: 'inherit',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7
  }
}