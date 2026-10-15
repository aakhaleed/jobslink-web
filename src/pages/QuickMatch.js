// src/pages/QuickMatch.js
// This page shows after a client posts a Quick Match job
// It shows the top 5 best matched workers instantly
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import {
  getJob,
  getQuickMatch,
  getMatchedWorkers,
  quickMatchHire
} from '../api/jobs.api'
import toast from 'react-hot-toast'
import {
  FiMapPin, FiStar, FiCheckCircle,
  FiZap, FiClock, FiDollarSign
} from 'react-icons/fi'
import ConfirmModal from '../components/ConfirmModal'
import useConfirm from '../hooks/useConfirm'

const avatarColors = [
  '#0F6E56', '#185FA5', '#854F0B',
  '#993C1D', '#534AB7'
]

export default function QuickMatch() {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [workers, setWorkers] = useState([])
  const [loading, setLoading] = useState(true)
  const [assigning, setAssigning] = useState(null)
  const [showingAll, setShowingAll] = useState(false)
  const { confirm, showConfirm, hideConfirm } = useConfirm()

  useEffect(() => { fetchData() }, [jobId])

  const fetchData = async () => {
    try {
      const [jobRes, matchRes] = await Promise.all([
        getJob(jobId),
        getQuickMatch(jobId)
      ])
      setJob(jobRes.data.data.job)
      setWorkers(matchRes.data.data.workers || [])
    } catch (err) {
      toast.error('Could not load quick match results')
    } finally {
      setLoading(false)
    }
  }

  const loadMoreWorkers = async () => {
  try {
    const res = await getMatchedWorkers(jobId)

    setWorkers(res.data.data.workers || [])

    setShowingAll(true)

    toast.success('Showing more matching workers')

  } catch (err) {
    toast.error('Could not load more workers')
  }
}

 const handleHire = (worker) => {
  showConfirm({
    title: `Hire ${worker.full_name}?`,
    message: `You are about to directly hire ${worker.full_name} as your ${worker.workerProfile?.category?.replace('_', ' ')} for this job. You will then need to fund escrow to start.`,
    confirmText: 'Yes, hire now',
    cancelText: 'Not yet',
    type: 'default',
    onConfirm: async () => {
      hideConfirm()
      setAssigning(worker.id)
      try {
        const res = await quickMatchHire(jobId, worker.id)
        if (res.data.success) {
          toast.success(`${worker.full_name} hired successfully!`)
          navigate(`/jobs/${jobId}`)
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Could not hire worker')
      } finally {
        setAssigning(null)
      }
    }
  })
}

  if (loading) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
        <div style={{ fontSize: '14px', color: '#888' }}>
          Finding the best workers for you...
        </div>
      </div>
    </Layout>
  )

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
      />

        {/* HEADER */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#FAEEDA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiZap size={18} color="#854F0B" />
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: '700' }}>
              Quick Match Results
            </div>
          </div>
          <div style={{ fontSize: '13px', color: '#888' }}>
            We found

<strong>
{workers.length}
{showingAll ? ' matching workers' : ' best matches'}
</strong> for your job
            {job && <span> — <strong>{job.title}</strong></span>}
          </div>
        </div>

        {/* JOB SUMMARY */}
        {job && (
          <div style={{ background: '#f0faf6', border: '1px solid #E1F5EE', borderRadius: '12px', padding: '1rem 1.2rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '3px' }}>
                {job.title}
              </div>
              <div style={{ fontSize: '11px', color: '#888', display: 'flex', gap: '10px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                  <FiMapPin size={10} /> {job.state}
                </span>
                <span>{job.category?.replace('_', ' ')}</span>
              </div>
            </div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F6E56' }}>
              {job.budget_min && job.budget_max
                ? `₦${Number(job.budget_min).toLocaleString()} - ₦${Number(job.budget_max).toLocaleString()}`
                : 'Negotiable'
              }
            </div>
          </div>
        )}

        {/* WORKERS LIST */}
        {workers.length === 0 ? (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '3rem', textAlign: 'center', color: '#888' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>😔</div>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
              No verified workers found
            </div>
            <div style={{ fontSize: '13px', marginBottom: '1.5rem' }}>
              No verified workers in {job?.state} for this category yet.
              Try switching to open bidding.
            </div>
            <button
              onClick={() => navigate('/jobs')}
              style={{ background: '#0F6E56', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
            >
              Browse all jobs
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {workers.map((worker, i) => (
              <div
                key={worker.id}
                style={{ background: '#fff', border: i === 0 ? '2px solid #0F6E56' : '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '1.3rem', position: 'relative' }}
              >
                {/* BEST MATCH BADGE */}
                {i === 0 && (
                  <div style={{ position: 'absolute', top: '-10px', left: '1rem', background: '#0F6E56', color: '#fff', fontSize: '10px', fontWeight: '700', padding: '3px 10px', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <FiZap size={10} /> Best match
                  </div>
                )}

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  {/* AVATAR */}
                  <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: avatarColors[i % avatarColors.length], color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: '700', flexShrink: 0 }}>
                    {worker.full_name?.charAt(0)}
                  </div>

                  {/* INFO */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '2px' }}>
                          {worker.full_name}
                        </div>
                        <div style={{ fontSize: '12px', color: '#888' }}>
                          {worker.workerProfile?.category?.replace('_', ' ')}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F6E56' }}>
                          {worker.workerProfile?.hourly_rate
                            ? `₦${Number(worker.workerProfile.hourly_rate).toLocaleString()}/hr`
                            : 'Negotiable'
                          }
                        </div>
                      </div>
                    </div>

                    {/* STATS ROW */}
                    <div style={{ display: 'flex', gap: '14px', marginBottom: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '11px', color: '#888', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <FiStar size={10} color="#EF9F27" />
                        {worker.workerProfile?.avg_rating || '0'} rating
                      </span>
                      <span style={{ fontSize: '11px', color: '#888', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <FiCheckCircle size={10} color="#0F6E56" />
                        {worker.workerProfile?.total_jobs || 0} jobs done
                      </span>
                      <span style={{ fontSize: '11px', color: '#888', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <FiMapPin size={10} />
                        {worker.state}
                      </span>
                      <span style={{ fontSize: '11px', color: '#888', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <FiClock size={10} />
                        Responds in ~{worker.workerProfile?.response_time_minutes || 30} mins
                      </span>
                    </div>

                    {/* BIO */}
                    {worker.workerProfile?.bio && (
                      <div style={{ fontSize: '12px', color: '#555', lineHeight: '1.5', marginBottom: '10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {worker.workerProfile.bio}
                      </div>
                    )}

                    {/* BADGES */}
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {worker.is_verified && (
                        <span style={{ fontSize: '10px', fontWeight: '600', padding: '2px 7px', borderRadius: '100px', background: '#E1F5EE', color: '#085041' }}>
                          ✓ Verified
                        </span>
                      )}
                      {worker.workerProfile?.badges?.slice(0, 2).map(badge => (
                        <span key={badge} style={{ fontSize: '10px', fontWeight: '600', padding: '2px 7px', borderRadius: '100px', background: '#FAEEDA', color: '#633806' }}>
                          {badge}
                        </span>
                      ))}
                    </div>
                     
                    <button
            onClick={() => navigate(`/worker/${worker.id}/job/${jobId}`)}
               style={{ background: '#fff', color: '#0F6E56', border: '1.5px solid #0F6E56', padding: '8px 20px', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', width: '100%', marginBottom: '8px' }}
               >
               View full profile
                   </button>

                    {/* HIRE BUTTON */}
                    <button
                      onClick={() => handleHire(worker)}
                      disabled={assigning === worker.id}
                      style={{ background: i === 0 ? '#0F6E56' : '#fff', color: i === 0 ? '#fff' : '#0F6E56', border: `1.5px solid #0F6E56`, padding: '8px 20px', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', width: '100%', transition: 'all 0.15s' }}
                    >
                      {assigning === worker.id
                        ? 'Hiring...'
                        : i === 0
                          ? '⚡ Hire now — Best match'
                          : `Hire ${worker.full_name?.split(' ')[0]}`
                      }
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SWITCH TO BIDDING */}
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>
            Not satisfied with these options?
          </div>
         {!showingAll && workers.length > 0 && (
  <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
    <div style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>
      Want to see more workers?
    </div>

    <button
      onClick={loadMoreWorkers}
      style={{
        background: 'transparent',
        color: '#0F6E56',
        border: '1.5px solid #0F6E56',
        padding: '8px 20px',
        borderRadius: '9px',
        fontSize: '13px',
        fontWeight: '600',
        cursor: 'pointer'
      }}
    >
      View More {job?.category?.replace('_', ' ')}s
    </button>
  </div>
)}
        </div>

      </div>
    </Layout>
  )
}