import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const loginRoles = [
  {
    key: 'admin',
    label: 'Admin',
    title: 'Admin Login',
    subtitle: 'Sign in with administrator credentials to manage auctions, users, and reports.',
    placeholder: 'admin@primebid.com',
    demoAmount: '$0 (admin)',
  },
  {
    key: 'buyer',
    label: 'User',
    title: 'User Login',
    subtitle: 'Sign in as a bidder to join auctions, track bids, and manage your wallet.',
    placeholder: 'buyer@primebid.com',
    demoAmount: '$12,500',
  },
  {
    key: 'seller',
    label: 'Seller Panel',
    title: 'Seller Panel Login',
    subtitle: 'Access your seller dashboard to manage listings, view sales, and update inventory.',
    placeholder: 'seller@primebid.com',
    demoAmount: '$8,200',
  },
]

export default function RoleLoginPage() {
  const { login, authMessage } = useAuth()
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState('buyer')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const currentRole = loginRoles.find(role => role.key === selectedRole)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = login({ email: email || currentRole.placeholder, password })
    if (!result.success) {
      setError(authMessage || 'Login failed. Please verify your credentials.')
      return
    }
    if (result.user.role !== selectedRole) {
      setError(`Please log in using a ${currentRole.label.toLowerCase()} account.`)
      return
    }
    const redirect = result.user.role === 'seller' ? '/seller' : result.user.role === 'admin' ? '/admin' : '/buyer'
    navigate(redirect)
  }

  // Autofill and copy credentials to clipboard
  const handleAutofill = () => {
    let creds = { email: '', password: '' }
    if (selectedRole === 'admin') {
      creds = { email: 'admin@primebid.com', password: 'admin123' }
    } else if (selectedRole === 'buyer') {
      creds = { email: 'buyer@primebid.com', password: 'buyer123' }
    } else if (selectedRole === 'seller') {
      creds = { email: 'seller@primebid.com', password: 'seller123' }
    }
    setEmail(creds.email)
    setPassword(creds.password)
    if (navigator && navigator.clipboard) {
      navigator.clipboard.writeText(`${creds.email}\n${creds.password}`)
    }
    setError('Credentials copied to clipboard!')
  }

  return (
    <section className="role-login-page view-section">
      <div className="login-page-card glass-panel">

        <div className="auth-header">
          <div className="logo">
            <div className="logo-icon mini">
              <svg viewBox="0 0 100 100" className="gradient-circle">
                <defs>
                  <linearGradient id="loginGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#0D4B91" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="40" fill="url(#loginGrad)" />
                <path d="M35,55 L45,65 L65,35" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="logo-text">Prime<span>Bid</span></span>
          </div>

          <h3>{currentRole.title}</h3>
          <p>{currentRole.subtitle}</p>
          <div style={{ marginTop: '0.5rem', fontWeight: 500, color: '#0D4B91', fontSize: '1rem' }}>
            Demo Wallet: <span style={{ color: '#00BFAE' }}>{currentRole.demoAmount}</span>
          </div>
        </div>

        <div className="role-tabs">
          {loginRoles.map(role => (
            <button
              key={role.key}
              type="button"
              className={`role-tab${selectedRole === role.key ? ' active' : ''}`}
              onClick={() => {
                setSelectedRole(role.key)
                setError('')
              }}
            >
              {role.label}
            </button>
          ))}
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              placeholder={currentRole.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-options" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <label className="checkbox-container">
              <input type="checkbox" defaultChecked />
              <span className="checkmark" />
              Remember me
            </label>
            <button type="button" className="forgot-pass-link" onClick={() => navigate('/forgot-password')}>
              Forgot password?
            </button>
            <button type="button" className="btn btn-secondary-outline" style={{ marginLeft: 'auto' }} onClick={handleAutofill}>
              Autofill & Copy Demo
            </button>
          </div>

          {error && <p className="bid-error">{error}</p>}

          <button type="submit" className="btn btn-primary w-100">
            Continue as {currentRole.label}
          </button>
        </form>

        <div className="role-summary">
          {selectedRole === 'admin' && (
            <p>Admin credentials will allow you to review auction activity, approve listings, and manage users.</p>
          )}
          {selectedRole === 'buyer' && (
            <p>Buyer login gives access to bidding, saved items, and your personal purchase history.</p>
          )}
          {selectedRole === 'seller' && (
            <p>Seller panel access allows listing management, sales tracking, and inventory control.</p>
          )}
        </div>

        <div className="auth-footer-prompt">
          New to PrimeBid?{' '}
          <button type="button" className="switch-auth-btn" onClick={() => navigate('/register')}>
            Create an account
          </button>
        </div>

        <div className="auth-footer-prompt" style={{ marginTop: '0.75rem' }}>
          <button type="button" className="btn btn-secondary-outline w-100" onClick={() => navigate('/') }>
            Back to marketplace
          </button>
        </div>
      </div>
    </section>
  )
}
