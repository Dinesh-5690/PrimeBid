import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import ListingModal from '../../components/ListingModal'

export default function SellerDashboard() {
  const { user, auctions, addAuction, updateAuction, removeAuction, logout, toggleDarkMode, darkMode } = useAuth()
  const [selectedAuction, setSelectedAuction] = useState(null)
  const [showListingModal, setShowListingModal] = useState(false)

  if (!user || user.role !== 'seller') {
    return (
      <section className="view-section active">
        <div className="view-header">
          <h2 className="view-title">Seller Panel</h2>
          <p className="view-subtitle" style={{ color: 'red' }}>Access denied: Only sellers can list new items. Please log in as a seller.</p>
        </div>
      </section>
    )
  }

  const myListings = auctions.filter(item => item.sellerId === user?.id)
  const pendingApproval = myListings.filter(item => item.pendingApproval)
  const activeListings = myListings.filter(item => !item.pendingApproval)

  return (
    <section className="view-section active">
      <div className="view-header">
        <div>
          <h2 className="view-title">Seller Panel</h2>
          <p className="view-subtitle">Manage your listings, monitor sales, and handle orders from your dashboard.</p>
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
          <p className="user-role font-cyan">Seller Account</p>
          <span className="wallet-lbl">Balance</span>
          <div className="wallet-amount">${user?.wallet.toLocaleString()}</div>
          <p className="seller-meta">Seller name: {user?.sellerName}</p>
          <div className="card-divider" />
          <div>
            <p className="wallet-lbl">New listing ready?</p>
            <button className="btn btn-primary w-100" onClick={() => setShowListingModal(true)}>List New Item</button>
          </div>
        </div>

        <div className="dashboard-main glass-panel">
          <h3 className="dashboard-title">My listings</h3>

          <div className="dash-bid-list">
            {activeListings.length ? activeListings.map(item => (
              <div key={item.id} className="dash-bid-item">
                <div className="dash-bid-info">
                  <h4>{item.title}</h4>
                  <p>{item.category}</p>
                  <p className="dash-bid-meta">Current bid ${item.currentBid.toLocaleString()}</p>
                </div>
                <div className="dash-item-actions">
                  <button className="btn btn-secondary-outline" onClick={() => setSelectedAuction(item)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => removeAuction(item.id)}>Remove</button>
                </div>
              </div>
            )) : <p className="empty-state">You have no active listings yet.</p>}
          </div>

          <div className="dashboard-section">
            <h4>Pending approvals</h4>
            {pendingApproval.length ? pendingApproval.map(item => (
              <div key={item.id} className="dash-bid-item">
                <div className="dash-bid-info">
                  <h4>{item.title}</h4>
                  <p>{item.category}</p>
                </div>
                <span className="tag-label tag-warning">Pending approval</span>
              </div>
            )) : <p className="empty-state">No pending approvals at the moment.</p>}
          </div>

          <div className="dashboard-section">
            <h4>Seller orders</h4>
            <p className="empty-state">Orders will appear here after an auction closes and a buyer pays.</p>
          </div>

          {selectedAuction && (
            <div className="dash-action-panel glass-panel">
              <h4>Edit listing</h4>
              <div className="form-group">
                <label>Title</label>
                <input value={selectedAuction.title} onChange={e => setSelectedAuction(prev => ({ ...prev, title: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Current bid</label>
                <input type="number" value={selectedAuction.currentBid} onChange={e => setSelectedAuction(prev => ({ ...prev, currentBid: Number(e.target.value) }))} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={selectedAuction.description} onChange={e => setSelectedAuction(prev => ({ ...prev, description: e.target.value }))} />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-primary" onClick={() => { updateAuction(selectedAuction.id, selectedAuction); setSelectedAuction(null) }}>Save changes</button>
                <button className="btn btn-secondary-outline" onClick={() => setSelectedAuction(null)}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      </div>
      {showListingModal && (
        <ListingModal
          onClose={() => setShowListingModal(false)}
          onSubmit={addAuction}
          user={user}
        />
      )}
    </section>
  )
}
