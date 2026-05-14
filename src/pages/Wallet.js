// src/pages/Wallet.js
import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { getWallet, fundWallet, getTransactions } from '../api/wallet.api'
import toast from 'react-hot-toast'

export default function Wallet() {
  const [wallet, setWallet] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [amount, setAmount] = useState('')
  const [funding, setFunding] = useState(false)
  const [showFundForm, setShowFundForm] = useState(false)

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
            <button style={{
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
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '0.9rem 1.2rem',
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
      </div>
    </Layout>
  )
}