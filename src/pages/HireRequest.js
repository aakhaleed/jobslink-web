import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  FiArrowLeft, FiZap, FiMapPin, FiClock,
  FiDollarSign, FiTool, FiCheckCircle, FiXCircle,
  FiMessageSquare, FiShield
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import Layout from '../components/Layout'
import { getJob, respondToHire } from '../api/jobs.api'
import useAuthStore from '../store/authStore'

const G = '#16A34A'

export default function HireRequest() {
  const { jobId }   = useParams()
  const navigate    = useNavigate()
  const { user } = useAuthStore()
  const [job, setJob]               = useState(null)
  const [loading, setLoading]       = useState(true)
  const [responding, setResponding] = useState(null)
  const [confirmAction, setConfirmAction] = useState(null)
  const [justDeclined, setJustDeclined] = useState(false)

  useEffect(() => { fetchJob() }, [jobId])

  const fetchJob = async () => {
    try {
      const res = await getJob(jobId)
      setJob(res.data.data.job)
    } catch {
      toast.error('Could not load job details')
    } finally {
      setLoading(false)
    }
  }

  const handleRespond = (action) => {
    setConfirmAction(action)
  }

    const confirmRespond = async () => {
    const action = confirmAction
    setConfirmAction(null)
    setResponding(action)
    try {
      await respondToHire(jobId, action)
      if (action === 'accept') {
        toast.success('Job accepted! Waiting for client to fund escrow.')
        navigate(`/jobs/${jobId}`)
      } else {
        toast.success('Job declined.')
        setJustDeclined(true) // show inline confirmation instead of navigating away
      }
    } catch (err) {
      console.error('RESPOND ERROR:', err.response?.status, err.response?.data)
      toast.error(err.response?.data?.message || 'Could not respond')
    } finally {
      setResponding(null)
    }
  }

  if (loading) return (
    <Layout>
      <div style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>
        Loading hire request...
      </div>
    </Layout>
  )

  if (!job) return (
    <Layout>
      <div style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>
        Job not found.
      </div>
    </Layout>
  )

  const client = job.client

  return (
    <Layout>
      <div style={{ maxWidth: '640px', padding: '1.5rem 2rem' }}>

        {/* BACK */}
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '13px', color: '#666', marginBottom: '1.5rem', padding: 0
          }}
        >
          <FiArrowLeft size={16} /> Back
        </button>

        {/* HERO BANNER */}
        <div style={{
          background: 'linear-gradient(135deg, #16A34A, #15803D)',
          borderRadius: '16px', padding: '2rem',
          textAlign: 'center', marginBottom: '1.5rem',
          position: 'relative', overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.06,
            backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }} />
          <div style={{
            width: 64, height: 64, borderRadius: '20px',
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1rem'
          }}>
            <FiZap size={28} color="#fff" />
          </div>
          <h2 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: '900', marginBottom: '8px', margin: '0 0 8px' }}>
            You've been selected!
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
            A client wants to hire you directly via Quick Match. Review the details and respond.
          </p>
        </div>

        {/* CLIENT CARD */}
        <div style={{
          background: '#fff', borderRadius: '14px',
          border: '1px solid #E5E7EB', padding: '1.2rem',
          marginBottom: '1rem'
        }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>
            Client
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: G, color: '#fff', fontWeight: '800',
              fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {client?.full_name?.charAt(0)?.toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '15px', fontWeight: '700' }}>{client?.full_name}</div>
              <div style={{ fontSize: '12px', color: '#888' }}>
                Member since {new Date(client?.createdAt).getFullYear()}
              </div>
            </div>
            {client?.is_verified && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                background: '#DCFCE7', color: G, fontSize: '11px',
                fontWeight: '700', padding: '4px 10px', borderRadius: '100px'
              }}>
                <FiShield size={11} /> Verified
              </div>
            )}
          </div>
        </div>

        {/* JOB DETAILS */}
        <div style={{
          background: '#fff', borderRadius: '14px',
          border: '1px solid #E5E7EB', overflow: 'hidden',
          marginBottom: '1rem'
        }}>
          <div style={{
            padding: '1rem 1.2rem', borderBottom: '1px solid #F3F4F6',
            fontSize: '11px', fontWeight: '700', color: '#888',
            textTransform: 'uppercase', letterSpacing: '0.5px'
          }}>
            Job Details
          </div>
          {[
            { icon: FiTool,       label: 'Title',    value: job.title },
            { icon: FiTool,       label: 'Category', value: job.category?.replace(/_/g, ' ') },
            { icon: FiMapPin,     label: 'Location', value: job.state },
            { icon: FiClock,      label: 'Urgency',  value: job.urgency?.replace(/_/g, ' ') },
            { icon: FiDollarSign, label: 'Budget',   value: job.budget_max ? `₦${Number(job.budget_max).toLocaleString()}` : 'Negotiable' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '0.9rem 1.2rem',
              borderBottom: i < 4 ? '1px solid #F9FAFB' : 'none'
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '8px',
                background: '#F0FDF4', display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <item.icon size={15} color={G} />
              </div>
              <div>
                <div style={{ fontSize: '11px', color: '#888' }}>{item.label}</div>
                <div style={{ fontSize: '13px', fontWeight: '600', textTransform: 'capitalize' }}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* DESCRIPTION */}
        <div style={{
          background: '#fff', borderRadius: '14px',
          border: '1px solid #E5E7EB', padding: '1.2rem',
          marginBottom: '1rem'
        }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>
            Description
          </div>
          <p style={{ fontSize: '13px', color: '#444', lineHeight: 1.7, margin: 0 }}>
            {job.description}
          </p>
        </div>

        {/* CHAT FIRST */}
        <div
          onClick={() => navigate(`/chat?job=${jobId}`)}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            background: '#F0FDF4', borderRadius: '12px',
            padding: '1rem 1.2rem', marginBottom: '1.5rem',
            border: '1.5px solid #DCFCE7', cursor: 'pointer'
          }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: '10px',
            background: '#DCFCE7', display: 'flex',
            alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <FiMessageSquare size={17} color={G} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#15803D' }}>
              Have questions? Chat the client first
            </div>
            <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>
              Clarify details before accepting or declining
            </div>
          </div>
          <div style={{ fontSize: '13px', color: G, fontWeight: '700' }}>Chat →</div>
        </div>

        {/* ACTION BUTTONS */}
                {/* ACTION BUTTONS */}
        {justDeclined ? (
          <div style={{
            background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: '12px',
            padding: '1.2rem', textAlign: 'center', marginBottom: '1rem'
          }}>
            <div style={{ fontWeight: '700', color: '#991B1B', marginBottom: '6px' }}>
              You declined this hire request
            </div>
            <div style={{ fontSize: '13px', color: '#B91C1C', marginBottom: '1rem' }}>
              The client has been notified and can choose another worker.
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              style={{ padding: '0.6rem 1.4rem', borderRadius: '9px', border: 'none', background: '#991B1B', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
            >
              Back to dashboard
            </button>
          </div>
        ) : job.worker_id !== user?.id ? (
          <div style={{
            background: '#F3F4F6', border: '1px solid #E5E7EB', borderRadius: '12px',
            padding: '1.2rem', textAlign: 'center', marginBottom: '1rem'
          }}>
            <div style={{ fontWeight: '700', color: '#374151', marginBottom: '6px' }}>
              This hire request is no longer active
            </div>
            <div style={{ fontSize: '13px', color: '#6B7280', marginBottom: '1rem' }}>
              It may have already been responded to, or the client picked another worker.
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              style={{ padding: '0.6rem 1.4rem', borderRadius: '9px', border: 'none', background: '#374151', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
            >
              Back to dashboard
            </button>
          </div>
        ) : !job.worker_accepted ? (
  <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => handleRespond('reject')}
            disabled={responding !== null}
            style={{
              flex: 1, display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: '8px',
              padding: '0.9rem', borderRadius: '12px',
              border: '1.5px solid #DC2626', background: '#fff',
              color: '#DC2626', fontSize: '14px', fontWeight: '700',
              cursor: responding ? 'not-allowed' : 'pointer',
              opacity: responding === 'reject' ? 0.6 : 1
            }}
          >
            <FiXCircle size={17} />
            {responding === 'reject' ? 'Declining...' : 'Decline'}
          </button>
          <button
            onClick={() => handleRespond('accept')}
            disabled={responding !== null}
            style={{
              flex: 2, display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: '8px',
              padding: '0.9rem', borderRadius: '12px',
              border: 'none', background: G,
              color: '#fff', fontSize: '14px', fontWeight: '700',
              cursor: responding ? 'not-allowed' : 'pointer',
              opacity: responding === 'accept' ? 0.7 : 1,
              boxShadow: '0 4px 16px rgba(22,163,74,0.3)'
            }}
          >
            <FiCheckCircle size={17} />
            {responding === 'accept' ? 'Accepting...' : 'Accept this job'}
          </button>
         </div>
) : (
  <div
    style={{
      background: '#ECFDF5',
      border: '1px solid #10B981',
      borderRadius: '12px',
      padding: '1rem',
      textAlign: 'center',
      marginBottom: '1rem'
    }}
  >
    <div
      style={{
        fontWeight: '700',
        color: '#065F46',
        marginBottom: '6px'
      }}
    >
      ✅ You already accepted this job
    </div>

    <div
      style={{
        fontSize: '13px',
        color: '#047857'
      }}
    >
      Waiting for the client to fund escrow before work begins.
    </div>
  </div>
)}

        {/* ESCROW NOTE */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: '8px',
          marginTop: '1rem', padding: '0.75rem 1rem',
          background: '#FFFBEB', borderRadius: '10px',
          border: '1px solid #FDE68A'
        }}>
          <FiShield size={14} color="#D97706" style={{ marginTop: '1px', flexShrink: 0 }} />
          <p style={{ fontSize: '12px', color: '#92400E', margin: 0, lineHeight: 1.6 }}>
            Payment is protected by escrow. You'll only get paid after the client confirms work is done.
          </p>
        </div>

      </div>

      {/* CUSTOM CONFIRM MODAL */}
      {confirmAction && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '1rem'
        }}>
          <div style={{
            background: '#fff', borderRadius: '20px',
            padding: '2rem', maxWidth: '380px', width: '100%',
            boxShadow: '0 24px 64px rgba(0,0,0,0.2)'
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: '16px',
              background: confirmAction === 'accept' ? '#DCFCE7' : '#FEE2E2',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.2rem'
            }}>
              {confirmAction === 'accept'
                ? <FiCheckCircle size={26} color={G} />
                : <FiXCircle size={26} color="#DC2626" />
              }
            </div>

            <h3 style={{ textAlign: 'center', fontSize: '1.1rem', fontWeight: '800', marginBottom: '8px' }}>
              {confirmAction === 'accept' ? 'Accept this job?' : 'Decline this job?'}
            </h3>
            <p style={{ textAlign: 'center', fontSize: '13px', color: '#666', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {confirmAction === 'accept'
                ? 'The client will be notified to fund escrow before work begins.'
                : 'The job will be reopened and the client will be notified to find another worker.'}
            </p>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setConfirmAction(null)}
                style={{
                  flex: 1, padding: '0.8rem', borderRadius: '10px',
                  border: '1.5px solid #E5E7EB', background: '#fff',
                  fontSize: '14px', fontWeight: '600', cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmRespond}
                disabled={responding !== null}
                style={{
                  flex: 2, padding: '0.8rem', borderRadius: '10px',
                  border: 'none',
                  background: confirmAction === 'accept' ? G : '#DC2626',
                  color: '#fff', fontSize: '14px', fontWeight: '700',
                  cursor: responding ? 'not-allowed' : 'pointer'
                }}
              >
                {responding
                  ? (confirmAction === 'accept' ? 'Accepting...' : 'Declining...')
                  : (confirmAction === 'accept' ? 'Yes, accept' : 'Yes, decline')
                }
              </button>
            </div>
          </div>
        </div>
      )}

    </Layout>
  )
}