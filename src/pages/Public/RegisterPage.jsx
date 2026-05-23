import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('buyer')
  const [sellerName, setSellerName] = useState('')
  const [message, setMessage] = useState('')
  const { register, authMessage } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = e => {
    e.preventDefault()
    const result = register({ name, email, password, role, sellerName })
    if (!result.success) {
      setMessage(authMessage || 'Registration failed.')
      return
    }
    const redirect = role === 'seller' ? '/seller' : role === 'admin' ? '/admin' : '/buyer'
    navigate(redirect)
  }

  return (
    <section className="view-section active">
      <div className="auth-card glass-panel" style={{ maxWidth: '520px', margin: '2rem auto' }}>
        <h2>Create an account</h2>
        <p>Register as a buyer or seller and start bidding or selling instantly.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Email address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Account type</label>
            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
          </div>
          {role === 'seller' && (
            <div className="form-group">
              <label>Seller / Store Name</label>
              <input value={sellerName} onChange={e => setSellerName(e.target.value)} placeholder="Prime Seller Co." required />
            </div>
          )}
          {message && <p className="bid-error">{message}</p>}
          <button className="btn btn-primary w-100" type="submit">Create account</button>
        </form>

        <div className="auth-divider"><span>Already registered?</span></div>
        <div className="auth-footer-prompt">
          <Link to="/login">Login instead</Link>
        </div>
      </div>
    </section>
  )
}
