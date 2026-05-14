// src/pages/Landing.js
import { useNavigate } from 'react-router-dom'

const categories = [
  { icon: '🔧', name: 'Mechanics', count: '2,400+' },
  { icon: '✂️', name: 'Barbers', count: '1,800+' },
  { icon: '🪚', name: 'Carpenters', count: '980+' },
  { icon: '🪠', name: 'Plumbers', count: '750+' },
  { icon: '⚡', name: 'Electricians', count: '1,100+' },
  { icon: '🎨', name: 'Painters', count: '640+' },
  { icon: '🧹', name: 'Cleaners', count: '1,300+' },
  { icon: '🛵', name: 'Delivery', count: '3,200+' },
]

const steps = [
  {
    num: '01',
    title: 'Post your job',
    desc: 'Describe what you need, set your budget and urgency level.'
  },
  {
    num: '02',
    title: 'Get bids',
    desc: 'Verified workers send you proposals. Compare and choose the best.'
  },
  {
    num: '03',
    title: 'Pay safely',
    desc: 'Money is held in escrow. Released only when you confirm completion.'
  }
]

const stats = [
  { value: '12,000+', label: 'Verified workers' },
  { value: '50,000+', label: 'Jobs completed' },
  { value: '36', label: 'States covered' },
  { value: '4.8★', label: 'Average rating' }
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#fff' }}>

      {/* NAV */}
      <nav style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem 2.5rem',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        position: 'sticky', top: 0,
        background: '#fff', zIndex: 100
      }}>
        <div style={{
          fontSize: '1.4rem', fontWeight: '800', color: '#0F6E56'
        }}>
          Jobs<span style={{ color: '#EF9F27' }}>Link</span>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          {['Services', 'How it works', 'Become a Pro'].map(item => (
            <div key={item} style={{
              fontSize: '14px', color: '#666',
              cursor: 'pointer', fontWeight: '500'
            }}>
              {item}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => navigate('/login')}
            style={{
              padding: '8px 18px', borderRadius: '8px',
              border: '1.5px solid #0F6E56', background: 'transparent',
              color: '#0F6E56', fontSize: '13px',
              fontWeight: '600', cursor: 'pointer'
            }}
          >
            Log in
          </button>
          <button
            onClick={() => navigate('/register')}
            style={{
              padding: '8px 18px', borderRadius: '8px',
              border: 'none', background: '#0F6E56',
              color: '#fff', fontSize: '13px',
              fontWeight: '600', cursor: 'pointer'
            }}
          >
            Get started free
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        padding: '5rem 2.5rem 4rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem', alignItems: 'center'
      }}>
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            gap: '6px', background: '#FAEEDA',
            color: '#633806', fontSize: '12px',
            fontWeight: '700', padding: '5px 12px',
            borderRadius: '100px', marginBottom: '1.2rem'
          }}>
            🇳🇬 Built for Nigeria
          </div>
          <h1 style={{
            fontSize: '3rem', fontWeight: '900',
            lineHeight: '1.1', letterSpacing: '-1.5px',
            marginBottom: '1.2rem', color: '#111'
          }}>
            Find skilled <span style={{ color: '#0F6E56' }}>pros</span> near you — fast.
          </h1>
          <p style={{
            fontSize: '1rem', color: '#666',
            lineHeight: '1.7', maxWidth: '440px',
            marginBottom: '2rem'
          }}>
            JobsLink connects Nigerians with trusted mechanics, barbers, carpenters, plumbers, and delivery riders — all in one tap.
          </p>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '2.5rem' }}>
            <button
              onClick={() => navigate('/register')}
              style={{
                padding: '0.8rem 2rem', background: '#0F6E56',
                color: '#fff', border: 'none', borderRadius: '10px',
                fontSize: '15px', fontWeight: '700', cursor: 'pointer'
              }}
            >
              Find a service
            </button>
            <button
              onClick={() => navigate('/register')}
              style={{
                padding: '0.8rem 2rem', background: 'transparent',
                color: '#0F6E56', border: '2px solid #0F6E56',
                borderRadius: '10px', fontSize: '15px',
                fontWeight: '700', cursor: 'pointer'
              }}
            >
              Join as a pro →
            </button>
          </div>

          {/* STATS */}
          <div style={{ display: 'flex', gap: '2rem' }}>
            {stats.map(stat => (
              <div key={stat.label}>
                <div style={{
                  fontSize: '1.4rem', fontWeight: '900',
                  color: '#0F6E56', letterSpacing: '-0.5px'
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HERO CARD */}
        <div style={{
          background: '#fff',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '20px', padding: '1.5rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.07)'
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', marginBottom: '1rem'
          }}>
            <div style={{ fontSize: '15px', fontWeight: '700' }}>
              Find a service
            </div>
            <div style={{
              fontSize: '12px', color: '#888',
              display: 'flex', alignItems: 'center', gap: '4px'
            }}>
              📍 Abuja, FCT
            </div>
          </div>

          {/* SEARCH */}
          <div style={{
            background: '#f7f8f6', borderRadius: '10px',
            padding: '0.7rem 1rem', display: 'flex',
            alignItems: 'center', gap: '8px',
            marginBottom: '1rem',
            border: '1px solid rgba(0,0,0,0.08)'
          }}>
            <span>🔍</span>
            <span style={{ fontSize: '13px', color: '#888' }}>
              Search mechanic, barber, carpenter...
            </span>
          </div>

          {/* WORKER CARDS */}
          {[
            { init: 'AO', name: 'Ade Okafor', role: 'Auto Mechanic', rating: '4.9', price: '₦3,500/hr', color: '#0F6E56' },
            { init: 'TK', name: 'Tunde Kalu', role: 'Master Barber', rating: '4.8', price: '₦1,500/cut', color: '#854F0B' },
            { init: 'FN', name: 'Funke Nwosu', role: 'Carpenter', rating: '4.6', price: '₦5,000/day', color: '#185FA5' }
          ].map(w => (
            <div key={w.name} style={{
              display: 'flex', alignItems: 'center',
              gap: '10px', padding: '0.75rem',
              borderRadius: '10px', marginBottom: '8px',
              border: '1px solid rgba(0,0,0,0.07)',
              background: '#fafaf8'
            }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: w.color, color: '#fff',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '13px',
                fontWeight: '700', flexShrink: 0
              }}>
                {w.init}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '600' }}>{w.name}</div>
                <div style={{ fontSize: '11px', color: '#888' }}>{w.role}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '11px', color: '#EF9F27' }}>
                  ★ {w.rating}
                </div>
                <div style={{
                  fontSize: '12px', fontWeight: '700', color: '#0F6E56'
                }}>
                  {w.price}
                </div>
              </div>
              <div style={{
                width: '8px', height: '8px',
                borderRadius: '50%', background: '#22c55e'
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <div style={{
        background: '#f7f8f6',
        padding: '4rem 2.5rem'
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{
            fontSize: '11px', fontWeight: '700',
            letterSpacing: '1.5px', textTransform: 'uppercase',
            color: '#0F6E56', marginBottom: '0.5rem'
          }}>
            Services
          </div>
          <h2 style={{
            fontSize: '2rem', fontWeight: '800',
            letterSpacing: '-0.5px', marginBottom: '0.8rem'
          }}>
            Every skill, at your doorstep
          </h2>
          <p style={{
            fontSize: '15px', color: '#666',
            marginBottom: '2.5rem'
          }}>
            Browse from dozens of verified blue-collar professionals across all Nigerian states.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '14px'
          }}>
            {categories.map(cat => (
              <div
                key={cat.name}
                onClick={() => navigate('/register')}
                style={{
                  background: '#fff',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: '14px', padding: '1.4rem 1.2rem',
                  textAlign: 'center', cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.7rem' }}>
                  {cat.icon}
                </div>
                <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '3px' }}>
                  {cat.name}
                </div>
                <div style={{ fontSize: '12px', color: '#888' }}>
                  {cat.count} providers
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{
        background: '#0F6E56',
        padding: '4rem 2.5rem',
        color: '#fff'
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{
            fontSize: '11px', fontWeight: '700',
            letterSpacing: '1.5px', textTransform: 'uppercase',
            color: '#EF9F27', marginBottom: '0.5rem'
          }}>
            How it works
          </div>
          <h2 style={{
            fontSize: '2rem', fontWeight: '800',
            letterSpacing: '-0.5px', marginBottom: '0.8rem', color: '#fff'
          }}>
            Three steps to get it done
          </h2>
          <p style={{
            fontSize: '15px', color: 'rgba(255,255,255,0.7)',
            marginBottom: '2.5rem'
          }}>
            No stress. No middlemen. Just skilled pros, ready to work.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem'
          }}>
            {steps.map(step => (
              <div key={step.num} style={{
                background: 'rgba(255,255,255,0.08)',
                borderRadius: '14px', padding: '1.8rem',
                border: '1px solid rgba(255,255,255,0.12)'
              }}>
                <div style={{
                  fontSize: '2.5rem', fontWeight: '900',
                  color: '#EF9F27', marginBottom: '1rem'
                }}>
                  {step.num}
                </div>
                <div style={{
                  fontSize: '16px', fontWeight: '700',
                  marginBottom: '0.6rem', color: '#fff'
                }}>
                  {step.title}
                </div>
                <div style={{
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.7)',
                  lineHeight: '1.65'
                }}>
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{
        background: '#111', color: '#fff',
        textAlign: 'center', padding: '5rem 2.5rem'
      }}>
        <h2 style={{
          fontSize: '2.5rem', fontWeight: '900',
          letterSpacing: '-1px', marginBottom: '1rem'
        }}>
          Ready to get started?
        </h2>
        <p style={{
          color: 'rgba(255,255,255,0.6)',
          fontSize: '15px', maxWidth: '480px',
          margin: '0 auto 2.5rem', lineHeight: '1.7'
        }}>
          Join thousands of Nigerians already using JobsLink to find trusted local professionals.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
          <button
            onClick={() => navigate('/register')}
            style={{
              padding: '0.85rem 2.5rem', background: '#fff',
              color: '#111', border: 'none', borderRadius: '10px',
              fontSize: '15px', fontWeight: '700', cursor: 'pointer'
            }}
          >
            Find a service near you
          </button>
          <button
            onClick={() => navigate('/register')}
            style={{
              padding: '0.85rem 2.5rem', background: '#EF9F27',
              color: '#fff', border: 'none', borderRadius: '10px',
              fontSize: '15px', fontWeight: '700', cursor: 'pointer'
            }}
          >
            Join as a provider →
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{
        background: '#f7f8f6',
        borderTop: '1px solid rgba(0,0,0,0.08)',
        padding: '2rem 2.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1100px',
        margin: '0 auto'
      }}>
        <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0F6E56' }}>
          Jobs<span style={{ color: '#EF9F27' }}>Link</span>
        </div>
        <div style={{ fontSize: '13px', color: '#888' }}>
          © 2025 JobsLink Technologies Ltd · 🇳🇬 Made with pride in Nigeria
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {['Terms', 'Privacy', 'Help'].map(item => (
            <div key={item} style={{
              fontSize: '13px', color: '#888', cursor: 'pointer'
            }}>
              {item}
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}