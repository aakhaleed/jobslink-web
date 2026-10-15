// src/pages/Wallet.js
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { getWallet, fundWallet, getTransactions, requestWithdrawal, updateBankDetails } from '../api/wallet.api'
import toast from 'react-hot-toast'

export default function Wallet() {
  const [wallet, setWallet] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [amount, setAmount] = useState('')
  const [funding, setFunding] = useState(false)
  const [showFundForm, setShowFundForm] = useState(false)
  const [showWithdrawForm, setShowWithdrawForm] = useState(false)
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [withdrawing, setWithdrawing] = useState(false)
  const [bankForm, setBankForm] = useState({ bank_name: '', account_number: '', account_name: '' })
  const [savingBank, setSavingBank] = useState(false)
  const [confirmAction, setConfirmAction] = useState(null) // { title, message, onConfirm }
  const [editingBank, setEditingBank] = useState(false)
  const [selectedTxn, setSelectedTxn] = useState(null)
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const txnId = searchParams.get('transactionId')
    if (txnId && transactions.length > 0) {
      const found = transactions.find(t => t.id === txnId)
      if (found) setSelectedTxn(found)
    }
  }, [transactions])

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [walletRes, txRes] = await Promise.all([
        getWallet(),
        getTransactions()
      ])
      setWallet(walletRes.data.data.wallet)
      setTransactions(txRes.data.data.transactions || [])
    } catch (err) {
      toast.error('Could not load wallet')
    } finally {
      setLoading(false)
    }
  }

  const handleFund = async (e) => {
    e.preventDefault()
    if (!amount || amount < 100) {
      toast.error('Minimum deposit is ₦100')
      return
    }
    setFunding(true)
    try {
      await fundWallet({ amount: parseFloat(amount), gateway: 'paystack' })
      toast.success(`₦${Number(amount).toLocaleString()} added to your wallet!`)
      setAmount('')
      setShowFundForm(false)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not fund wallet')
    } finally {
      setFunding(false)
    }
  }
  
  const hasBankDetails = wallet?.bank_name && wallet?.account_number

  const confirmSaveBank = (e) => {
    e.preventDefault()
    setConfirmAction({
      title: 'Confirm bank details',
      message: `Save ${bankForm.account_name} — ${bankForm.bank_name} (${bankForm.account_number})? Make sure this is correct, as withdrawals will be sent here.`,
      onConfirm: doSaveBank
    })
  }

  const doSaveBank = async () => {
    setSavingBank(true)
    try {
      await updateBankDetails(bankForm)
      toast.success('Bank details saved')
      setEditingBank(false)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save bank details')
    } finally {
      setSavingBank(false)
      setConfirmAction(null)
    }
  }

  const confirmWithdraw = (e) => {
    e.preventDefault()
    if (!withdrawAmount || withdrawAmount <= 0) {
      toast.error('Enter a valid amount')
      return
    }
    if (parseFloat(withdrawAmount) > parseFloat(wallet?.available_balance || 0)) {
      toast.error('Amount exceeds your available balance')
      return
    }
    setConfirmAction({
      title: 'Confirm withdrawal',
      message: `Withdraw ₦${Number(withdrawAmount).toLocaleString()} to ${wallet.bank_name} — ${wallet.account_number}? This amount will be reserved immediately.`,
      onConfirm: doWithdraw
    })
  }

  const doWithdraw = async () => {
    setWithdrawing(true)
    try {
      await requestWithdrawal({ amount: parseFloat(withdrawAmount) })
      toast.success('Withdrawal request submitted — pending admin approval')
      setWithdrawAmount('')
      setShowWithdrawForm(false)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit withdrawal')
    } finally {
      setWithdrawing(false)
      setConfirmAction(null)
    }
  }

  const txIcons = {
    deposit: { icon: '💸', bg: '#E1F5EE', color: '#085041' },
    withdrawal: { icon: '🏦', bg: '#FCEBEB', color: '#791F1F' },
    escrow_lock: { icon: '🔒', bg: '#FAEEDA', color: '#633806' },
    escrow_release: { icon: '✅', bg: '#FCEBEB', color: '#791F1F' },
    refund: { icon: '↩️', bg: '#E1F5EE', color: '#085041' },
    platform_fee: { icon: '📊', bg: '#F1EFE8', color: '#444' }
  }

  const isPositive = (type) => ['deposit', 'refund', 'escrow_release'].includes(type)

  if (loading) return (
    <Layout>
      <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
        Loading wallet...
      </div>
    </Layout>
  )

  return (
    <Layout>
      <div style={{ padding: '1.8rem 2rem' }}>

        <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '3px' }}>
          Wallet
        </div>
        <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>
          Manage your JobsLink balance and transactions
        </div>

        {/* WALLET HERO */}
        <div style={{
          background: '#0F6E56',
          borderRadius: '16px',
          padding: '1.8rem',
          color: '#fff',
          marginBottom: '1.2rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', right: '-30px', top: '-30px',
            width: '140px', height: '140px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)'
          }} />
          <div style={{ fontSize: '12px', opacity: 0.75, marginBottom: '5px' }}>
            Available balance
          </div>
          <div style={{
            fontSize: '2.5rem', fontWeight: '700',
            letterSpacing: '-1px', marginBottom: '4px'
          }}>
            ₦{Number(wallet?.available_balance || 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '1.5rem' }}>
            Pending: ₦{Number(wallet?.pending_balance || 0).toLocaleString()}
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
           <button
              onClick={() => setShowFundForm(!showFundForm)}
              style={{
                background: '#fff', color: '#0F6E56',
                border: 'none', padding: '7px 18px',
                borderRadius: '8px', fontSize: '13px',
                fontWeight: '600', cursor: 'pointer'
              }}
            >
              + Fund wallet
            </button>
            <button
              onClick={() => setShowWithdrawForm(!showWithdrawForm)}
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.3)',
                padding: '7px 18px', borderRadius: '8px',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer'
              }}>
              ↑ Withdraw
            </button>
          </div>
        </div>

        {/* FUND FORM */}
        {showFundForm && (
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px',
            padding: '1.3rem',
            marginBottom: '1.2rem'
          }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
              Fund your wallet
            </div>
            <form onSubmit={handleFund} style={{ display: 'flex', gap: '10px' }}>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Enter amount e.g. 5000"
                required
                style={{
                  flex: 1,
                  padding: '0.65rem 0.9rem',
                  borderRadius: '9px',
                  border: '1.5px solid rgba(0,0,0,0.1)',
                  fontSize: '13px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                disabled={funding}
                style={{
                  background: funding ? '#ccc' : '#0F6E56',
                  color: '#fff', border: 'none',
                  padding: '0.65rem 1.5rem',
                  borderRadius: '9px', fontSize: '13px',
                  fontWeight: '600', cursor: funding ? 'not-allowed' : 'pointer'
                }}
              >
                {funding ? 'Processing...' : 'Add money'}
              </button>
            </form>
            <div style={{ fontSize: '11px', color: '#888', marginTop: '8px' }}>
              💳 Powered by Paystack & Flutterwave · Minimum ₦100
            </div>
          </div>
        )}

        {showWithdrawForm && (
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', padding: '1.3rem', marginBottom: '1.2rem' }}>
            {(!hasBankDetails || editingBank) ? (
              <>
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '0.5rem' }}>
                  {hasBankDetails ? 'Edit bank details' : 'Add your bank details first'}
                </div>
                <div style={{ fontSize: '12px', color: '#888', marginBottom: '1rem' }}>
                  We need this to know where to send your withdrawal.
                </div>
                <form onSubmit={confirmSaveBank}>
                  <input
                    value={bankForm.bank_name}
                    onChange={e => setBankForm({ ...bankForm, bank_name: e.target.value })}
                    placeholder="Bank name (e.g. GTBank)"
                    required
                    style={{ width: '100%', padding: '0.6rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '13px', outline: 'none', marginBottom: '10px' }}
                  />
                  <input
                    value={bankForm.account_number}
                    onChange={e => setBankForm({ ...bankForm, account_number: e.target.value })}
                    placeholder="Account number"
                    required
                    style={{ width: '100%', padding: '0.6rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '13px', outline: 'none', marginBottom: '10px' }}
                  />
                  <input
                    value={bankForm.account_name}
                    onChange={e => setBankForm({ ...bankForm, account_name: e.target.value })}
                    placeholder="Account name"
                    required
                    style={{ width: '100%', padding: '0.6rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '13px', outline: 'none', marginBottom: '12px' }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="submit" disabled={savingBank} style={{ flex: 1, padding: '0.65rem', background: savingBank ? '#ccc' : '#0F6E56', color: '#fff', border: 'none', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: savingBank ? 'not-allowed' : 'pointer' }}>
                      {savingBank ? 'Saving...' : 'Save bank details'}
                    </button>
                    {hasBankDetails && (
                      <button type="button" onClick={() => setEditingBank(false)} style={{ padding: '0.65rem 1.2rem', background: '#f7f8f6', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>
                    Withdraw to {wallet.bank_name} — {wallet.account_number}
                  </div>
                  <button
                    onClick={() => {
                      setBankForm({ bank_name: wallet.bank_name, account_number: wallet.account_number, account_name: wallet.account_name })
                      setEditingBank(true)
                    }}
                    style={{ background: 'none', border: 'none', color: '#0F6E56', fontSize: '12px', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Edit
                  </button>
                </div>
                <div style={{ fontSize: '12px', color: '#888', marginBottom: '1rem' }}>
                  Available: ₦{Number(wallet?.available_balance || 0).toLocaleString()}
                </div>
                <form onSubmit={confirmWithdraw} style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={e => setWithdrawAmount(e.target.value)}
                    placeholder="Enter amount"
                    required
                    style={{ flex: 1, padding: '0.65rem 0.9rem', borderRadius: '9px', border: '1.5px solid rgba(0,0,0,0.1)', fontSize: '13px', outline: 'none' }}
                  />
                  <button type="submit" disabled={withdrawing} style={{ background: withdrawing ? '#ccc' : '#0F6E56', color: '#fff', border: 'none', padding: '0.65rem 1.5rem', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: withdrawing ? 'not-allowed' : 'pointer' }}>
                    {withdrawing ? 'Submitting...' : 'Request withdrawal'}
                  </button>
                </form>
                <div style={{ fontSize: '11px', color: '#888', marginTop: '8px' }}>
                  Funds will be reserved immediately and reviewed by our team before payout.
                </div>
              </>
            )}
          </div>
        )}

        {/* STATS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px',
            padding: '1rem 1.2rem'
          }}>
            <div style={{ fontSize: '11px', color: '#888', marginBottom: '4px' }}>
              Total spent (all time)
            </div>
            <div style={{ fontSize: '1.3rem', fontWeight: '700' }}>
              ₦{Number(wallet?.total_spent || 0).toLocaleString()}
            </div>
          </div>
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px',
            padding: '1rem 1.2rem'
          }}>
            <div style={{ fontSize: '11px', color: '#888', marginBottom: '4px' }}>
              Total earned (all time)
            </div>
            <div style={{ fontSize: '1.3rem', fontWeight: '700', color: '#0F6E56' }}>
              ₦{Number(wallet?.total_earned || 0).toLocaleString()}
            </div>
          </div>
        </div>

        {/* TRANSACTIONS */}
        <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
          Transaction history
        </div>

        {transactions.length === 0 ? (
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px',
            padding: '3rem',
            textAlign: 'center',
            color: '#888'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>💰</div>
            <div style={{ fontSize: '13px' }}>No transactions yet</div>
          </div>
        ) : (
          <div style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '12px',
            overflow: 'hidden'
          }}>
            {transactions.map((tx, i) => {
              const style = txIcons[tx.type] || txIcons.deposit
              const positive = isPositive(tx.type)
              return (
                <div
                  key={tx.id}
                  onClick={() => tx.type === 'withdrawal' && setSelectedTxn(tx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '0.9rem 1.2rem',
                    cursor: tx.type === 'withdrawal' ? 'pointer' : 'default',
                    borderBottom: i < transactions.length - 1
                      ? '1px solid rgba(0,0,0,0.06)'
                      : 'none'
                  }}
                >
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: style.bg, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: '16px', flexShrink: 0
                  }}>
                    {style.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: '600' }}>
                      {tx.description}
                    </div>
                    <div style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>
                      {new Date(tx.createdAt).toLocaleDateString('en-NG', {
                        day: 'numeric', month: 'short',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </div>
                    {tx.type === 'withdrawal' && (
                      <span style={{
                        display: 'inline-block', marginTop: '4px', fontSize: '10px', fontWeight: '600',
                        padding: '2px 8px', borderRadius: '100px', textTransform: 'capitalize',
                        background: tx.status === 'success' ? '#E1F5EE' : tx.status === 'failed' ? '#FCEBEB' : tx.status === 'on_hold' ? '#FAEEDA' : '#E6F1FB',
                        color: tx.status === 'success' ? '#085041' : tx.status === 'failed' ? '#791F1F' : tx.status === 'on_hold' ? '#633806' : '#0C447C'
                      }}>
                        {tx.status === 'pending' ? 'Awaiting review' : tx.status === 'on_hold' ? 'On hold' : tx.status}
                      </span>
                    )}
                    {tx.status === 'failed' && tx.error_message && (
                      <div style={{ fontSize: '10px', color: '#791F1F', marginTop: '3px' }}>
                        Reason: {tx.error_message}
                      </div>
                    )}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    color: positive ? '#0F6E56' : '#A32D2D'
                  }}>
                    {positive ? '+' : '-'}₦{Number(tx.amount).toLocaleString()}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* CONFIRMATION MODAL */}
        {confirmAction && (
          <div onClick={() => setConfirmAction(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: '16px', padding: '1.6rem', width: '100%', maxWidth: '380px' }}>
              <div style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '8px' }}>{confirmAction.title}</div>
              <div style={{ fontSize: '13px', color: '#555', marginBottom: '1.4rem', lineHeight: '1.5' }}>{confirmAction.message}</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => setConfirmAction(null)} style={{ flex: 1, padding: '0.65rem', background: '#f7f8f6', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                  Cancel
                </button>
                <button onClick={confirmAction.onConfirm} style={{ flex: 1, padding: '0.65rem', background: '#0F6E56', color: '#fff', border: 'none', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* WITHDRAWAL DETAILS MODAL */}
        {selectedTxn && (
          <div onClick={() => setSelectedTxn(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: '16px', padding: '1.8rem', width: '100%', maxWidth: '440px' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '4px' }}>Withdrawal details</div>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '1.5rem' }}>
                ₦{Number(selectedTxn.amount).toLocaleString()} — requested {new Date(selectedTxn.createdAt).toLocaleString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </div>

              {/* PROGRESS STEPS */}
              {(() => {
                const isFailed = selectedTxn.status === 'failed'
                const isSuccess = selectedTxn.status === 'success'
                const isOnHold = selectedTxn.status === 'on_hold'
                const step2Label = isOnHold ? 'On hold' : 'Under review'
                const step3Label = isFailed ? 'Rejected' : isSuccess ? 'Paid out' : 'Awaiting decision'
                const step3Done = isFailed || isSuccess

                const steps = [
                  { label: 'Requested', done: true },
                  { label: step2Label, done: true },
                  { label: step3Label, done: step3Done, isFinal: true }
                ]

                return (
                  <div style={{ display: 'flex', marginBottom: '1.5rem' }}>
                    {steps.map((step, i) => (
                      <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <div style={{
                            width: '26px', height: '26px', borderRadius: '50%', margin: '0 auto',
                            background: step.done ? (isFailed && step.isFinal ? '#A32D2D' : '#0F6E56') : '#e5e5e5',
                            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '12px', fontWeight: '700', flexShrink: 0
                          }}>
                            {step.done ? (isFailed && step.isFinal ? '✕' : '✓') : i + 1}
                          </div>
                          {i < steps.length - 1 && (
                            <div style={{ flex: 1, height: '2px', background: steps[i + 1].done ? '#0F6E56' : '#e5e5e5' }} />
                          )}
                        </div>
                        <div style={{ fontSize: '10px', color: '#666', marginTop: '6px', fontWeight: '600' }}>{step.label}</div>
                      </div>
                    ))}
                  </div>
                )
              })()}

              {/* DETAILS */}
              <div style={{ background: '#f7f8f6', borderRadius: '10px', padding: '1rem' }}>
                {[
                  { label: 'Amount', value: `₦${Number(selectedTxn.amount).toLocaleString()}` },
                  { label: 'Sent to', value: selectedTxn.description?.replace('Withdrawal request to ', '') || 'N/A' },
                  { label: 'Reference', value: selectedTxn.reference || 'N/A' },
                  { label: 'Status', value: selectedTxn.status.replace('_', ' ') },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: i < 3 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}>
                    <div style={{ fontSize: '12px', color: '#888' }}>{item.label}</div>
                    <div style={{ fontSize: '12px', fontWeight: '600', textTransform: 'capitalize' }}>{item.value}</div>
                  </div>
                ))}
              </div>

              {selectedTxn.status === 'failed' && selectedTxn.error_message && (
                <div style={{ background: '#FCEBEB', color: '#791F1F', borderRadius: '10px', padding: '0.8rem', fontSize: '12px', marginTop: '1rem' }}>
                  <strong>Reason for rejection:</strong> {selectedTxn.error_message}
                </div>
              )}
              {selectedTxn.status === 'on_hold' && selectedTxn.description && (
                <div style={{ background: '#FAEEDA', color: '#633806', borderRadius: '10px', padding: '0.8rem', fontSize: '12px', marginTop: '1rem' }}>
                  <strong>On hold:</strong> {selectedTxn.description}
                </div>
              )}

              <button onClick={() => setSelectedTxn(null)} style={{ width: '100%', marginTop: '1.2rem', padding: '0.65rem', background: '#f7f8f6', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                Close
              </button>
            </div>
          </div>
        )}
      
    </Layout>
  )
}