// src/pages/PostJob.js
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { postJob } from '../api/jobs.api'
import toast from 'react-hot-toast'

const categories = [
  { value: 'mechanic', label: '🔧 Mechanic' },
  { value: 'barber', label: '✂️ Barber' },
  { value: 'carpenter', label: '🪚 Carpenter' },
  { value: 'plumber', label: '🪠 Plumber' },
  { value: 'electrician', label: '⚡ Electrician' },
  { value: 'ac_repair', label: '❄️ AC Repair' },
  { value: 'painter', label: '🎨 Painter' },
  { value: 'cleaner', label: '🧹 Cleaner' },
  { value: 'delivery', label: '🛵 Delivery' },
  { value: 'generator_repair', label: '⚙️ Generator Repair' },
  { value: 'tailor', label: '🧵 Tailor' },
  { value: 'phone_repair', label: '📱 Phone Repair' },
  { value: 'welder', label: '🔥 Welder' },
  { value: 'other', label: '🔨 Other' }
]

const nigerianStates = [
  'Abuja', 'Lagos', 'Kano', 'Rivers', 'Oyo', 'Kaduna',
  'Enugu', 'Delta', 'Anambra', 'Ogun', 'Imo', 'Edo',
  'Kwara', 'Kogi', 'Benue', 'Plateau', 'Adamawa',
  'Akwa Ibom', 'Bauchi', 'Bayelsa', 'Borno', 'Cross River',
  'Ebonyi', 'Ekiti', 'Gombe', 'Jigawa', 'Kebbi', 'Katsina',
  'Nasarawa', 'Niger', 'Ondo', 'Osun', 'Sokoto', 'Taraba',
  'Yobe', 'Zamfara'
]

export default function PostJob() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    urgency: 'scheduled',
    hire_type: 'bidding',
    budget_min: '',
    budget_max: '',
    address: '',
    state: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  if (!form.title || !form.description || !form.category || !form.state) {
    toast.error('Please fill in all required fields')
    return
  }
  setLoading(true)
  try {
    const res = await postJob(form)
    const jobId = res.data.data.job.id
    toast.success('Job posted successfully!')

    // If quick match redirect to quick match page
    // If bidding redirect to job detail page
    if (form.hire_type === 'quick_match') {
      navigate(`/quick-match/${jobId}`)
    } else {
      navigate(`/jobs/${jobId}`)
    }
  } catch (err) {
    toast.error(err.response?.data?.message || 'Could not post job')
  } finally {
    setLoading(false)
  }
}

  const inputStyle = {
    width: '100%',
    padding: '0.65rem 0.9rem',
    borderRadius: '9px',
    border: '1.5px solid rgba(0,0,0,0.1)',
    fontSize: '13px',
    outline: 'none',
    background: '#fff'
  }

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: '600',
    color: '#555',
    marginBottom: '6px'
  }

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem', maxWidth: '640px' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '3px' }}>
            Post a new job
          </div>
          <div style={{ fontSize: '13px', color: '#888' }}>
            Fill in the details and get bids from verified workers near you
          </div>
        </div>

        <div style={{
          background: '#fff',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '14px',
          padding: '1.8rem'
        }}>
          <form onSubmit={handleSubmit}>

            {/* CATEGORY */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Job category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                style={inputStyle}
              >
                <option value="">Select a category...</option>
                {categories.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>

            {/* TITLE */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Job title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Fix leaking kitchen tap urgently"
                required
                style={inputStyle}
              />
            </div>

            {/* DESCRIPTION */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Describe the job *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe exactly what needs to be done. The more detail you give, the better bids you'll receive..."
                required
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            {/* URGENCY */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Urgency *</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[
                  { value: 'emergency', label: '🔴 Emergency', bg: '#FCEBEB', color: '#791F1F' },
                  { value: 'same_day', label: '🟡 Same day', bg: '#FAEEDA', color: '#633806' },
                  { value: 'scheduled', label: '🟢 Scheduled', bg: '#E1F5EE', color: '#085041' }
                ].map(u => (
                  <div
                    key={u.value}
                    onClick={() => setForm({ ...form, urgency: u.value })}
                    style={{
                      padding: '7px 16px',
                      borderRadius: '100px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      border: `1.5px solid ${form.urgency === u.value ? u.color : 'rgba(0,0,0,0.1)'}`,
                      background: form.urgency === u.value ? u.bg : '#fff',
                      color: form.urgency === u.value ? u.color : '#888'
                    }}
                  >
                    {u.label}
                  </div>
                ))}
              </div>
            </div>

            {/* HIRE TYPE */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Hiring preference *</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {[
                  { value: 'bidding', title: '📋 Open bidding', desc: 'Workers send you proposals and prices' },
                  { value: 'quick_match', title: '⚡ Quick match', desc: 'Platform picks the best worker instantly' }
                ].map(h => (
                  <div
                    key={h.value}
                    onClick={() => setForm({ ...form, hire_type: h.value })}
                    style={{
                      border: `1.5px solid ${form.hire_type === h.value ? '#0F6E56' : 'rgba(0,0,0,0.1)'}`,
                      background: form.hire_type === h.value ? '#f0faf6' : '#fff',
                      borderRadius: '10px',
                      padding: '0.9rem',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '3px' }}>
                      {h.title}
                    </div>
                    <div style={{ fontSize: '11px', color: '#888' }}>{h.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* BUDGET */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Budget (₦)</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <input
                  name="budget_min"
                  value={form.budget_min}
                  onChange={handleChange}
                  placeholder="Min e.g. 5000"
                  type="number"
                  style={inputStyle}
                />
                <input
                  name="budget_max"
                  value={form.budget_max}
                  onChange={handleChange}
                  placeholder="Max e.g. 15000"
                  type="number"
                  style={inputStyle}
                />
              </div>
            </div>

            {/* LOCATION */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>State *</label>
              <select
                name="state"
                value={form.state}
                onChange={handleChange}
                required
                style={inputStyle}
              >
                <option value="">Select state...</option>
                {nigerianStates.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={labelStyle}>Address / Area</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="e.g. Wuse 2, Abuja"
                style={inputStyle}
              />
            </div>

            {/* ESCROW NOTE */}
            <div style={{
              background: '#f0faf6',
              border: '1px solid #E1F5EE',
              borderRadius: '9px',
              padding: '0.8rem 1rem',
              marginBottom: '1.2rem',
              fontSize: '12px',
              color: '#085041'
            }}>
              🔒 Payment will be held in escrow and only released after you confirm the job is completed.
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.8rem',
                background: loading ? '#ccc' : '#0F6E56',
                color: '#fff',
                border: 'none',
                borderRadius: '9px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Posting job...' : 'Post job and get bids →'}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  )
}