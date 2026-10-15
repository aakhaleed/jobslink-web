import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import api from '../api/axios'
import { getUserRatings } from '../api/ratings.api'
import { quickMatchHire } from '../api/jobs.api'
import ConfirmModal from '../components/ConfirmModal'
import useConfirm from '../hooks/useConfirm'
import toast from 'react-hot-toast'
import {
  FiStar, FiMapPin, FiClock, FiBriefcase,
  FiCheckCircle, FiMessageSquare, FiTool,
  FiArrowLeft, FiZap, FiUser
} from 'react-icons/fi'

const categoryLabel = {
  mechanic: 'Mechanic', barber: 'Barber',
  carpenter: 'Carpenter', plumber: 'Plumber',
  electrician: 'Electrician', ac_repair: 'AC Repair',
  painter: 'Painter', cleaner: 'Cleaner',
  delivery: 'Delivery Rider', generator_repair: 'Generator Repair',
  tailor: 'Tailor', phone_repair: 'Phone Repair',
  welder: 'Welder', other: 'General Worker'
}

const avatarColors = [
  '#0F6E56', '#185FA5', '#854F0B',
  '#993C1D', '#534AB7', '#3B6D11'
]

export default function WorkerPublicProfile() {
  const { workerId, jobId } = useParams()
  const navigate = useNavigate()
  const { confirm, showConfirm, hideConfirm } = useConfirm()

  const [worker, setWorker] = useState(null)
  const [ratings, setRatings] = useState([])
  const [loading, setLoading] = useState(true)
  const [hiring, setHiring] = useState(false)

  useEffect(() => { fetchWorker() }, [workerId])

  const fetchWorker = async () => {
    try {
      const [workersRes, ratingsRes] = await Promise.all([
        api.get('/auth/workers'),
        getUserRatings(workerId)
      ])
      const found = workersRes.data.data.users?.find(w => w.id === workerId)
      setWorker(found)
      setRatings(ratingsRes.data.data.ratings || [])
    } catch (err) {
      toast.error('Could not load worker profile')
    } finally {
      setLoading(false)
    }
  }

  const avgRating = ratings.length > 0
    ? (ratings.reduce((s, r) => s + parseFloat(r.overall), 0) / ratings.length).toFixed(1)
    : null

  const handleHire = () => {
    showConfirm({
      title: `Hire ${worker?.full_name}?`,
      message: `You are about to hire ${worker?.full_name} as your ${categoryLabel[worker?.workerProfile?.category] || 'worker'}. You will then fund escrow to start the job.`,
      confirmText: 'Yes hire now',
      cancelText: 'Not yet',
      type: 'default',
      onConfirm: async () => {
        hideConfirm()
        setHiring(true)
        try {
          const res = await quickMatchHire(jobId, workerId)
          if (res.data.success) {
            toast.success(`${worker.full_name} hired successfully!`)
            navigate(`/jobs/${jobId}`)
          }
        } catch (err) {
          toast.error(err.response?.data?.message || 'Could not hire worker')
        } finally {
          setHiring(false)
        }
      }
    })
  }
  if (loading) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
        Loading profile...
      </div>
    </Layout>
  )

  if (!worker) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
        Worker not found
      </div>
    </Layout>
  )

  const workerProfile = worker.workerProfile
  const colorIndex = worker.full_name?.charCodeAt(0) % avatarColors.length
  const avatarColor = avatarColors[colorIndex] || avatarColors[0]

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem', maxWidth: '700px' }}>

        <ConfirmModal
          isOpen={confirm.isOpen}
          onClose={hideConfirm}
          onConfirm={confirm.onConfirm}
          title={confirm.title}
          message={confirm.message}
          confirmText={confirm.confirmText}
          cancelText={confirm.cancelText}
          type={confirm.type}
          loading={hiring}
        />

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '13px', marginBottom: '1.2rem', padding: 0 }}
        >
          <FiArrowLeft size={14} /> Back to results
        </button>

        {/* HERO CARD */}
        <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', padding: '1.8rem', marginBottom: '1.2rem' }}>
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start', marginBottom: '1.2rem' }}>

            {/* AVATAR */}
            <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: avatarColor, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: '700', flexShrink: 0 }}>
              {worker.full_name?.charAt(0)}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '4px' }}>
                {worker.full_name}
              </div>
              <div style={{ fontSize: '13px', color: '#888', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                {workerProfile?.category && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <FiTool size={11} />
                    {categoryLabel[workerProfile.category] || workerProfile.category}
                  </span>
                )}
                {worker.state && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <FiMapPin size={11} /> {worker.state}
                  </span>
                )}
              </div>

              {/* BADGES */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {worker.is_verified && (
                  <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '100px', background: '#E1F5EE', color: '#085041', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <FiCheckCircle size={10} /> Verified
                  </span>
                )}
                {workerProfile?.is_available && (
                  <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '100px', background: '#EAF3DE', color: '#27500A' }}>
                    Available now
                  </span>
                )}
                {workerProfile?.badges?.map(badge => (
                  <span key={badge} style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '100px', background: '#FAEEDA', color: '#633806' }}>
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RATING */}
          {avgRating && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.8rem', background: '#f7f8f6', borderRadius: '10px', marginBottom: '1.2rem' }}>
              <div style={{ color: '#EF9F27', fontSize: '1.3rem' }}>
                {'★'.repeat(Math.round(avgRating))}
                {'☆'.repeat(5 - Math.round(avgRating))}
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>{avgRating}</div>
              <div style={{ fontSize: '12px', color: '#888' }}>({ratings.length} reviews)</div>
            </div>
          )}

          {/* ACTION BUTTONS */}
          {jobId && (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={handleHire}
                disabled={hiring}
                style={{ flex: 2, padding: '0.8rem', background: '#0F6E56', color: '#fff', border: 'none', borderRadius: '9px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <FiZap size={15} />
                {hiring ? 'Hiring...' : 'Hire this worker'}
              </button>
              <button
                onClick={() => navigate('/chat')}
                style={{ flex: 1, padding: '0.8rem', background: '#fff', color: '#0F6E56', border: '1.5px solid #0F6E56', borderRadius: '9px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <FiMessageSquare size={15} />
                Chat
              </button>
            </div>
          )}
        </div>

        {/* STATS ROW */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginBottom: '1.2rem' }}>
          {[
            { label: 'Jobs done', value: workerProfile?.total_jobs || 0, icon: FiBriefcase, color: '#185FA5', bg: '#E6F1FB' },
            { label: 'Experience', value: workerProfile?.experience_years ? `${workerProfile.experience_years} yrs` : 'N/A', icon: FiClock, color: '#854F0B', bg: '#FAEEDA' },
            { label: 'Hourly rate', value: workerProfile?.hourly_rate ? `₦${Number(workerProfile.hourly_rate).toLocaleString()}` : 'Negotiable', icon: FiUser, color: '#0F6E56', bg: '#E1F5EE' }
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#888', marginBottom: '4px' }}>{stat.label}</div>
                  <div style={{ fontSize: '1rem', fontWeight: '700' }}>{stat.value}</div>
                </div>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={15} color={stat.color} />
                </div>
              </div>
            )
          })}
        </div>

        {/* BIO */}
        {workerProfile?.bio && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1.3rem', marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FiUser size={14} /> About {worker.full_name?.split(' ')[0]}
            </div>
            <div style={{ fontSize: '13px', color: '#555', lineHeight: '1.7' }}>
              {workerProfile.bio}
            </div>
          </div>
        )}

        {/* SKILLS */}
        {workerProfile?.skills?.length > 0 && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1.3rem', marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FiTool size={14} /> Skills
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {workerProfile.skills.map((skill, i) => (
                <span key={i} style={{ fontSize: '12px', fontWeight: '500', padding: '5px 12px', borderRadius: '100px', background: '#f0f0f0', color: '#555' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* RATING BREAKDOWN */}
        {ratings.length > 0 && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1.3rem', marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FiStar size={14} /> Rating breakdown
            </div>
            {['communication', 'quality', 'speed', 'professionalism'].map(metric => {
              const avg = ratings.length > 0
                ? (ratings.reduce((s, r) => s + (r[metric] || 0), 0) / ratings.length).toFixed(1)
                : 0
              return (
                <div key={metric} style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                    <span style={{ textTransform: 'capitalize', color: '#555' }}>{metric}</span>
                    <span style={{ fontWeight: '600' }}>{avg}</span>
                  </div>
                  <div style={{ height: '6px', background: '#f0f0f0', borderRadius: '100px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: '#EF9F27', borderRadius: '100px', width: `${(avg / 5) * 100}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* REVIEWS */}
        {ratings.length > 0 && (
          <>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
              Reviews ({ratings.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {ratings.map(rating => (
                <div key={rating.id} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1rem 1.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '600' }}>
                      {rating.reviewer?.full_name}
                    </div>
                    <div style={{ color: '#EF9F27', fontSize: '12px' }}>
                      {'★'.repeat(Math.round(rating.overall))}
                      {'☆'.repeat(5 - Math.round(rating.overall))}
                      <span style={{ color: '#888', fontSize: '11px', marginLeft: '4px' }}>
                        {rating.overall}
                      </span>
                    </div>
                  </div>
                  {rating.review_text && (
                    <div style={{ fontSize: '13px', color: '#555', lineHeight: '1.6', marginBottom: '5px' }}>
                      {rating.review_text}
                    </div>
                  )}
                  <div style={{ fontSize: '11px', color: '#888' }}>
                    {new Date(rating.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* HIRE BUTTON AT BOTTOM */}
        {jobId && (
          <div style={{ position: 'sticky', bottom: '1rem', marginTop: '1.5rem' }}>
            <button
              onClick={handleHire}
              disabled={hiring}
              style={{ width: '100%', padding: '0.9rem', background: '#0F6E56', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 20px rgba(15,110,86,0.3)' }}
            >
              <FiZap size={18} />
              {hiring ? 'Hiring...' : `Hire ${worker.full_name?.split(' ')[0]} for this job`}
            </button>
          </div>
        )}

      </div>
    </Layout>
  )
}