 import { useState, useEffect, useRef } from 'react'
import { useParams,  useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import { getJob, assignWorker, markJobComplete, updateJob} from '../api/jobs.api'
import { placeBid } from '../api/bids.api'
import { fundEscrow, releasePayment } from '../api/wallet.api'
import { submitRating } from '../api/ratings.api'
import { raiseDispute } from '../api/disputes.api'
import toast from 'react-hot-toast'
import { FiLock, FiCheckCircle, FiAlertCircle, FiX, FiMapPin, FiClock, FiMessageSquare } from 'react-icons/fi'
import ConfirmModal from '../components/ConfirmModal'
import useConfirm from '../hooks/useConfirm'

const urgencyStyles = {
  emergency: { bg: '#FCEBEB', color: '#791F1F', label: 'Emergency' },
  same_day: { bg: '#FAEEDA', color: '#633806', label: 'Same day' },
  scheduled: { bg: '#E1F5EE', color: '#085041', label: 'Scheduled' }
}

const statusStyles = {
  open: { bg: '#E6F1FB', color: '#0C447C', label: 'Open' },
  assigned: { bg: '#FAEEDA', color: '#633806', label: 'Assigned' },
  in_progress: { bg: '#E1F5EE', color: '#085041', label: 'In progress' },
  awaiting_confirmation: { bg: '#E6F1FB', color: '#0C447C', label: 'Awaiting confirmation' },
  completed: { bg: '#EAF3DE', color: '#27500A', label: 'Completed' },
  cancelled: { bg: '#FCEBEB', color: '#791F1F', label: 'Cancelled' }
}

export default function JobDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const escrowRef = useRef(null)
  const { confirm, showConfirm, hideConfirm } = useConfirm()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [showBidForm, setShowBidForm] = useState(false)
  const [showRatingModal, setShowRatingModal] = useState(false)
  const [ratingTarget, setRatingTarget] = useState(null)
  const [bidForm, setBidForm] = useState({ amount: '', proposal: '', est_hours: '' })
  const [ratingForm, setRatingForm] = useState({
    communication: 5, quality: 5, speed: 5, professionalism: 5, review_text: ''
  })
  const [showDisputeModal, setShowDisputeModal] = useState(false)
  const [disputeForm, setDisputeForm] = useState({ reason: 'poor_quality', description: '' })

  // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const scrollToEscrow = () => {
    setTimeout(() => {
      escrowRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 400)
  }

  const handleAssign = (bidId) => {
  const bid = job?.bids?.find(b => b.id === bidId)
  showConfirm({
    title: 'Assign this worker?',
    message: `You are about to assign ${bid?.worker?.full_name} for ₦${Number(bid?.amount || 0).toLocaleString()}. You will then need to fund escrow to start the job.`,
    confirmText: 'Yes, assign worker',
    cancelText: 'Cancel',
    type: 'default',
    onConfirm: async () => {
      hideConfirm()
      setActionLoading(true)
      try {
        const res = await assignWorker(id, bidId)
        if (res.data.success) {
          toast.success('Worker assigned! Please fund escrow to start.')
          await fetchJob()
          scrollToEscrow()
        }
      } catch (err) {
        const msg = err.response?.data?.message
        if (msg?.includes('already assigned')) {
          toast('Worker already assigned — fund escrow below', { icon: '🔒' })
          scrollToEscrow()
        } else {
          toast.error(msg || 'Could not assign worker')
        }
      } finally {
        setActionLoading(false)
      }
    }
  })
}

  const handleFundEscrow = () => {
  showConfirm({
    title: 'Fund escrow?',
    message: `₦${Number(job?.final_price || 0).toLocaleString()} will be deducted from your wallet and held safely in escrow until you confirm the job is done.`,
    confirmText: 'Yes, fund escrow',
    cancelText: 'Not yet',
    type: 'default',
    onConfirm: async () => {
      hideConfirm()
      setActionLoading(true)
      try {
        const res = await fundEscrow(id)
        if (res.data.success) {
          toast.success('Escrow funded! Job is now in progress.')
          fetchJob()
        }
      } catch (err) {
        const msg = err.response?.data?.message
        if (msg?.includes('already funded')) {
          toast('Escrow already funded', { icon: '✅' })
          fetchJob()
        } else {
          toast.error(msg || 'Could not fund escrow')
        }
      } finally {
        setActionLoading(false)
      }
    }
  })
}

  const handleMarkComplete = () => {
  showConfirm({
    title: 'Mark job as complete?',
    message: 'This will notify the client that you have finished the work. The client will then review and release your payment.',
    confirmText: 'Yes, mark as complete',
    cancelText: 'Not yet',
    type: 'default',
    onConfirm: async () => {
      hideConfirm()
      setActionLoading(true)
      try {
        const res = await markJobComplete(id)
        if (res.data.success) {
          toast.success('Job marked as complete! Waiting for client confirmation.')
          fetchJob()
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Could not mark job as complete')
      } finally {
        setActionLoading(false)
      }
    }
  })
}

  const handleSwitchToBidding = () => {
    showConfirm({
      title: 'Open this job for bidding?',
      message: 'Any worker on JobsLink will be able to see and bid on this job. You can review and accept the best offer.',
      confirmText: 'Yes, open for bidding',
      cancelText: 'Not yet',
      type: 'default',
      onConfirm: async () => {
        hideConfirm()
        setActionLoading(true)
        try {
          await updateJob(id, { hire_type: 'bidding' })
          toast.success('Job is now open for bidding!')
          fetchJob()
        } catch (err) {
          toast.error(err.response?.data?.message || 'Could not switch job to bidding')
        } finally {
          setActionLoading(false)
        }
      }
    })
  }

  const handleRelease = () => {
  showConfirm({
    title: 'Release payment?',
    message: `This will send ₦${Number(job?.final_price * 0.9 || 0).toLocaleString()} to the worker. This action cannot be undone. Only confirm if you are satisfied with the work.`,
    confirmText: 'Yes, release payment',
    cancelText: 'Not yet',
    type: 'success',
    onConfirm: async () => {
      hideConfirm()
      setActionLoading(true)
      try {
        const res = await releasePayment(id)
        if (res.data.success) {
          toast.success('Payment released! Job completed!')
          await fetchJob()
          setRatingTarget('worker')
          setShowRatingModal(true)
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Could not release payment')
      } finally {
        setActionLoading(false)
      }
    }
  })
}

const handleRaiseDispute = async (e) => {
    e.preventDefault()
    if (!disputeForm.description.trim()) {
      toast.error('Please describe the issue')
      return
    }
    setActionLoading(true)
    try {
      await raiseDispute({
        job_id: id,
        reason: disputeForm.reason,
        description: disputeForm.description
      })
      toast.success('Dispute submitted. Our team will review it shortly.')
      setShowDisputeModal(false)
      setDisputeForm({ reason: 'poor_quality', description: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit dispute')
    } finally {
      setActionLoading(false)
    }
  }

  const handlePlaceBid = async (e) => {
    e.preventDefault()
    setActionLoading(true)
    try {
      await placeBid(id, bidForm)
      toast.success('Bid placed successfully!')
      setShowBidForm(false)
      setBidForm({ amount: '', proposal: '', est_hours: '' })
      fetchJob()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not place bid')
    } finally {
      setActionLoading(false)
    }
  }

  const handleRatingSubmit = async (e) => {
    e.preventDefault()
    setActionLoading(true)
    try {
      await submitRating(id, ratingForm)
      toast.success('Review submitted! Thank you.')
      setShowRatingModal(false)
      fetchJob()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review')
    } finally {
      setActionLoading(false)
    }
  }

  const isClient = job?.client_id === user?.id
  const isWorker = job?.worker_id === user?.id
  const urgency = urgencyStyles[job?.urgency] || urgencyStyles.scheduled
  const status = statusStyles[job?.status] || statusStyles.open

  const inp = {
    width: '100%', padding: '0.6rem 0.9rem',
    borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)',
    fontSize: '13px', outline: 'none', background: '#fff'
  }

  const btn = (bg, color) => ({
    padding: '9px 20px', borderRadius: '8px',
    border: 'none', background: bg, color: color,
    fontSize: '13px', fontWeight: '600', cursor: 'pointer',
    opacity: actionLoading ? 0.7 : 1
  })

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

        <ConfirmModal
        isOpen={confirm.isOpen}
        onClose={hideConfirm}
        onConfirm={confirm.onConfirm}
        title={confirm.title}
        message={confirm.message}
        confirmText={confirm.confirmText}
        cancelText={confirm.cancelText}
        type={confirm.type}
        loading={actionLoading}
      />

        {/* RATING MODAL */}
        {showRatingModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div style={{ background: '#fff', borderRadius: '16px', padding: '2rem', width: '100%', maxWidth: '460px', position: 'relative' }}>
              <button onClick={() => setShowRatingModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#888' }}>
                <FiX size={20} />
              </button>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '4px' }}>
                Rate your {ratingTarget === 'worker' ? 'worker' : 'client'}
              </div>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>
                Your honest review helps build trust on JobsLink
              </div>
              <form onSubmit={handleRatingSubmit}>
                {['communication', 'quality', 'speed', 'professionalism'].map(metric => (
                  <div key={metric} style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px', textTransform: 'capitalize' }}>
                      {metric}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {[1, 2, 3, 4, 5].map(n => (
                        <div
                          key={n}
                          onClick={() => setRatingForm({ ...ratingForm, [metric]: n })}
                          style={{ width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '13px', fontWeight: '600', background: ratingForm[metric] >= n ? '#EF9F27' : '#f0f0f0', color: ratingForm[metric] >= n ? '#fff' : '#888', transition: 'all 0.15s' }}
                        >
                          {n}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div style={{ marginBottom: '1.2rem' }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>
                    Write a review (optional)
                  </div>
                  <textarea
                    value={ratingForm.review_text}
                    onChange={e => setRatingForm({ ...ratingForm, review_text: e.target.value })}
                    placeholder="Share your experience..."
                    rows={3}
                    style={{ ...inp, resize: 'vertical' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="submit" disabled={actionLoading} style={{ ...btn('#0F6E56', '#fff'), flex: 1 }}>
                    Submit review
                  </button>
                  <button type="button" onClick={() => setShowRatingModal(false)} style={{ ...btn('#f0f0f0', '#555'), flex: 1 }}>
                    Skip for now
                  </button>
                </div>
              </form>
            </div>
          </div>
       )}

        {/* DISPUTE MODAL */}
        {showDisputeModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div style={{ background: '#fff', borderRadius: '16px', padding: '2rem', width: '100%', maxWidth: '460px', position: 'relative' }}>
              <button onClick={() => setShowDisputeModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#888' }}>
                <FiX size={20} />
              </button>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '4px' }}>
                Open a dispute
              </div>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>
                Tell us what went wrong. Our team will review before any payment is released.
              </div>
              <form onSubmit={handleRaiseDispute}>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>
                    What's the issue?
                  </div>
                  <select
                    value={disputeForm.reason}
                    onChange={e => setDisputeForm({ ...disputeForm, reason: e.target.value })}
                    style={inp}
                  >
                    <option value="poor_quality">Poor quality work</option>
                    <option value="not_as_described">Not as described</option>
                    <option value="no_show">Worker didn't show up / finish</option>
                    <option value="payment_issue">Payment issue</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div style={{ marginBottom: '1.2rem' }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '6px' }}>
                    Describe what happened
                  </div>
                  <textarea
                    value={disputeForm.description}
                    onChange={e => setDisputeForm({ ...disputeForm, description: e.target.value })}
                    placeholder="Explain the issue in detail..."
                    required
                    rows={4}
                    style={{ ...inp, resize: 'vertical' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="submit" disabled={actionLoading} style={{ ...btn('#791F1F', '#fff'), flex: 1 }}>
                    {actionLoading ? 'Submitting...' : 'Submit dispute'}
                  </button>
                  <button type="button" onClick={() => setShowDisputeModal(false)} style={{ ...btn('#f0f0f0', '#555'), flex: 1 }}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* JOB HEADER */}
        <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '1.5rem', marginBottom: '1.2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '6px' }}>
                {job.title}
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px', fontSize: '12px', color: '#888' }}>
                <FiMapPin size={11} /> {job.address || job.state}
                <span style={{ marginLeft: '6px' }}><FiClock size={11} /> {new Date(job.createdAt).toLocaleDateString()}</span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 9px', borderRadius: '100px', background: urgency.bg, color: urgency.color }}>
                  {urgency.label}
                </span>
                <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 9px', borderRadius: '100px', background: status.bg, color: status.color }}>
                  {status.label}
                </span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0F6E56' }}>
                {job.budget_min && job.budget_max
                  ? `₦${Number(job.budget_min).toLocaleString()} - ₦${Number(job.budget_max).toLocaleString()}`
                  : 'Negotiable'}
              </div>
              <div style={{ fontSize: '11px', color: '#888', marginTop: '3px' }}>
                {job.hire_type === 'bidding' ? 'Open bidding' : 'Quick match'}
              </div>
            </div>
          </div>
          <div style={{ fontSize: '13px', color: '#555', lineHeight: '1.7', borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '1rem' }}>
            {job.description}
          </div>
        </div>

        {/* CLIENT — QUICK MATCH: WAITING FOR WORKER TO ACCEPT */}
{isClient && job.status === 'assigned' && job.hire_type === 'quick_match' && !job.worker_accepted && (
  <div style={{
    background: '#FFFBEB', border: '1px solid #FDE68A',
    borderRadius: '14px', padding: '1.5rem', marginBottom: '1.2rem'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
      <FiClock size={18} color="#D97706" />
      <div style={{ fontSize: '14px', fontWeight: '700', color: '#92400E' }}>
        Waiting for worker to accept
      </div>
    </div>
    <div style={{ fontSize: '12px', color: '#B45309', lineHeight: '1.6' }}>
      Your hire request has been sent. The worker needs to accept before you can fund escrow and start the job.
      You can chat them while waiting.
    </div>
  </div>
)}

{/* CLIENT — ASSIGNED STATE: FUND ESCROW */}
{isClient && job.status === 'assigned' && (job.hire_type !== 'quick_match' || job.worker_accepted === true) && (
  <div ref={escrowRef} style={{ background: '#fff', border: '2px solid #0F6E56', borderRadius: '14px', padding: '1.5rem', marginBottom: '1.2rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
      <FiLock size={18} color="#0F6E56" />
      <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F6E56' }}>
        Fund escrow to start the job
      </div>
    </div>
    <div style={{ fontSize: '12px', color: '#666', marginBottom: '1rem', lineHeight: '1.6' }}>
      Your payment of <strong>₦{Number(job?.final_price || 0).toLocaleString()}</strong> will be held safely in escrow.
      The worker only gets paid after you confirm the job is done.
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1rem', background: '#f7f8f6', borderRadius: '10px', padding: '0.9rem' }}>
      <div>
        <div style={{ fontSize: '11px', color: '#888', marginBottom: '3px' }}>Total amount</div>
        <div style={{ fontSize: '15px', fontWeight: '700' }}>₦{Number(job?.final_price || 0).toLocaleString()}</div>
      </div>
      <div>
        <div style={{ fontSize: '11px', color: '#888', marginBottom: '3px' }}>Worker receives (90%)</div>
        <div style={{ fontSize: '15px', fontWeight: '700', color: '#0F6E56' }}>
          ₦{(Number(job?.final_price || 0) * 0.9).toLocaleString()}
        </div>
      </div>
    </div>
    <button
      onClick={handleFundEscrow}
      disabled={actionLoading}
      style={{ ...btn('#0F6E56', '#fff'), width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '6px' }}
    >
      <FiLock size={14} />
      {actionLoading ? 'Processing...' : 'Fund escrow now'}
    </button>
  </div>
)}

        {/* CLIENT — AWAITING CONFIRMATION */}
        {isClient && job.status === 'awaiting_confirmation' && (
          <div style={{ background: '#E1F5EE', border: '1px solid #9FE1CB', borderRadius: '14px', padding: '1.5rem', marginBottom: '1.2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
              <FiCheckCircle size={18} color="#085041" />
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#085041' }}>
                Worker has marked this job as complete!
              </div>
            </div>
            <div style={{ fontSize: '12px', color: '#0F6E56', marginBottom: '1.2rem', lineHeight: '1.6' }}>
              Please review the completed work. If you are satisfied, release the payment to the worker.
              If there is a problem, you can open a dispute.
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleRelease} disabled={actionLoading} style={{ ...btn('#0F6E56', '#fff'), flex: 2 }}>
                <FiCheckCircle size={14} style={{ marginRight: '6px' }} />
                {actionLoading ? 'Processing...' : 'Confirm & release payment'}
              </button>
              <button
                onClick={() => setShowDisputeModal(true)}
                style={{ ...btn('#FCEBEB', '#791F1F'), flex: 1, border: '1px solid #F7C1C1' }}
              >
                <FiAlertCircle size={14} style={{ marginRight: '6px' }} />
                Open dispute
              </button>
            </div>
          </div>
        )}

        {/* CLIENT — IN PROGRESS */}
        {isClient && job.status === 'in_progress' && (
          <div style={{ background: '#f0faf6', border: '1px solid #E1F5EE', borderRadius: '12px', padding: '1rem 1.3rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FiClock size={18} color="#0F6E56" />
            <div style={{ fontSize: '13px', color: '#085041' }}>
              <strong>Job is in progress.</strong> Your escrow is locked safely. The worker will notify you when done.
            </div>
          </div>
        )}

        {/* CLIENT — COMPLETED */}
        {isClient && job.status === 'completed' && (
          <div style={{ background: '#EAF3DE', border: '1px solid #C0DD97', borderRadius: '12px', padding: '1rem 1.3rem', marginBottom: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiCheckCircle size={18} color="#27500A" />
              <div style={{ fontSize: '13px', color: '#27500A', fontWeight: '600' }}>
                Job completed successfully!
              </div>
            </div>
            <button
              onClick={() => { setRatingTarget('worker'); setShowRatingModal(true) }}
              style={{ ...btn('#0F6E56', '#fff'), display: 'flex', alignItems: 'center', gap: '5px' }}
            >
              Rate worker
            </button>
          </div>
        )}

        {/* WORKER — MARK COMPLETE */}
        {isWorker && job.status === 'in_progress' && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '14px', padding: '1.3rem', marginBottom: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '3px' }}>
                Finished the work?
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>
                Click the button to notify the client that the job is done
              </div>
            </div>
            <button onClick={handleMarkComplete} disabled={actionLoading} style={btn('#0F6E56', '#fff')}>
              {actionLoading ? 'Sending...' : '✓ Mark as complete'}
            </button>
          </div>
        )}

        {/* WORKER — AWAITING CLIENT CONFIRMATION */}
        {isWorker && job.status === 'awaiting_confirmation' && (
          <div style={{ background: '#FAEEDA', border: '1px solid #FAC775', borderRadius: '12px', padding: '1rem 1.3rem', marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#633806', marginBottom: '3px' }}>
              Waiting for client to confirm completion
            </div>
            <div style={{ fontSize: '12px', color: '#854F0B' }}>
              The client has been notified. Your payment will be released once they confirm.
            </div>
          </div>
        )}

        {/* WORKER — COMPLETED */}
        {isWorker && job.status === 'completed' && (
          <div style={{ background: '#EAF3DE', border: '1px solid #C0DD97', borderRadius: '12px', padding: '1rem 1.3rem', marginBottom: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiCheckCircle size={18} color="#27500A" />
              <div style={{ fontSize: '13px', color: '#27500A', fontWeight: '600' }}>
                Payment received! Job completed.
              </div>
            </div>
            <button
              onClick={() => { setRatingTarget('client'); setShowRatingModal(true) }}
              style={{ ...btn('#0F6E56', '#fff'), display: 'flex', alignItems: 'center', gap: '5px' }}
            >
              Rate client
            </button>
          </div>
        )}

        {/* ASSIGNED WORKER INFO */}
        {job.worker && (isClient || isWorker) && job.status !== 'open' && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1rem 1.2rem', marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '12px', fontWeight: '600', color: '#888', marginBottom: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
              {isClient ? 'Assigned worker' : 'Job client'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#0F6E56', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700' }}>
                {(isClient ? job.worker?.full_name : job.client?.full_name)?.charAt(0)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: '600' }}>
                  {isClient ? job.worker?.full_name : job.client?.full_name}
                </div>
                <div style={{ fontSize: '11px', color: '#888' }}>
                  {isClient ? 'Your assigned worker' : 'Posted this job'}
                </div>
              </div>
              <button style={{ ...btn('#0F6E56', '#fff'), display: 'flex', alignItems: 'center', gap: '5px' }}>
                <FiMessageSquare size={13} />
                Chat
              </button>
            </div>
          </div>
        )}

        {/* BIDS SECTION — client sees bids when job is open */}
                {/* CLIENT — QUICK MATCH JOB REOPENED (worker declined or hire expired) */}
        {isClient && job.status === 'open' && job.hire_type === 'quick_match' && (
          <div style={{ background: '#fff', border: '2px solid #EF9F27', borderRadius: '14px', padding: '1.5rem', marginBottom: '1.2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
              <FiAlertCircle size={18} color="#EF9F27" />
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#92400E' }}>
                This job needs a worker
              </div>
            </div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '1.2rem', lineHeight: '1.6' }}>
              Your last hire request wasn't accepted. You can try Quick Match with another worker, or open this job up for bidding so any worker can apply.
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => navigate(`/quick-match/${id}`)}
                style={{ ...btn('#0F6E56', '#fff'), flex: 1 }}
              >
                Try Quick Match again
              </button>
              <button
                onClick={handleSwitchToBidding}
                disabled={actionLoading}
                style={{ ...btn('#f0f0f0', '#555'), flex: 1 }}
              >
                Open for bidding
              </button>
            </div>
          </div>
        )}

        {/* BIDS SECTION — client sees bids when job is open */}
        {isClient && job.status === 'open' && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1.3rem', marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
              Bids received ({job.bids?.length || 0})
            </div>
            {!job.bids || job.bids.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#888', padding: '1.5rem', fontSize: '13px' }}>
                No bids yet. Workers will send proposals here.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {job.bids.map(bid => (
                  <div key={bid.id} style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: '10px', padding: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#0F6E56', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700' }}>
                          {bid.worker?.full_name?.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: '600' }}>{bid.worker?.full_name}</div>
                          <div style={{ fontSize: '11px', color: '#888' }}>
                            {bid.worker?.workerProfile?.avg_rating
                              ? `⭐ ${bid.worker.workerProfile.avg_rating} · ${bid.worker.workerProfile.total_jobs} jobs`
                              : 'New worker'}
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: '#0F6E56' }}>
                          ₦{Number(bid.amount).toLocaleString()}
                        </div>
                        {bid.est_hours && (
                          <div style={{ fontSize: '11px', color: '#888' }}>{bid.est_hours} hrs</div>
                        )}
                      </div>
                    </div>
                    <div style={{ fontSize: '12px', color: '#555', lineHeight: '1.6', marginBottom: '10px' }}>
                      {bid.proposal}
                    </div>
                    <button
                      onClick={() => handleAssign(bid.id)}
                      disabled={actionLoading}
                      style={{ ...btn('#0F6E56', '#fff') }}
                    >
                      ✓ Accept this bid
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* WORKER — PLACE BID */}
        {user?.role === 'worker' && job.status === 'open' && !isWorker && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1.3rem' }}>
            {!showBidForm ? (
              <button onClick={() => setShowBidForm(true)} style={{ ...btn('#0F6E56', '#fff'), width: '100%', justifyContent: 'center', display: 'flex' }}>
                Place a bid on this job
              </button>
            ) : (
              <form onSubmit={handlePlaceBid}>
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Your bid</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '5px' }}>Your price (₦)</div>
                    <input type="number" value={bidForm.amount} onChange={e => setBidForm({ ...bidForm, amount: e.target.value })} placeholder="e.g. 7500" required style={inp} />
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '5px' }}>Estimated hours</div>
                    <input type="number" value={bidForm.est_hours} onChange={e => setBidForm({ ...bidForm, est_hours: e.target.value })} placeholder="e.g. 2" style={inp} />
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#555', marginBottom: '5px' }}>Your proposal</div>
                  <textarea value={bidForm.proposal} onChange={e => setBidForm({ ...bidForm, proposal: e.target.value })} placeholder="Explain why you are the best person for this job..." required rows={3} style={{ ...inp, resize: 'vertical' }} />
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="submit" disabled={actionLoading} style={btn('#0F6E56', '#fff')}>
                    {actionLoading ? 'Submitting...' : 'Submit bid'}
                  </button>
                  <button type="button" onClick={() => setShowBidForm(false)} style={btn('#f0f0f0', '#555')}>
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
