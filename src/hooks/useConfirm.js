// src/hooks/useConfirm.js
// A hook that makes it easy to use ConfirmModal
// anywhere in the app with just a few lines.

import { useState } from 'react'

export default function useConfirm() {
  const [confirm, setConfirm] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    type: 'default',
    onConfirm: null
  })

  const showConfirm = ({
    title,
    message,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    type = 'default',
    onConfirm
  }) => {
    setConfirm({
      isOpen: true,
      title,
      message,
      confirmText,
      cancelText,
      type,
      onConfirm
    })
  }

  const hideConfirm = () => {
    setConfirm(prev => ({ ...prev, isOpen: false }))
  }

  return { confirm, showConfirm, hideConfirm }
}