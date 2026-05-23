import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const { login, authMessage } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = e => {
    e.preventDefault()
    const result = login({ email, password })
    if (!result.success) {
      setMessage(authMessage || 'Login failed.')
      return
    }
    const redirect = result.user.role === 'seller' ? '/seller' : result.user.role === 'admin' ? '/admin' : '/buyer'
    navigate(redirect)
  }

  return (
    <section className="view-section active">
      <div className="auth-card glass-panel" style={{ maxWidth: '520px', margin: '2rem auto' }}>
        <h2>Login</h2>
        <p>Sign in to your buyer, seller or admin account to access your dashboard.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          {message && <p className="bid-error">{message}</p>}
          <button className="btn btn-primary w-100" type="submit">Login</button>
        </form>

        <div className="auth-divider"><span>Or access with</span></div>
        <div className="auth-footer-prompt">
          Demo accounts:
          <button type="button" className="switch-auth-btn" onClick={() => { setEmail('buyer@primebid.com'); setPassword('buyer123') }}>Buyer</button>
          <button type="button" className="switch-auth-btn" onClick={() => { setEmail('seller@primebid.com'); setPassword('seller123') }}>Seller</button>
          <button type="button" className="switch-auth-btn" onClick={() => { setEmail('admin@primebid.com'); setPassword('admin123') }}>Admin</button>
        </div>

        <div className="auth-footer-prompt">
          Don&apos;t have an account? <Link to="/register">Register now</Link>
        </div>
        <div className="auth-footer-prompt">
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
      </div>
    </section>
  )
}
