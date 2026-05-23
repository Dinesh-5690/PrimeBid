import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function ForgotPassword() {
  const { resetPassword, users } = useAuth()
  const [email, setEmail] = useState('')
  const [step, setStep] = useState(1)
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState('')
  const [verificationCode] = useState('123456')

  const handleSend = e => {
    e.preventDefault()
    if (!users.some(u => u.email === email)) {
      setMessage('No account found with this email.')
      return
    }
    setStep(2)
    setMessage('Verification code sent. Use 123456 to continue.')
  }

  const handleVerify = e => {
    e.preventDefault()
    if (code !== verificationCode) {
      setMessage('Invalid verification code.')
      return
    }
    setStep(3)
    setMessage('Code verified. Set a new password.')
  }

  const handleReset = e => {
    e.preventDefault()
    resetPassword(email, newPassword)
    setMessage('Password updated successfully. Please log in with your new password.')
    setStep(4)
  }

  return (
    <section className="view-section active">
      <div className="auth-card glass-panel" style={{ maxWidth: '520px', margin: '2rem auto' }}>
        <h2>Forgot password</h2>
        <p>Reset your password using your registered email address.</p>

        {step === 1 && (
          <form className="auth-form" onSubmit={handleSend}>
            <div className="form-group">
              <label>Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <button className="btn btn-primary w-100" type="submit">Send verification code</button>
          </form>
        )}

        {step === 2 && (
          <form className="auth-form" onSubmit={handleVerify}>
            <div className="form-group">
              <label>Verification code</label>
              <input value={code} onChange={e => setCode(e.target.value)} required />
            </div>
            <button className="btn btn-primary w-100" type="submit">Verify code</button>
          </form>
        )}

        {step === 3 && (
          <form className="auth-form" onSubmit={handleReset}>
            <div className="form-group">
              <label>New password</label>
              <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
            </div>
            <button className="btn btn-primary w-100" type="submit">Reset password</button>
          </form>
        )}

        {step === 4 && (
          <div className="auth-footer-prompt">
            <p>Password reset complete. Go to the login page to sign in.</p>
          </div>
        )}

        {message && <p className="bid-error">{message}</p>}
      </div>
    </section>
  )
}
