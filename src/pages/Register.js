// src/pages/Register.js
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api/auth.api'
import useAuthStore from '../store/authStore'
import toast from 'react-hot-toast'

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

  const nigerianStates = [
    'Abuja', 'Lagos', 'Kano', 'Rivers', 'Oyo', 'Kaduna',
    'Enugu', 'Delta', 'Anambra', 'Ogun', 'Imo', 'Edo',
    'Kwara', 'Kogi', 'Benue', 'Plateau', 'Adamawa',
    'Akwa Ibom', 'Bauchi', 'Bayelsa', 'Borno', 'Cross River',
    'Ebonyi', 'Ekiti', 'Gombe', 'Jigawa', 'Kebbi', 'Katsina',
    'Nasarawa', 'Niger', 'Ondo', 'Osun', 'Sokoto', 'Taraba',
    'Yobe', 'Zamfara'
  ]

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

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
      background: '#f7f8f6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '16px',
        border: '1px solid rgba(0,0,0,0.08)',
        padding: '2.5rem',
        width: '100%',
        maxWidth: '480px'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0F6E56' }}>
            Jobs<span style={{ color: '#EF9F27' }}>Link</span>
          </div>
          <div style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>
            Join 12,000+ Nigerians on JobsLink
          </div>
        </div>

        <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1.5rem' }}>
          Create your account
        </div>

        {/* Role selector */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          marginBottom: '1.5rem'
        }}>
          <div
            onClick={() => setForm({ ...form, role: 'client' })}
            style={{
              border: `2px solid ${form.role === 'client' ? '#0F6E56' : 'rgba(0,0,0,0.1)'}`,
              background: form.role === 'client' ? '#E1F5EE' : '#fff',
              borderRadius: '10px',
              padding: '0.9rem',
              cursor: 'pointer',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>🙋</div>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>I need a service</div>
            <div style={{ fontSize: '11px', color: '#888' }}>Hire workers</div>
          </div>
          <div
            onClick={() => setForm({ ...form, role: 'worker' })}
            style={{
              border: `2px solid ${form.role === 'worker' ? '#0F6E56' : 'rgba(0,0,0,0.1)'}`,
              background: form.role === 'worker' ? '#E1F5EE' : '#fff',
              borderRadius: '10px',
              padding: '0.9rem',
              cursor: 'pointer',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>👷</div>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>I offer a service</div>
            <div style={{ fontSize: '11px', color: '#888' }}>Find work & earn</div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>
              Full name
            </label>
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Khalid Abdullahi"
              required
              style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '14px', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '14px', outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="08012345678"
                style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '14px', outline: 'none' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>
              State
            </label>
            <select
              name="state"
              value={form.state}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '14px', outline: 'none', background: '#fff' }}
            >
              <option value="">Select your state...</option>
              {nigerianStates.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Min 8 characters"
              required
              style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '14px', outline: 'none' }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '0.75rem',
              background: loading ? '#ccc' : '#0F6E56',
              color: '#fff',
              border: 'none',
              borderRadius: '9px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Creating account...' : 'Create free account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '13px', color: '#888' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#0F6E56', fontWeight: '600' }}>
            Login here
          </Link>
        </div>
      </div>
    </div>
  )
}