import React from 'react'

export default function Header({ user, activeView, setActiveView, wallet, onLogin, onLogout, onRegister, onDashboard, darkMode, toggleDarkMode }) {
  return (
    <header className="main-header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo" onClick={() => setActiveView('home')}>
          <div className="logo-icon">
            <svg viewBox="0 0 100 100" className="gradient-circle">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00E5FF" />
                  <stop offset="100%" stopColor="#0D4B91" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="40" fill="url(#logoGrad)" />
              <path d="M35,55 L45,65 L65,35" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="logo-text">Prime<span>Bid</span></span>
        </div>

        {/* Nav */}
        <nav className="nav-links">
          {[
            { id: 'home', label: 'Home' },
            { id: 'auctions', label: 'Live Auctions' },
            { id: 'mybids', label: 'My Bids' },
            { id: 'upcoming', label: 'Upcoming Auctions' },
          ].map(item => (
            <button
              key={item.id}
              className={`nav-btn${activeView === item.id ? ' active' : ''}`}
              onClick={() => setActiveView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="header-actions">
          <div className="wallet-display" title="Available balance">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
              <line x1="12" y1="4" x2="12" y2="20" /><line x1="2" y1="12" x2="22" y2="12" />
            </svg>
            <span>${wallet.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="auth-buttons">
            {user ? (
              <>
                <button className="btn btn-secondary-outline" onClick={onDashboard}>Dashboard</button>
                <button className="btn btn-primary" onClick={onLogout}>Logout</button>
              </>
            ) : (
              <>
                <button className="btn btn-secondary-outline" onClick={onLogin}>Login</button>
                <button className="btn btn-primary" onClick={onRegister}>Register</button>
              </>
            )}
          </div>

          <button
            className="theme-toggle"
            onClick={toggleDarkMode}
            title="Toggle Theme"
          >
            {darkMode ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
