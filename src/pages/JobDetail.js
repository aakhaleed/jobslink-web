// src/pages/JobDetail.js
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import { getJob, assignWorker } from '../api/jobs.api'
import { placeBid } from '../api/bids.api'
import { fundEscrow, releasePayment } from '../api/wallet.api'
import { submitRating } from '../api/ratings.api'
import toast from 'react-hot-toast'

// add this to src/api/ratings.api.js if not there
// export const submitRating = (jobId, data) => api.post(`/ratings/${jobId}`, data)

const urgencyStyles = {
  emergency: { bg: '#FCEBEB', color: '#791F1F', label: '🔴 Emergency' },
  same_day: { bg: '#FAEEDA', color: '#633806', label: '🟡 Same day' },
  scheduled: { bg: '#E1F5EE', color: '#085041', label: '🟢 Scheduled' }
}

const statusStyles = {
  open: { bg: '#E6F1FB', color: '#0C447C' },
  assigned: { bg: '#FAEEDA', color: '#633806' },
  in_progress: { bg: '#E1F5EE', color: '#085041' },
  completed: { bg: '#F1EFE8', color: '#444' },
  cancelled: { bg: '#FCEBEB', color: '#791F1F' }
}

export default function JobDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [bidForm, setBidForm] = useState({ amount: '', proposal: '', est_hours: '' })
  const [ratingForm, setRatingForm] = useState({
    communication: 5, quality: 5, speed: 5, professionalism: 5, review_text: ''
  })
  const [showBidForm, setShowBidForm] = useState(false)
  const [showRatingForm, setShowRatingForm] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => { fetchJob() }, [id])

  const fetchJob = async () => {
    try {
      const res = await getJob(id)
      setJob(res.data.data.job)
    } catch (err) {
      toast.error('Could not load job')
    } finally {
      setLoading(false)
    }
  }

  const handlePlaceBid = async (e) => {
    e.preventDefault()
    setActionLoading(true)
    try {
      await placeBid(id, bidForm)
      toast.success('Bid placed successfully!')
      setShowBidForm(false)
      fetchJob()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not place bid')
    } finally {
      setActionLoading(false)
    }
  }

  const handleAssign = async (bidId) => {
    setActionLoading(true)
    try {
      await assignWorker(id, bidId)
      toast.success('Worker assigned successfully!')
      fetchJob()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not assign worker')
    } finally {
      setActionLoading(false)
    }
  }

  const handleFundEscrow = async () => {
    setActionLoading(true)
    try {
      await fundEscrow(id)
      toast.success('Escrow funded! Job is now in progress.')
      fetchJob()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not fund escrow')
    } finally {
      setActionLoading(false)
    }
  }

  const handleRelease = async () => {
    setActionLoading(true)
    try {
      await releasePayment(id)
      toast.success('Payment released! Job completed!')
      fetchJob()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not release payment')
    } finally {
      setActionLoading(false)
    }
  }

  const handleRating = async (e) => {
    e.preventDefault()
    setActionLoading(true)
    try {
      await submitRating(id, ratingForm)
      toast.success('Rating submitted!')
      setShowRatingForm(false)
      fetchJob()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit rating')
    } finally {
      setActionLoading(false)
    }
  }

  const isClient = job?.client_id === user?.id
  const isWorker = job?.worker_id === user?.id
  const urgency = urgencyStyles[job?.urgency] || urgencyStyles.scheduled
  const status = statusStyles[job?.status] || statusStyles.open

  const inputStyle = {
    width: '100%',
    padding: '0.6rem 0.9rem',
    borderRadius: '9px',
    border: '1.5px solid rgba(0,0,0,0.1)',
    fontSize: '13px',
    outline: 'none'
  }

  if (loading) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
        Loading job...
      </div>
    </Layout>
  )

  if (!job) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
        Job not found
      </div>
    </Layout>
  )

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem', maxWidth: '800px' }}>

        {/* JOB HEADER */}
        <div style={{
          background: '#fff',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '14px',
          padding: '1.5rem',
          marginBottom: '1.2rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '1rem'
          }}>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '6px' }}>
                {job.title}
              </div>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '8px' }}>
                {job.category?.replace('_', ' ')} · {job.address || job.state}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{
                  fontSize: '11px', fontWeight: '600', padding: '3px 9px',
                  borderRadius: '100px', background: urgency.bg, color: urgency.color
                }}>
                  {urgency.label}
                </span>
                <span style={{
                  fontSize: '11px', fontWeight: '600', padding: '3px 9px',
                  borderRadius: '100px', background: status.bg, color: status.color
                }}>
                  {job.status}
                </span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0F6E56' }}>
                {job.budget_min && job.budget_max
                  ? `₦${Number(job.budget_min).toLocaleString()} - ₦${Number(job.budget_max).toLocaleString()}`
                  : 'Negotiable'
                }
              </div>
              <div style={{ fontSize: '11px', color: '#888', marginTop: '3px' }}>
                {job.hire_type === 'bidding' ? '📋 Open bidding' : '⚡ Quick match'}
              </div>
            </div>
          </div>

          <div style={{
            fontSize: '13px', color: '#555', lineHeight: '1.7',
            borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '1rem'
          }}>
            {job.description}
          </div>
        </div>

        {/* CLIENT ACTIONS */}
        {isClient && (
          <div style={{ marginBottom: '1.2rem' }}>
            {job.status === 'assigned' && (
              <div style={{
                background: '#fff', border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px', padding: '1.2rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '3px' }}>
                    Worker assigned — fund escrow to start
                  </div>
                  <div style={{ fontSize: '12px', color: '#888' }}>
                    Final price: ₦{Number(job.final_price).toLocaleString()}
                  </div>
                </div>
                <button
                  onClick={handleFundEscrow}
                  disabled={actionLoading}
                  style={{
                    background: '#0F6E56', color: '#fff', border: 'none',
                    padding: '8px 18px', borderRadius: '8px', fontSize: '13px',
                    fontWeight: '600', cursor: 'pointer'
                  }}
                >
                  🔒 Fund escrow
                </button>
              </div>
            )}

            {job.status === 'in_progress' && (
              <div style={{
                background: '#fff', border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px', padding: '1.2rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '3px' }}>
                    Job is in progress
                  </div>
                  <div style={{ fontSize: '12px', color: '#888' }}>
                    Release payment when you're satisfied with the work
                  </div>
                </div>
                <button
                  onClick={handleRelease}
                  disabled={actionLoading}
                  style={{
                    background: '#EF9F27', color: '#fff', border: 'none',
                    padding: '8px 18px', borderRadius: '8px', fontSize: '13px',
                    fontWeight: '600', cursor: 'pointer'
                  }}
                >
                  ✅ Release payment
                </button>
              </div>
            )}

            {job.status === 'completed' && !showRatingForm && (
              <div style={{
                background: '#E1F5EE', border: '1px solid #9FE1CB',
                borderRadius: '12px', padding: '1.2rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#085041' }}>
                  🎉 Job completed! Rate your experience
                </div>
                <button
                  onClick={() => setShowRatingForm(true)}
                  style={{
                    background: '#0F6E56', color: '#fff', border: 'none',
                    padding: '8px 18px', borderRadius: '8px', fontSize: '13px',
                    fontWeight: '600', cursor: 'pointer'
                  }}
                >
                  ⭐ Rate worker
                </button>
              </div>
            )}
          </div>
        )}

        {/* RATING FORM */}
        {showRatingForm && (
          <div style={{
            background: '#fff', border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px', padding: '1.5rem', marginBottom: '1.2rem'
          }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
              Rate this job
            </div>
            <form onSubmit={handleRating}>
              {['communication', 'quality', 'speed', 'professionalism'].map(metric => (
                <div key={metric} style={{ marginBottom: '0.8rem' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', display: 'block', marginBottom: '5px', textTransform: 'capitalize' }}>
                    {metric}
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[1, 2, 3, 4, 5].map(n => (
                      <div
                        key={n}
                        onClick={() => setRatingForm({ ...ratingForm, [metric]: n })}
                        style={{
                          width: '36px', height: '36px', borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                          background: ratingForm[metric] >= n ? '#EF9F27' : '#f0f0f0',
                          color: ratingForm[metric] >= n ? '#fff' : '#888'
                        }}
                      >
                        {n}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', display: 'block', marginBottom: '5px' }}>
                  Review (optional)
                </label>
                <textarea
                  value={ratingForm.review_text}
                  onChange={e => setRatingForm({ ...ratingForm, review_text: e.target.value })}
                  placeholder="Share your experience..."
                  rows={3}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>
              <button
                type="submit"
                disabled={actionLoading}
                style={{
                  background: '#0F6E56', color: '#fff', border: 'none',
                  padding: '8px 20px', borderRadius: '8px', fontSize: '13px',
                  fontWeight: '600', cursor: 'pointer'
                }}
              >
                Submit rating
              </button>
            </form>
          </div>
        )}

        {/* BIDS SECTION */}
        {isClient && job.status === 'open' && (
          <div style={{
            background: '#fff', border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px', padding: '1.3rem', marginBottom: '1.2rem'
          }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
              Bids received ({job.bids?.length || 0})
            </div>
            {job.bids?.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#888', padding: '1.5rem', fontSize: '13px' }}>
                No bids yet. Workers will send their proposals here.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {job.bids?.map(bid => (
                  <div key={bid.id} style={{
                    border: '1px solid rgba(0,0,0,0.08)',
                    borderRadius: '10px', padding: '1rem'
                  }}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'flex-start', marginBottom: '8px'
                    }}>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <div style={{
                          width: '36px', height: '36px', borderRadius: '50%',
                          background: '#0F6E56', color: '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '13px', fontWeight: '700'
                        }}>
                          {bid.worker?.full_name?.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: '600' }}>
                            {bid.worker?.full_name}
                          </div>
                          <div style={{ fontSize: '11px', color: '#888' }}>
                            ⭐ {bid.worker?.workerProfile?.avg_rating || '0'} · {bid.worker?.workerProfile?.total_jobs || 0} jobs
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: '#0F6E56' }}>
                          ₦{Number(bid.amount).toLocaleString()}
                        </div>
                        <div style={{ fontSize: '11px', color: '#888' }}>
                          {bid.est_hours && `${bid.est_hours} hrs`}
                        </div>
                      </div>
                    </div>
                    <div style={{
                      fontSize: '12px', color: '#555', lineHeight: '1.6',
                      marginBottom: '10px'
                    }}>
                      {bid.proposal}
                    </div>
                    <button
                      onClick={() => handleAssign(bid.id)}
                      disabled={actionLoading}
                      style={{
                        background: '#0F6E56', color: '#fff', border: 'none',
                        padding: '6px 16px', borderRadius: '7px', fontSize: '12px',
                        fontWeight: '600', cursor: 'pointer'
                      }}
                    >
                      ✓ Accept this bid
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* WORKER BID FORM */}
        {user?.role === 'worker' && job.status === 'open' && !isWorker && (
          <div style={{
            background: '#fff', border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px', padding: '1.3rem'
          }}>
            {!showBidForm ? (
              <button
                onClick={() => setShowBidForm(true)}
                style={{
                  width: '100%', background: '#0F6E56', color: '#fff',
                  border: 'none', padding: '0.75rem', borderRadius: '9px',
                  fontSize: '14px', fontWeight: '600', cursor: 'pointer'
                }}
              >
                Place a bid on this job
              </button>
            ) : (
              <form onSubmit={handlePlaceBid}>
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                  Your bid
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', display: 'block', marginBottom: '5px' }}>
                      Your price (₦)
                    </label>
                    <input
                      type="number"
                      value={bidForm.amount}
                      onChange={e => setBidForm({ ...bidForm, amount: e.target.value })}
                      placeholder="e.g. 7500"
                      required
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', display: 'block', marginBottom: '5px' }}>
                      Estimated hours
                    </label>
                    <input
                      type="number"
                      value={bidForm.est_hours}
                      onChange={e => setBidForm({ ...bidForm, est_hours: e.target.value })}
                      placeholder="e.g. 2"
                      style={inputStyle}
                    />
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', display: 'block', marginBottom: '5px' }}>
                    Your proposal
                  </label>
                  <textarea
                    value={bidForm.proposal}
                    onChange={e => setBidForm({ ...bidForm, proposal: e.target.value })}
                    placeholder="Explain why you're the best person for this job..."
                    required
                    rows={3}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="submit"
                    disabled={actionLoading}
                    style={{
                      background: '#0F6E56', color: '#fff', border: 'none',
                      padding: '8px 20px', borderRadius: '8px', fontSize: '13px',
                      fontWeight: '600', cursor: 'pointer'
                    }}
                  >
                    {actionLoading ? 'Submitting...' : 'Submit bid'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBidForm(false)}
                    style={{
                      background: '#f0f0f0', color: '#555', border: 'none',
                      padding: '8px 20px', borderRadius: '8px', fontSize: '13px',
                      fontWeight: '600', cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </Layout>
  )
}