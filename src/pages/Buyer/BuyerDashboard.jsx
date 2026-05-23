import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'

export default function BuyerDashboard() {
  const { user, auctions, updateProfile, logout, toggleDarkMode, darkMode } = useAuth()
  const [editMode, setEditMode] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')

  const watchlistItems = auctions.filter(a => user?.watchlist?.includes(a.id))
  const wonItems = user?.wonItems || []
  const bidHistory = user?.bidHistory || []

  const handleSave = () => {
    updateProfile({ name, email })
    setEditMode(false)
  }

  return (
    <section className="view-section active">
      <div className="view-header">
        <div>
          <h2 className="view-title">Buyer Dashboard</h2>
          <p className="view-subtitle">Manage your profile, wallet, bids, won auctions, and favorites in one place.</p>
        </div>
        <div className="filter-controls">
          <button className="btn btn-secondary-outline" onClick={toggleDarkMode}>{darkMode ? 'Light Mode' : 'Dark Mode'}</button>
          <button className="btn btn-primary" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="dashboard-layout">
        <div className="user-profile-card glass-panel">
          <div className="user-avatar-circle">{user?.name?.charAt(0)}</div>
          <h3 className="user-name">{user?.name}</h3>
          <p className="user-role font-cyan">Buyer Account</p>
          <span className="wallet-lbl">Available balance</span>
          <div className="wallet-amount">${user?.wallet.toLocaleString()}</div>
          <button className="btn btn-secondary-outline" onClick={() => setEditMode(true)}>Edit Profile</button>
          <div className="card-divider" />
          <div className="wallet-card-block">
            <span className="wallet-lbl">Notifications</span>
            {user?.notifications?.slice(0, 3).map(note => (
              <p key={note.id} style={{ fontSize: '0.85rem', color: '#7A9AB5' }}>{note.message}</p>
            ))}
          </div>
        </div>

        <div className="dashboard-main glass-panel">
          <h3 className="dashboard-title">Quick actions</h3>
          <div className="tab-selectors">
            <button className="dash-tab active">Profile</button>
            <button className="dash-tab">My Bids</button>
            <button className="dash-tab">Watchlist</button>
            <button className="dash-tab">Won Auctions</button>
          </div>

          <div className="dash-content-list">
            <div className="bid-action-box">
              <h4>Profile</h4>
              {editMode ? (
                <div className="form-group">
                  <label>Name</label>
                  <input value={name} onChange={e => setName(e.target.value)} />
                  <label>Email</label>
                  <input value={email} onChange={e => setEmail(e.target.value)} />
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                    <button className="btn btn-primary" onClick={handleSave}>Save</button>
                    <button className="btn btn-secondary-outline" onClick={() => setEditMode(false)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div>
                  <p><strong>Name:</strong> {user?.name}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Verified:</strong> {user?.verified ? 'Yes' : 'No'}</p>
                </div>
              )}
            </div>

            <div className="bid-action-box">
              <h4>Recent bids</h4>
              {bidHistory.length ? bidHistory.map((bid, index) => {
                const auction = auctions.find(item => item.id === bid.auctionId)
                return (
                  <div key={index} className="dash-bid-item">
                    <div className="dash-bid-info">
                      <h4>{auction?.title || 'Auction item'}</h4>
                      <p className="dash-bid-meta">{bid.time}</p>
                    </div>
                    <div className="dash-bid-meta">
                      <span className="dash-bid-amount">${bid.amount.toLocaleString()}</span>
                    </div>
                  </div>
                )
              }) : <p className="empty-state">No bid history yet.</p>}
            </div>

            <div className="bid-action-box">
              <h4>Watchlist / Favorites</h4>
              {watchlistItems.length ? watchlistItems.map(item => (
                <div key={item.id} className="dash-bid-item">
                  <div className="dash-bid-info">
                    <h4>{item.title}</h4>
                    <p>{item.category}</p>
                  </div>
                  <div className="dash-bid-meta">${item.currentBid.toLocaleString()}</div>
                </div>
              )) : <p className="empty-state">Add items to your watchlist to follow bids.</p>}
            </div>

            <div className="bid-action-box">
              <h4>Won auctions</h4>
              {wonItems.length ? wonItems.map(item => (
                <div key={item.id} className="dash-bid-item">
                  <div className="dash-bid-info">
                    <h4>{item.title}</h4>
                    <p>{item.category}</p>
                  </div>
                  <div className="dash-bid-meta">${item.amount.toLocaleString()}</div>
                </div>
              )) : <p className="empty-state">You have not won any auctions yet.</p>}
            </div>

            <div className="bid-action-box">
              <h4>Live countdowns</h4>
              <p>Real-time auction countdowns are visible in the auctions page.</p>
            </div>

            <div className="bid-action-box">
              <h4>Chat with Seller</h4>
              <p>You can contact sellers from the auction details page once bidding begins.</p>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <Link to="/auctions" className="btn btn-primary btn-lg">Browse auctions</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
