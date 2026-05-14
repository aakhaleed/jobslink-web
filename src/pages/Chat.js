// src/pages/Chat.js
import { useState, useEffect, useRef } from 'react'
import Layout from '../components/Layout'
import useAuthStore from '../store/authStore'
import { getConversations, getMessages, sendMessage } from '../api/chat.api'
import toast from 'react-hot-toast'

const avatarColors = ['#0F6E56', '#185FA5', '#854F0B', '#993C1D', '#534AB7']

export default function Chat() {
  const { user } = useAuthStore()
  const [conversations, setConversations] = useState([])
  const [activeJob, setActiveJob] = useState(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { fetchConversations() }, [])
  useEffect(() => {
    if (activeJob) fetchMessages(activeJob.id)
  }, [activeJob])
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const fetchConversations = async () => {
    try {
      const res = await getConversations()
      setConversations(res.data.data.conversations || [])
    } catch (err) {
      toast.error('Could not load conversations')
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async (jobId) => {
    try {
      const res = await getMessages(jobId)
      setMessages(res.data.data.messages || [])
    } catch (err) {
      toast.error('Could not load messages')
    }
  }

  const handleSend = async (e) => {
    e.preventDefault()
    if (!text.trim() || !activeJob) return
    setSending(true)
    try {
      const receiverId = activeJob.client_id === user.id
        ? activeJob.worker_id
        : activeJob.client_id
      await sendMessage(activeJob.id, { content: text, receiver_id: receiverId })
      setText('')
      fetchMessages(activeJob.id)
    } catch (err) {
      toast.error('Could not send message')
    } finally {
      setSending(false)
    }
  }

  const getOtherPerson = (job) => {
    return job.client_id === user.id ? job.worker : job.client
  }

  return (
    <Layout>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        height: 'calc(100vh - 52px)',
        overflow: 'hidden'
      }}>

        {/* CONVERSATION LIST */}
        <div style={{
          borderRight: '1px solid rgba(0,0,0,0.08)',
          overflowY: 'auto',
          background: '#fff'
        }}>
          <div style={{
            padding: '1rem',
            borderBottom: '1px solid rgba(0,0,0,0.08)',
            fontSize: '14px', fontWeight: '600'
          }}>
            Messages
          </div>

          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#888', fontSize: '13px' }}>
              Loading...
            </div>
          ) : conversations.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#888', fontSize: '13px' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>💬</div>
              No conversations yet
            </div>
          ) : (
            conversations.map((job, i) => {
              const other = getOtherPerson(job)
              const lastMsg = job.messages?.[0]
              const isActive = activeJob?.id === job.id
              return (
                <div
                  key={job.id}
                  onClick={() => setActiveJob(job)}
                  style={{
                    padding: '0.85rem 1rem',
                    borderBottom: '1px solid rgba(0,0,0,0.06)',
                    cursor: 'pointer',
                    display: 'flex', gap: '10px',
                    background: isActive ? '#f0faf6' : '#fff',
                    borderLeft: isActive ? '3px solid #0F6E56' : '3px solid transparent',
                    transition: 'all 0.12s'
                  }}
                >
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: avatarColors[i % avatarColors.length],
                    color: '#fff', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: '13px',
                    fontWeight: '700', flexShrink: 0
                  }}>
                    {other?.full_name?.charAt(0)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '2px' }}>
                      {other?.full_name}
                    </div>
                    <div style={{
                      fontSize: '11px', color: '#888',
                      whiteSpace: 'nowrap', overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {lastMsg?.content || job.title}
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* CHAT WINDOW */}
        {!activeJob ? (
          <div style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'center', color: '#888',
            flexDirection: 'column', gap: '8px'
          }}>
            <div style={{ fontSize: '2rem' }}>💬</div>
            <div style={{ fontSize: '13px' }}>Select a conversation to start chatting</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

            {/* CHAT HEADER */}
            <div style={{
              padding: '0.85rem 1.5rem',
              borderBottom: '1px solid rgba(0,0,0,0.08)',
              background: '#fff',
              display: 'flex', alignItems: 'center', gap: '10px'
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: '#0F6E56', color: '#fff',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '13px', fontWeight: '700'
              }}>
                {getOtherPerson(activeJob)?.full_name?.charAt(0)}
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600' }}>
                  {getOtherPerson(activeJob)?.full_name}
                </div>
                <div style={{ fontSize: '11px', color: '#0F6E56' }}>
                  {activeJob.title}
                </div>
              </div>
              <div style={{
                marginLeft: 'auto',
                fontSize: '11px', fontWeight: '600',
                padding: '3px 9px', borderRadius: '100px',
                background: '#E1F5EE', color: '#085041'
              }}>
                🔒 Secure chat
              </div>
            </div>

            {/* MESSAGES */}
            <div style={{
              flex: 1, overflowY: 'auto',
              padding: '1.2rem', display: 'flex',
              flexDirection: 'column', gap: '10px',
              background: '#f7f8f6'
            }}>
              <div style={{
                textAlign: 'center', fontSize: '11px',
                color: '#888', background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '100px', padding: '4px 12px',
                width: 'fit-content', margin: '0 auto'
              }}>
                🔒 Never share personal details or pay outside JobsLink
              </div>

              {messages.length === 0 ? (
                <div style={{
                  textAlign: 'center', color: '#888',
                  fontSize: '13px', marginTop: '2rem'
                }}>
                  No messages yet. Say hello!
                </div>
              ) : (
                messages.map(msg => {
                  const isSent = msg.sender_id === user.id
                  return (
                    <div
                      key={msg.id}
                      style={{
                        maxWidth: '65%',
                        alignSelf: isSent ? 'flex-end' : 'flex-start',
                        display: 'flex', flexDirection: 'column',
                        gap: '3px',
                        alignItems: isSent ? 'flex-end' : 'flex-start'
                      }}
                    >
                      <div style={{
                        padding: '0.6rem 0.9rem',
                        borderRadius: '12px',
                        fontSize: '13px', lineHeight: '1.5',
                        background: isSent ? '#0F6E56' : '#fff',
                        color: isSent ? '#fff' : '#333',
                        border: isSent ? 'none' : '1px solid rgba(0,0,0,0.08)',
                        borderBottomRightRadius: isSent ? '3px' : '12px',
                        borderBottomLeftRadius: isSent ? '12px' : '3px'
                      }}>
                        {msg.content}
                      </div>
                      <div style={{ fontSize: '10px', color: '#888' }}>
                        {new Date(msg.createdAt).toLocaleTimeString('en-NG', {
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </div>
                    </div>
                  )
                })
              )}
              <div ref={bottomRef} />
            </div>

            {/* INPUT BAR */}
            <form
              onSubmit={handleSend}
              style={{
                padding: '0.85rem 1.5rem',
                background: '#fff',
                borderTop: '1px solid rgba(0,0,0,0.08)',
                display: 'flex', gap: '10px', alignItems: 'center'
              }}
            >
              <input
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Type a message..."
                style={{
                  flex: 1, padding: '0.55rem 1rem',
                  borderRadius: '100px',
                  border: '1px solid rgba(0,0,0,0.1)',
                  fontSize: '13px', outline: 'none',
                  background: '#f7f8f6'
                }}
              />
              <button
                type="submit"
                disabled={sending || !text.trim()}
                style={{
                  width: '36px', height: '36px',
                  borderRadius: '50%', background: '#0F6E56',
                  color: '#fff', border: 'none',
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center', cursor: 'pointer',
                  fontSize: '16px', flexShrink: 0
                }}
              >
                ➤
              </button>
            </form>
          </div>
        )}
      </div>
    </Layout>
  )
}