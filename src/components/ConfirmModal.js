// src/components/ConfirmModal.js
// A reusable confirmation dialog.
// Use this before any major action like
// releasing payment, hiring, deleting, etc.

import { FiAlertCircle, FiX } from 'react-icons/fi'

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'default',
  loading = false
}) {
  if (!isOpen) return null

  const colors = {
    default: { btn: '#0F6E56', icon: '#0F6E56', iconBg: '#E1F5EE' },
    danger: { btn: '#A32D2D', icon: '#A32D2D', iconBg: '#FCEBEB' },
    warning: { btn: '#854F0B', icon: '#854F0B', iconBg: '#FAEEDA' },
    success: { btn: '#0F6E56', icon: '#0F6E56', iconBg: '#E1F5EE' }
  }

  const color = colors[type] || colors.default

  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ background: '#fff', borderRadius: '16px', padding: '2rem', width: '100%', maxWidth: '420px', position: 'relative', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
      >
        {/* CLOSE */}
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#888', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <FiX size={20} />
        </button>

        {/* ICON */}
        <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: color.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem' }}>
          <FiAlertCircle size={24} color={color.icon} />
        </div>

        {/* TITLE */}
        <div style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '8px', color: '#111' }}>
          {title}
        </div>

        {/* MESSAGE */}
        <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '1.8rem' }}>
          {message}
        </div>

        {/* BUTTONS */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={onClose}
            disabled={loading}
            style={{ flex: 1, padding: '0.75rem', background: '#f5f5f5', color: '#555', border: 'none', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            style={{ flex: 1, padding: '0.75rem', background: loading ? '#ccc' : color.btn, color: '#fff', border: 'none', borderRadius: '9px', fontSize: '13px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Please wait...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}