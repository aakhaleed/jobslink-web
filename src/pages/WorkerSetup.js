import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { FiTool, FiUser, FiMapPin, FiCheckCircle, FiArrowRight } from 'react-icons/fi'

const categories = [
  { value: 'mechanic', label: 'Mechanic' },
  { value: 'barber', label: 'Barber' },
  { value: 'carpenter', label: 'Carpenter' },
  { value: 'plumber', label: 'Plumber' },
  { value: 'electrician', label: 'Electrician' },
  { value: 'ac_repair', label: 'AC Repair' },
  { value: 'painter', label: 'Painter' },
  { value: 'cleaner', label: 'Cleaner' },
  { value: 'delivery', label: 'Delivery' },
  { value: 'generator_repair', label: 'Generator Repair' },
  { value: 'tailor', label: 'Tailor' },
  { value: 'phone_repair', label: 'Phone Repair' },
  { value: 'welder', label: 'Welder' },
  { value: 'other', label: 'Other' }
]

const nigerianStates = [
  'Abuja','Lagos','Kano','Rivers','Oyo','Kaduna','Enugu','Delta',
  'Anambra','Ogun','Imo','Edo','Kwara','Kogi','Benue','Plateau',
  'Adamawa','Akwa Ibom','Bauchi','Bayelsa','Borno','Cross River',
  'Ebonyi','Ekiti','Gombe','Jigawa','Kebbi','Katsina','Nasarawa',
  'Niger','Ondo','Osun','Sokoto','Taraba','Yobe','Zamfara'
]

export default function WorkerSetup() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    category: '',
    skills: '',
    experience_years: '',
    bio: '',
    hourly_rate: '',
    state: user?.state || '',
    is_available: true
  })

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get('/auth/me')
        const profile = res.data.data.user?.workerProfile
        if (profile) {
          setForm(prev => ({
            ...prev,
            category: profile.category || '',
            skills: Array.isArray(profile.skills) ? profile.skills.join(', ') : '',
            experience_years: profile.experience_years || '',
            bio: profile.bio || '',
            hourly_rate: profile.hourly_rate || '',
            is_available: profile.is_available !== false
          }))
        }
      } catch (err) {
        console.error(err)
      }
    }
    loadProfile()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const nextStep = () => {
    if (step === 1 && !form.category) {
      toast.error('Please select your expertise')
      return
    }
    if (step === 2 && !form.bio) {
      toast.error('Please write a short bio')
      return
    }
    setStep(step + 1)
  }

  const handleSubmit = async () => {
    if (!form.state) {
      toast.error('Please select your state')
      return
    }
    setLoading(true)
    try {
      await api.put('/auth/workers/profile', {
        category: form.category,
        bio: form.bio,
        hourly_rate: parseFloat(form.hourly_rate) || 0,
        experience_years: parseInt(form.experience_years) || 0,
        is_available: form.is_available,
        state: form.state,
        skills: form.skills
          ? form.skills.split(',').map(s => s.trim())
          : []
      })
      toast.success('Profile updated successfully!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update profile')
    } finally {
      setLoading(false)
    }
  }

  const inp = {
    width: '100%', padding: '0.65rem 0.9rem',
    borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)',
    fontSize: '13px', outline: 'none', background: '#fff'
  }

  const steps = [
    { id: 1, title: 'Expertise', icon: FiTool },
    { id: 2, title: 'About you', icon: FiUser },
    { id: 3, title: 'Rate & location', icon: FiMapPin }
  ]
  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem', maxWidth: '600px' }}>

        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '4px' }}>
            Complete your profile
          </div>
          <div style={{ fontSize: '13px', color: '#888' }}>
            A complete profile gets you 5x more jobs on JobsLink
          </div>
        </div>

        <div style={{ display: 'flex', marginBottom: '2rem' }}>
          {steps.map((s, i) => {
            const Icon = s.icon
            const isDone = step > s.id
            const isActive = step === s.id
            return (
              <div key={s.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                {i < steps.length - 1 && (
                  <div style={{ position: 'absolute', top: '18px', left: '50%', width: '100%', height: '2px', background: isDone ? '#0F6E56' : '#e0e0e0', zIndex: 0 }} />
                )}
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: isDone || isActive ? '#0F6E56' : '#f0f0f0', color: isDone || isActive ? '#fff' : '#888', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, marginBottom: '6px' }}>
                  {isDone ? <FiCheckCircle size={16} /> : <Icon size={16} />}
                </div>
                <div style={{ fontSize: '11px', fontWeight: isActive ? '700' : '500', color: isActive ? '#0F6E56' : '#888', textAlign: 'center' }}>
                  {s.title}
                </div>
              </div>
            )
          })}
        </div>

        {step === 1 && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '1.8rem' }}>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px' }}>What is your main skill?</div>
            <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>Choose the service you provide most</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '1.5rem' }}>
              {categories.map(cat => (
                <div
                  key={cat.value}
                  onClick={() => setForm({ ...form, category: cat.value })}
                  style={{ padding: '0.75rem 1rem', borderRadius: '10px', border: form.category === cat.value ? '1.5px solid #0F6E56' : '1.5px solid rgba(0,0,0,0.08)', background: form.category === cat.value ? '#f0faf6' : '#fff', cursor: 'pointer', fontSize: '13px', fontWeight: form.category === cat.value ? '600' : '400', color: form.category === cat.value ? '#0F6E56' : '#333' }}
                >
                  {cat.label}
                </div>
              ))}
            </div>
            <div style={{ marginBottom: '1.2rem' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>Additional skills (optional)</label>
              <input name="skills" value={form.skills} onChange={handleChange} placeholder="e.g. welding, painting (comma separated)" style={inp} />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>Years of experience</label>
              <select name="experience_years" value={form.experience_years} onChange={handleChange} style={inp}>
                <option value="">Select...</option>
                {[1,2,3,4,5,6,7,8,9,10,15,20].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'year' : 'years'}</option>
                ))}
              </select>
            </div>
            <button onClick={nextStep} style={{ width: '100%', padding: '0.75rem', background: '#0F6E56', color: '#fff', border: 'none', borderRadius: '9px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              Continue <FiArrowRight size={16} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '1.8rem' }}>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px' }}>Tell clients about yourself</div>
            <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>A good bio gets you hired faster</div>
            <div style={{ marginBottom: '1.2rem' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>Your bio</label>
              <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Describe your experience and why clients should hire you..." rows={5} style={{ ...inp, resize: 'vertical' }} />
            </div>
            <div style={{ background: '#f0faf6', border: '1px solid #E1F5EE', borderRadius: '10px', padding: '0.9rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#085041', marginBottom: '6px' }}>Tips for a great bio:</div>
              {['Mention how many years of experience you have', 'List the specific services you offer', 'Say what makes you different from others', 'Keep it honest and professional'].map((tip, i) => (
                <div key={i} style={{ fontSize: '11px', color: '#0F6E56', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '3px' }}>
                  <FiCheckCircle size={10} /> {tip}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, padding: '0.75rem', background: '#f0f0f0', color: '#555', border: 'none', borderRadius: '9px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Back</button>
              <button onClick={nextStep} style={{ flex: 2, padding: '0.75rem', background: '#0F6E56', color: '#fff', border: 'none', borderRadius: '9px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                Continue <FiArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '1.8rem' }}>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px' }}>Set your rate and location</div>
            <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>Clients use this to find and hire you</div>
            <div style={{ marginBottom: '1.2rem' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>Hourly rate in Naira</label>
              <input type="number" name="hourly_rate" value={form.hourly_rate} onChange={handleChange} placeholder="e.g. 3500" style={inp} />
              <div style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>Average: 2,000 to 10,000 per hour</div>
            </div>
            <div style={{ marginBottom: '1.2rem' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>Your state</label>
              <select name="state" value={form.state} onChange={handleChange} style={inp}>
                <option value="">Select your state...</option>
                {nigerianStates.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '8px' }}>Availability</div>
              <div onClick={() => setForm({ ...form, is_available: !form.is_available })} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <div style={{ width: '44px', height: '24px', borderRadius: '100px', background: form.is_available ? '#0F6E56' : '#ddd', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '2px', left: form.is_available ? '22px' : '2px', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>Available for work</div>
                  <div style={{ fontSize: '11px', color: '#888' }}>Turn off if you are not taking new jobs</div>
                </div>
              </div>
            </div>
            <div style={{ background: '#f0faf6', border: '1px solid #E1F5EE', borderRadius: '10px', padding: '0.9rem', marginBottom: '1.5rem', fontSize: '12px', color: '#085041' }}>
              Workers with complete profiles appear first in Quick Match results
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setStep(2)} style={{ flex: 1, padding: '0.75rem', background: '#f0f0f0', color: '#555', border: 'none', borderRadius: '9px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Back</button>
              <button onClick={handleSubmit} disabled={loading} style={{ flex: 2, padding: '0.75rem', background: loading ? '#ccc' : '#0F6E56', color: '#fff', border: 'none', borderRadius: '9px', fontSize: '14px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <FiCheckCircle size={16} />
                {loading ? 'Saving...' : 'Save profile'}
              </button>
            </div>
          </div>
        )}

      </div>
    </Layout>
  )
}