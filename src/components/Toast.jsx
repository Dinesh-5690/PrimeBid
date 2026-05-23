import React, { useEffect } from 'react'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [message])

  if (!message) return null

  return (
    <div className={`notification-toast show ${type === 'error' ? 'toast-error' : ''}`}>
      <span className="toast-icon">{type === 'error' ? '✕' : '✓'}</span>
      <span className="toast-message">{message}</span>
    </div>
  )
}
