import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FaWrench, FaBolt, FaBroom, FaHammer,
  FaCut, FaCar, FaMotorcycle, FaPaintRoller,
  FaShieldAlt, FaLock, FaStar, FaHeadset,
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin
} from 'react-icons/fa'

const G = '#16A34A'   // green
const Y = '#EAB308'   // yellow/amber
const D = '#0F172A'   // dark

const categories = [
  { icon: FaWrench,      name: 'Plumbing',     count: '1,234' },
  { icon: FaBolt,        name: 'Electrical',   count: '1,069' },
  { icon: FaBroom,       name: 'Cleaning',     count: '2,345' },
  { icon: FaHammer,      name: 'Carpentry',    count: '987' },
  { icon: FaPaintRoller, name: 'Painting',     count: '876' },
  { icon: FaCar,         name: 'Mechanic',     count: '654' },
  { icon: FaCut,         name: 'Barbing',      count: '1,100' },
  { icon: FaMotorcycle,  name: 'Delivery',     count: '3,200' },
]

const stats = [
  { value: '10,000+', label: 'Jobs Completed' },
  { value: '5,000+',  label: 'Verified Workers' },
  { value: '25,000+', label: 'Happy Clients' },
  { value: '36',      label: 'States Covered' },
]

const trustPoints = [
  { icon: FaShieldAlt, title: 'Verified Workers',   desc: 'All workers are verified and background checked' },
  { icon: FaLock,      title: 'Secure Payments',    desc: 'Your payments are safe with our escrow system' },
  { icon: FaStar,      title: 'Quality Guaranteed', desc: 'We ensure quality work or your money back' },
  { icon: FaHeadset,   title: '24/7 Support',       desc: "We're here to help anytime you need us" },
]

const testimonials = [
  { quote: 'Found a reliable plumber in 10 minutes. Great experience!', name: 'Chinedu A.', city: 'Lagos' },
  { quote: 'I get jobs every day on JobsLink. It has changed my life!', name: 'Aisha K.',   city: 'Kano' },
  { quote: 'The best platform to connect with trusted professionals.',  name: 'John D.',    city: 'Abuja' },
]

const navLinks = ['Find Jobs', 'Browse Workers', 'How It Works', 'About Us', 'Blog']

const footerCols = [
  { title: 'For Clients',  links: ['Post a Job', 'How It Works', 'Payment & Escrow', 'Safety Tips'] },
  { title: 'For Workers',  links: ['Find Jobs', 'How It Works', 'Success Tips', 'Help Center'] },
  { title: 'Company',      links: ['About Us', 'Careers', 'Blog', 'Contact Us'] },
]

export default function Landing() {
  const navigate  = useNavigate()
  const [search,  setSearch]  = useState('')
  const [location, setLocation] = useState('')

  const btn = (label, onClick, style = {}) => (
    <button onClick={onClick} style={{
      padding: '0.75rem 1.8rem', borderRadius: '8px',
      fontSize: '14px', fontWeight: '700', cursor: 'pointer',
      border: 'none', ...style
    }}>{label}</button>
  )

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#fff', color: D }}>

      {/* ── NAV ── */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 4rem', background: D,
        position: 'sticky', top: 0, zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: 32, height: 32, borderRadius: '8px',
            background: G, display: 'flex', alignItems: 'center',
            justifyContent: 'center'
          }}>
            <FaWrench size={14} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff', lineHeight: 1 }}>
              Jobs<span style={{ color: Y }}>Link</span>
            </div>
            <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.5px' }}>
              Linking Talent. Building Futures
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '2rem' }}>
          {navLinks.map(l => (
            <span key={l} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', cursor: 'pointer', fontWeight: '500' }}>
              {l}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          {btn('Login', () => navigate('/login'), {
            background: 'transparent', border: '1.5px solid rgba(255,255,255,0.3)',
            color: '#fff', padding: '0.6rem 1.4rem'
          })}
          {btn('Sign Up', () => navigate('/register'), {
            background: Y, color: D, padding: '0.6rem 1.4rem'
          })}
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{ background: D, padding: '5rem 4rem 4rem', position: 'relative', overflow: 'hidden' }}>
        {/* Background pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.03,
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          {/* LEFT */}
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: 'rgba(234,179,8,0.15)', color: Y,
              fontSize: '12px', fontWeight: '700', padding: '5px 14px',
              borderRadius: '100px', marginBottom: '1.5rem',
              border: '1px solid rgba(234,179,8,0.3)'
            }}>
              🇳🇬 Nigeria's #1 Service Marketplace
            </div>

            <h1 style={{
              fontSize: '3.2rem', fontWeight: '900', lineHeight: 1.1,
              letterSpacing: '-1.5px', color: '#fff', marginBottom: '1.2rem'
            }}>
              Find Trusted Workers.<br />
              Get Work.{' '}
              <span style={{ color: Y }}>Get Paid.</span>
            </h1>

            <p style={{
              fontSize: '1rem', color: 'rgba(255,255,255,0.65)',
              lineHeight: 1.75, maxWidth: '440px', marginBottom: '2.2rem'
            }}>
              JobsLink connects skilled workers with clients for quick jobs, fair pay, and real opportunities across Nigeria.
            </p>

            <div style={{ display: 'flex', gap: '14px', marginBottom: '3rem' }}>
              {btn('Post a Job', () => navigate('/register'), {
                background: G, color: '#fff', fontSize: '15px',
                padding: '0.85rem 2rem',
                boxShadow: '0 4px 20px rgba(22,163,74,0.4)'
              })}
              {btn('Find Work', () => navigate('/register'), {
                background: 'rgba(255,255,255,0.1)', color: '#fff',
                border: '1.5px solid rgba(255,255,255,0.25)',
                fontSize: '15px', padding: '0.85rem 2rem'
              })}
            </div>

            {/* MINI STATS */}
            <div style={{ display: 'flex', gap: '0', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
              {stats.map((s, i) => (
                <div key={s.label} style={{
                  paddingRight: i < stats.length - 1 ? '2rem' : 0,
                  marginRight: i < stats.length - 1 ? '2rem' : 0,
                  borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none'
                }}>
                  <div style={{ fontSize: '1.3rem', fontWeight: '900', color: Y }}>{s.value}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — WORKER CARD UI */}
          <div style={{ position: 'relative' }}>
            {/* TOP RATED BADGE */}
            <div style={{
              position: 'absolute', top: '-16px', left: '16px', zIndex: 2,
              background: '#fff', borderRadius: '12px', padding: '10px 16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              display: 'flex', alignItems: 'center', gap: '10px'
            }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: Y, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FaStar size={16} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: D }}>Top Rated Worker</div>
                <div style={{ fontSize: '10px', color: '#888' }}>4.9 (320 reviews)</div>
                <div style={{ color: Y, fontSize: '11px' }}>★★★★★</div>
              </div>
            </div>

            {/* MAIN CARD */}
            <div style={{
              background: 'rgba(255,255,255,0.06)', borderRadius: '20px',
              padding: '1.5rem', border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)', marginTop: '1rem'
            }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#fff', marginBottom: '1rem' }}>
                Available Workers Near You
              </div>

              {[
                { init: 'AO', name: 'Ade Okafor',   role: 'Mechanic',     rating: '4.9', price: '₦3,500/hr', color: G },
                { init: 'TK', name: 'Tunde Kalu',   role: 'Electrician',  rating: '4.8', price: '₦2,500/hr', color: '#2563EB' },
                { init: 'FN', name: 'Funke Nwosu',  role: 'Cleaner',      rating: '4.6', price: '₦1,800/hr', color: '#7C3AED' },
              ].map(w => (
                <div key={w.name} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '0.75rem 1rem', borderRadius: '12px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  marginBottom: '8px', cursor: 'pointer'
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: w.color, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '13px', fontWeight: '800', flexShrink: 0, position: 'relative'
                  }}>
                    {w.init}
                    <div style={{
                      position: 'absolute', bottom: 0, right: 0,
                      width: 10, height: 10, borderRadius: '50%',
                      background: '#22C55E', border: '2px solid #0F172A'
                    }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#fff' }}>{w.name}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>{w.role}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', color: Y, fontWeight: '700' }}>★ {w.rating}</div>
                    <div style={{ fontSize: '12px', fontWeight: '800', color: G }}>{w.price}</div>
                  </div>
                </div>
              ))}

              <button
                onClick={() => navigate('/register')}
                style={{
                  width: '100%', marginTop: '10px', padding: '0.75rem',
                  background: G, color: '#fff', border: 'none',
                  borderRadius: '10px', fontSize: '13px',
                  fontWeight: '700', cursor: 'pointer'
                }}
              >
                Find more workers →
              </button>
            </div>

            {/* JOB COMPLETED BADGE */}
            <div style={{
              position: 'absolute', bottom: '-16px', right: '16px',
              background: '#fff', borderRadius: '12px', padding: '12px 16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)', minWidth: '160px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: G, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: '#fff', fontSize: '10px', fontWeight: '900' }}>✓</span>
                </div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: D }}>Job Completed</div>
              </div>
              <div style={{ fontSize: '10px', color: '#888' }}>You earned</div>
              <div style={{ fontSize: '18px', fontWeight: '900', color: G }}>₦85,000</div>
              <div style={{ fontSize: '11px', color: G, cursor: 'pointer', marginTop: '4px' }}>View Details →</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SEARCH BAR ── */}
      <div style={{ background: '#fff', padding: '0 4rem' }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          background: '#fff', borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
          padding: '1.5rem 2rem', transform: 'translateY(-28px)',
          border: '1px solid rgba(0,0,0,0.06)'
        }}>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#888', marginBottom: '0.8rem' }}>
            What do you need done?
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="e.g. Plumbing, Electrical, Cleaning..."
              style={{
                flex: 2, padding: '0.75rem 1rem', borderRadius: '8px',
                border: '1.5px solid #E5E7EB', fontSize: '14px',
                outline: 'none', color: D, minWidth: '200px'
              }}
            />
            <input
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="Enter your state"
              style={{
                flex: 1, padding: '0.75rem 1rem', borderRadius: '8px',
                border: '1.5px solid #E5E7EB', fontSize: '14px',
                outline: 'none', color: D, minWidth: '150px'
              }}
            />
            {btn('🔍 Search', () => navigate('/register'), {
              background: Y, color: D, padding: '0.75rem 2rem',
              fontSize: '14px', borderRadius: '8px'
            })}
          </div>

          {/* QUICK CATEGORY LINKS */}
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            {['Plumbing', 'Electrical', 'Cleaning', 'Carpentry', 'Painting', 'More Categories →'].map(c => (
              <span
                key={c}
                onClick={() => navigate('/register')}
                style={{
                  fontSize: '13px', color: '#666', cursor: 'pointer',
                  fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px'
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── STATS ROW ── */}
      <div style={{ background: '#F9FAFB', padding: '3rem 4rem' }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem'
        }}>
          {stats.map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.2rem', fontWeight: '900', color: D, letterSpacing: '-1px' }}>{s.value}</div>
              <div style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TRUST ── */}
      <div style={{ padding: '4rem', background: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '900', letterSpacing: '-0.5px', marginBottom: '0.5rem' }}>
              Trusted by Thousands. Built on Trust.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {trustPoints.map(t => (
              <div key={t.title} style={{
                padding: '1.5rem', borderRadius: '14px',
                border: '1px solid #E5E7EB', background: '#fff'
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '12px',
                  background: '#DCFCE7', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', marginBottom: '1rem'
                }}>
                  <t.icon size={20} color={G} />
                </div>
                <div style={{ fontSize: '14px', fontWeight: '800', marginBottom: '6px' }}>{t.title}</div>
                <div style={{ fontSize: '13px', color: '#666', lineHeight: 1.6 }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div style={{ padding: '4rem', background: '#F9FAFB' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div style={{
              fontSize: '11px', fontWeight: '800', letterSpacing: '2px',
              textTransform: 'uppercase', color: G, marginBottom: '0.75rem'
            }}>
              How JobsLink Works
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '900', letterSpacing: '-0.5px', marginBottom: '2rem' }}>
              Three simple steps
            </h2>
            {[
              { num: '1', title: 'Post a Job', desc: 'Tell us what you need done in minutes.' },
              { num: '2', title: 'Connect',    desc: 'Get matched with trusted workers near you.' },
              { num: '3', title: 'Get It Done', desc: 'Work gets done, you pay securely, everyone wins.' }
            ].map((step, i) => (
              <div key={step.num} style={{
                display: 'flex', gap: '1rem', alignItems: 'flex-start',
                marginBottom: i < 2 ? '1.5rem' : 0
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: Y, color: D, fontWeight: '900',
                  fontSize: '14px', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0
                }}>
                  {step.num}
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: '800', marginBottom: '4px' }}>{step.title}</div>
                  <div style={{ fontSize: '13px', color: '#666', lineHeight: 1.6 }}>{step.desc}</div>
                </div>
              </div>
            ))}
            {btn('Learn More', () => navigate('/register'), {
              background: Y, color: D, marginTop: '2rem',
              padding: '0.8rem 2rem', fontSize: '14px'
            })}
          </div>

          {/* MOCK APP UI */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {/* FIND JOBS CARD */}
            <div style={{
              background: '#fff', borderRadius: '16px', padding: '1rem',
              border: '1px solid #E5E7EB',
              boxShadow: '0 8px 24px rgba(0,0,0,0.06)'
            }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#888', marginBottom: '10px' }}>Popular Jobs</div>
              {[
                { title: 'Fix Kitchen Sink', price: '₦25,000' },
                { title: 'Install Ceiling Fan', price: '₦15,000' },
                { title: 'House Cleaning', price: '₦20,000' },
              ].map(j => (
                <div key={j.title} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '8px 0', borderBottom: '1px solid #F3F4F6',
                  fontSize: '11px'
                }}>
                  <span style={{ color: D, fontWeight: '600' }}>{j.title}</span>
                  <span style={{ color: G, fontWeight: '800' }}>{j.price}</span>
                </div>
              ))}
            </div>

            {/* BROWSE WORKERS CARD */}
            <div style={{
              background: '#fff', borderRadius: '16px', padding: '1rem',
              border: '1px solid #E5E7EB',
              boxShadow: '0 8px 24px rgba(0,0,0,0.06)'
            }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#888', marginBottom: '10px' }}>Browse Workers</div>
              {[
                { init: 'EP', name: 'Emeka Plumbing', role: 'Plumber',     rating: '4.8', color: '#2563EB' },
                { init: 'SE', name: 'Sarah Electrical', role: 'Electrician', rating: '4.9', color: '#DC2626' },
                { init: 'JC', name: 'John Cleaning',  role: 'Cleaner',     rating: '4.7', color: G },
              ].map(w => (
                <div key={w.name} style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '6px 0', borderBottom: '1px solid #F3F4F6'
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: w.color, color: '#fff', fontSize: '9px',
                    fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>{w.init}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '10px', fontWeight: '700' }}>{w.name}</div>
                    <div style={{ fontSize: '9px', color: '#888' }}>{w.role}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: Y, fontWeight: '700' }}>★ {w.rating}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── POPULAR CATEGORIES ── */}
      <div style={{ padding: '4rem', background: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', marginBottom: '2rem'
          }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '900', letterSpacing: '-0.5px' }}>
              Popular Categories
            </h2>
            <span
              onClick={() => navigate('/register')}
              style={{ fontSize: '13px', color: G, fontWeight: '700', cursor: 'pointer' }}
            >
              View All Categories →
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
            {categories.map(cat => (
              <div
                key={cat.name}
                onClick={() => navigate('/register')}
                style={{
                  background: '#F9FAFB', border: '1.5px solid #E5E7EB',
                  borderRadius: '14px', padding: '1.5rem 1.2rem',
                  textAlign: 'center', cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = G
                  e.currentTarget.style.background = '#F0FDF4'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#E5E7EB'
                  e.currentTarget.style.background = '#F9FAFB'
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: '14px',
                  background: '#DCFCE7', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 0.8rem'
                }}>
                  <cat.icon size={22} color={G} />
                </div>
                <div style={{ fontSize: '14px', fontWeight: '800', marginBottom: '3px' }}>{cat.name}</div>
                <div style={{ fontSize: '12px', color: '#888' }}>{cat.count} jobs</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TESTIMONIALS ── */}
      <div style={{ padding: '4rem', background: '#F9FAFB' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '900', textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.5px' }}>
            What Our Clients Say
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: '14px',
                padding: '1.5rem', border: '1px solid #E5E7EB',
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
              }}>
                <div style={{ fontSize: '2.5rem', color: Y, lineHeight: 1, marginBottom: '0.75rem', fontFamily: 'Georgia' }}>"</div>
                <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                  {t.quote}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: G, color: '#fff', fontWeight: '800',
                    fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700' }}>{t.name}</div>
                    <div style={{ fontSize: '11px', color: '#888' }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{ padding: '5rem 4rem', background: D, position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff', letterSpacing: '-1px', marginBottom: '0.75rem' }}>
              Ready to Get Started?
            </h2>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: '460px' }}>
              Join thousands of clients and workers already using JobsLink to build a better future.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {btn('Post a Job Now', () => navigate('/register'), {
              background: G, color: '#fff', padding: '0.85rem 2rem',
              boxShadow: '0 4px 20px rgba(22,163,74,0.4)'
            })}
            {btn('Find Work Now', () => navigate('/register'), {
              background: Y, color: D, padding: '0.85rem 2rem'
            })}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div style={{ background: D, borderTop: '1px solid rgba(255,255,255,0.06)', padding: '3rem 4rem 1.5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1.5fr', gap: '3rem', marginBottom: '3rem' }}>
            {/* BRAND */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                <div style={{ width: 32, height: 32, borderRadius: '8px', background: G, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FaWrench size={14} color="#fff" />
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff' }}>
                  Jobs<span style={{ color: Y }}>Link</span>
                </div>
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                Linking Talent. Building Futures.
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, i) => (
                  <div key={i} style={{
                    width: 34, height: 34, borderRadius: '8px',
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer'
                  }}>
                    <Icon size={14} color="rgba(255,255,255,0.6)" />
                  </div>
                ))}
              </div>
            </div>

            {/* COLUMNS */}
            {footerCols.map(col => (
              <div key={col.title}>
                <div style={{ fontSize: '13px', fontWeight: '800', color: '#fff', marginBottom: '1rem' }}>{col.title}</div>
                {col.links.map(link => (
                  <div key={link} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', cursor: 'pointer' }}>
                    {link}
                  </div>
                ))}
              </div>
            ))}

            {/* NEWSLETTER */}
            <div>
              <div style={{ fontSize: '13px', fontWeight: '800', color: '#fff', marginBottom: '1rem' }}>Stay Connected</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '12px' }}>
                Get the latest updates and tips
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <input
                  placeholder="Enter your email"
                  style={{
                    flex: 1, padding: '0.6rem 0.8rem',
                    borderRadius: '8px', border: '1px solid rgba(255,255,255,0.12)',
                    background: 'rgba(255,255,255,0.06)', color: '#fff',
                    fontSize: '12px', outline: 'none', minWidth: 0
                  }}
                />
                <button style={{
                  width: 36, height: 36, borderRadius: '8px',
                  background: Y, border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  →
                </button>
              </div>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '1.5rem',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>
              © 2024 JobsLink. All rights reserved.
            </div>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
                <span key={l} style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}