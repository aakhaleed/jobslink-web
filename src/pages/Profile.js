import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import { getWallet } from '../api/wallet.api'
import { getUserRatings } from '../api/ratings.api'
import api from '../api/axios'
import toast from 'react-hot-toast'
import {
  FiEdit, FiStar, FiCheckCircle,
  FiMapPin, FiClock, FiBriefcase,
  FiDollarSign, FiUser, FiTool
} from 'react-icons/fi'

export default function Profile() {
  const { user } = useAuthStore()
  const [wallet, setWallet] = useState(null)
  const [ratings, setRatings] = useState([])
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [walletRes, ratingsRes, meRes] = await Promise.all([
        getWallet(),
        getUserRatings(user.id),
        api.get('/auth/me')
      ])
      setWallet(walletRes.data.data.wallet)
      setRatings(ratingsRes.data.data.ratings || [])
      setProfile(meRes.data.data.user)
    } catch (err) {
      toast.error('Could not load profile')
    } finally {
      setLoading(false)
    }
  }

  const avgRating = ratings.length > 0
    ? (ratings.reduce((s, r) => s + parseFloat(r.overall), 0) / ratings.length).toFixed(1)
    : null

  const workerProfile = profile?.workerProfile

  const categoryLabel = {
    mechanic: 'Mechanic', barber: 'Barber',
    carpenter: 'Carpenter', plumber: 'Plumber',
    electrician: 'Electrician', ac_repair: 'AC Repair',
    painter: 'Painter', cleaner: 'Cleaner',
    delivery: 'Delivery Rider', generator_repair: 'Generator Repair',
    tailor: 'Tailor', phone_repair: 'Phone Repair',
    welder: 'Welder', other: 'General Worker'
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
      <div style={{ padding: '1.8rem 2rem', maxWidth: '750px' }}>

        {/* HEADER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>My Profile</div>
          <Link to="/setup-profile" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', background: '#0F6E56', color: '#fff', borderRadius: '9px', textDecoration: 'none', fontSize: '13px', fontWeight: '600' }}>
            <FiEdit size={14} /> Edit profile
          </Link>
        </div>

        {/* PROFILE HERO CARD */}
        <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', padding: '1.8rem', marginBottom: '1.2rem' }}>
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>

            {/* AVATAR */}
            <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: '#0F6E56', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: '700', flexShrink: 0 }}>
              {user?.full_name?.charAt(0)}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <div style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '3px' }}>
                    {user?.full_name}
                  </div>
                  <div style={{ fontSize: '13px', color: '#888', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    {workerProfile?.category && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <FiTool size={11} />
                        {categoryLabel[workerProfile.category] || workerProfile.category}
                      </span>
                    )}
                    {(profile?.state || user?.state) && (
  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
    <FiMapPin size={11} /> {profile?.state || user?.state}
  </span>
)}
                    {user?.email && <span>{user.email}</span>}
                    {user?.phone && <span>{user.phone}</span>}
                  </div>
                </div>

                {/* ROLE BADGE */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {user?.is_verified && (
                    <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '100px', background: '#E1F5EE', color: '#085041', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <FiCheckCircle size={11} /> Verified
                    </span>
                  )}
                  <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '100px', background: '#E6F1FB', color: '#0C447C', textTransform: 'capitalize' }}>
                    {user?.role}
                  </span>
                  {workerProfile?.is_available && (
                    <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '100px', background: '#EAF3DE', color: '#27500A' }}>
                      Available
                    </span>
                  )}
                </div>
              </div>

              {/* RATING ROW */}
              {avgRating && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
                  <div style={{ color: '#EF9F27', fontSize: '14px' }}>
                    {'★'.repeat(Math.round(avgRating))}{'☆'.repeat(5 - Math.round(avgRating))}
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: '600' }}>{avgRating}</span>
                  <span style={{ fontSize: '12px', color: '#888' }}>({ratings.length} reviews)</span>
                </div>
              )}

              {/* MILESTONE */}
              {wallet?.total_earned > 0 && (
                <div style={{ background: '#f0faf6', border: '1px solid #E1F5EE', borderRadius: '8px', padding: '6px 12px', fontSize: '12px', color: '#085041', fontWeight: '600', marginTop: '10px', display: 'inline-block' }}>
                  ₦{Number(wallet.total_earned).toLocaleString()}+ earned on JobsLink
                </div>
              )}
              {wallet?.total_spent > 0 && (
                <div style={{ background: '#f0faf6', border: '1px solid #E1F5EE', borderRadius: '8px', padding: '6px 12px', fontSize: '12px', color: '#085041', fontWeight: '600', marginTop: '10px', display: 'inline-block' }}>
                  ₦{Number(wallet.total_spent).toLocaleString()}+ spent on JobsLink
                </div>
              )}
            </div>
          </div>
        </div>

        {/* WORKER PROFILE DETAILS */}
        {user?.role === 'worker' && (
          <>
            {/* NO PROFILE YET */}
            {!workerProfile?.bio && (
              <div style={{ background: '#FAEEDA', border: '1px solid #FAC775', borderRadius: '12px', padding: '1.2rem', marginBottom: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#633806', marginBottom: '3px' }}>
                    Your profile is incomplete
                  </div>
                  <div style={{ fontSize: '12px', color: '#854F0B' }}>
                    Add your skills and bio to get more jobs
                  </div>
                </div>
                <Link to="/setup-profile" style={{ background: '#0F6E56', color: '#fff', padding: '7px 16px', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  Complete now
                </Link>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '1.2rem' }}>

              {/* STATS */}
              {[
                { label: 'Jobs completed', value: workerProfile?.total_jobs || 0, icon: FiBriefcase, color: '#185FA5', bg: '#E6F1FB' },
                { label: 'Total earned', value: `₦${Number(workerProfile?.total_earned || 0).toLocaleString()}`, icon: FiDollarSign, color: '#0F6E56', bg: '#E1F5EE' },
                { label: 'Avg rating', value: avgRating ? `${avgRating} ★` : 'No ratings yet', icon: FiStar, color: '#854F0B', bg: '#FAEEDA' },
                { label: 'Experience', value: workerProfile?.experience_years ? `${workerProfile.experience_years} years` : 'Not set', icon: FiClock, color: '#3B6D11', bg: '#EAF3DE' }
              ].map((stat, i) => {
                const Icon = stat.icon
                return (
                  <div key={i} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '11px', color: '#888', marginBottom: '5px' }}>{stat.label}</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>{stat.value}</div>
                    </div>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={18} color={stat.color} />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* BIO */}
            {workerProfile?.bio && (
              <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1.3rem', marginBottom: '1.2rem' }}>
                <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiUser size={14} /> About me
                </div>
                <div style={{ fontSize: '13px', color: '#555', lineHeight: '1.7' }}>
                  {workerProfile.bio}
                </div>
              </div>
            )}

            {/* SKILLS & RATE */}
            <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1.3rem', marginBottom: '1.2rem' }}>
              <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FiTool size={14} /> Skills & rates
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <span style={{ color: '#888' }}>Main category</span>
                  <span style={{ fontWeight: '600' }}>{categoryLabel[workerProfile?.category] || 'Not set'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <span style={{ color: '#888' }}>Hourly rate</span>
                  <span style={{ fontWeight: '600', color: '#0F6E56' }}>
                    {workerProfile?.hourly_rate ? `₦${Number(workerProfile.hourly_rate).toLocaleString()}/hr` : 'Not set'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <span style={{ color: '#888' }}>Experience</span>
                  <span style={{ fontWeight: '600' }}>
                    {workerProfile?.experience_years ? `${workerProfile.experience_years} years` : 'Not set'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <span style={{ color: '#888' }}>Availability</span>
                  <span style={{ fontWeight: '600', color: workerProfile?.is_available ? '#0F6E56' : '#A32D2D' }}>
                    {workerProfile?.is_available ? 'Available for work' : 'Not available'}
                  </span>
                </div>
                {workerProfile?.skills?.length > 0 && (
                  <div style={{ padding: '6px 0' }}>
                    <div style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>Additional skills</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {workerProfile.skills.map((skill, i) => (
                        <span key={i} style={{ fontSize: '11px', fontWeight: '600', padding: '3px 9px', borderRadius: '100px', background: '#f0f0f0', color: '#555' }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* CLIENT STATS */}
        {user?.role === 'client' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '1.2rem' }}>
            {[
              { label: 'Wallet balance', value: `₦${Number(wallet?.available_balance || 0).toLocaleString()}` },
              { label: 'Total spent', value: `₦${Number(wallet?.total_spent || 0).toLocaleString()}` },
              { label: 'Reviews received', value: ratings.length }
            ].map((stat, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1rem 1.2rem' }}>
                <div style={{ fontSize: '11px', color: '#888', marginBottom: '6px' }}>{stat.label}</div>
                <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>{stat.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* REVIEWS */}
        <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
          Reviews received ({ratings.length})
        </div>
        {ratings.length === 0 ? (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '3rem', textAlign: 'center', color: '#888' }}>
            <FiStar size={28} color="#ddd" style={{ marginBottom: '0.8rem', display: 'block', margin: '0 auto 0.8rem' }} />
            <div style={{ fontSize: '13px' }}>No reviews yet</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {ratings.map(rating => (
              <div key={rating.id} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1rem 1.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>{rating.reviewer?.full_name}</div>
                  <div style={{ color: '#EF9F27', fontSize: '13px' }}>
                    {'★'.repeat(Math.round(rating.overall))}
                    {'☆'.repeat(5 - Math.round(rating.overall))}
                    <span style={{ color: '#888', fontSize: '11px', marginLeft: '4px' }}>{rating.overall}</span>
                  </div>
                </div>
                {rating.review_text && (
                  <div style={{ fontSize: '13px', color: '#555', lineHeight: '1.6', marginBottom: '5px' }}>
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