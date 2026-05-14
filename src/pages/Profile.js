// src/pages/Profile.js
import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import { getMe } from '../api/auth.api'
import { getWallet } from '../api/wallet.api'
import { getUserRatings } from '../api/ratings.api'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user } = useAuthStore()
  const [wallet, setWallet] = useState(null)
  const [ratings, setRatings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [walletRes, ratingsRes] = await Promise.all([
        getWallet(),
        getUserRatings(user.id)
      ])
      setWallet(walletRes.data.data.wallet)
      setRatings(ratingsRes.data.data.ratings || [])
    } catch (err) {
      toast.error('Could not load profile')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
        Loading profile...
      </div>
    </Layout>
  )

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
          My Profile
        </div>

        {/* PROFILE HERO */}
        <div style={{
          background: '#fff',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '14px', padding: '1.5rem',
          marginBottom: '1.2rem',
          display: 'flex', gap: '1.2rem', alignItems: 'flex-start'
        }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: '#0F6E56', color: '#fff',
            display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '1.5rem',
            fontWeight: '700', flexShrink: 0
          }}>
            {user?.full_name?.charAt(0)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'flex-start'
            }}>
              <div>
                <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '3px' }}>
                  {user?.full_name}
                </div>
                <div style={{ fontSize: '13px', color: '#888', marginBottom: '6px' }}>
                  {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)} · {user?.state}
                </div>
                <div style={{ fontSize: '12px', color: '#888' }}>
                  📧 {user?.email} · 📱 {user?.phone}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {user?.is_verified && (
                  <span style={{
                    fontSize: '11px', fontWeight: '600',
                    padding: '3px 9px', borderRadius: '100px',
                    background: '#E1F5EE', color: '#085041'
                  }}>
                    ✓ Verified
                  </span>
                )}
                <span style={{
                  fontSize: '11px', fontWeight: '600',
                  padding: '3px 9px', borderRadius: '100px',
                  background: '#E6F1FB', color: '#0C447C'
                }}>
                  {user?.role}
                </span>
              </div>
            </div>

            {/* MILESTONE */}
            {wallet?.total_spent > 0 && (
              <div style={{
                background: '#f0faf6',
                border: '1px solid #E1F5EE',
                borderRadius: '8px', padding: '7px 12px',
                fontSize: '12px', color: '#085041',
                fontWeight: '600', marginTop: '10px',
                display: 'inline-block'
              }}>
                💰 ₦{Number(wallet.total_spent).toLocaleString()}+ spent on JobsLink
              </div>
            )}
            {wallet?.total_earned > 0 && (
              <div style={{
                background: '#f0faf6',
                border: '1px solid #E1F5EE',
                borderRadius: '8px', padding: '7px 12px',
                fontSize: '12px', color: '#085041',
                fontWeight: '600', marginTop: '10px',
                display: 'inline-block'
              }}>
                💰 ₦{Number(wallet.total_earned).toLocaleString()}+ earned on JobsLink
              </div>
            )}
          </div>
        </div>

        {/* STATS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px', marginBottom: '1.5rem'
        }}>
          {[
            {
              label: 'Wallet balance',
              value: `₦${Number(wallet?.available_balance || 0).toLocaleString()}`
            },
            {
              label: 'Total ratings',
              value: ratings.length
            },
            {
              label: 'Average rating',
              value: ratings.length > 0
                ? (ratings.reduce((s, r) => s + parseFloat(r.overall), 0) / ratings.length).toFixed(1)
                : '—'
            }
          ].map((stat, i) => (
            <div key={i} style={{
              background: '#fff',
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: '12px', padding: '1rem 1.2rem'
            }}>
              <div style={{ fontSize: '11px', color: '#888', marginBottom: '6px' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: '700' }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* REVIEWS */}
        <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
          Reviews received ({ratings.length})
        </div>

        {ratings.length === 0 ? (
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px', padding: '3rem',
            textAlign: 'center', color: '#888'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>⭐</div>
            <div style={{ fontSize: '13px' }}>No reviews yet</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {ratings.map(rating => (
              <div key={rating.id} style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px', padding: '1rem 1.2rem'
              }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  marginBottom: '6px'
                }}>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>
                    {rating.reviewer?.full_name}
                  </div>
                  <div style={{ color: '#EF9F27', fontSize: '13px' }}>
                    {'★'.repeat(Math.round(rating.overall))}
                    {'☆'.repeat(5 - Math.round(rating.overall))}
                    <span style={{ color: '#888', fontSize: '11px', marginLeft: '4px' }}>
                      {rating.overall}
                    </span>
                  </div>
                </div>
                {rating.review_text && (
                  <div style={{
                    fontSize: '13px', color: '#555',
                    lineHeight: '1.6', marginBottom: '6px'
                  }}>
                    {rating.review_text}
                  </div>
                )}
                <div style={{ fontSize: '11px', color: '#888' }}>
                  {rating.job?.title} · {new Date(rating.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}