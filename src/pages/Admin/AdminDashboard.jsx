import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import ListingModal from '../../components/ListingModal'

export default function AdminDashboard() {
  const { users, auctions, addAuction, approveAuction, removeAuction, logout, toggleDarkMode, darkMode, user } = useAuth()
  const [showListingModal, setShowListingModal] = useState(false)

  const pendingListings = auctions.filter(item => item.pendingApproval)
  const activeListings = auctions.filter(item => !item.pendingApproval)
  const sellerUsers = users.filter(user => user.role === 'seller')
  const buyerUsers = users.filter(user => user.role === 'buyer')

  return (
    <section className="view-section active">
      <div className="view-header">
        <div>
          <h2 className="view-title">Admin Dashboard</h2>
          <p className="view-subtitle">Review listings, manage users, and monitor platform activity.</p>
        </div>
        <div className="filter-controls">
          <button className="btn btn-secondary-outline" onClick={toggleDarkMode}>{darkMode ? 'Light Mode' : 'Dark Mode'}</button>
          <button className="btn btn-primary" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="dashboard-layout">
        <div className="user-profile-card glass-panel">
          <div className="user-avatar-circle">A</div>
          <h3 className="user-name">PrimeBid Admin</h3>
          <p className="user-role font-cyan">Administrator</p>
          <span className="wallet-lbl">Platform controls</span>
          <div className="wallet-amount">{auctions.length} auctions</div>
          <div className="card-divider" />
          <div>
            <p className="wallet-lbl">Users</p>
            <p>{buyerUsers.length} buyers</p>
            <p>{sellerUsers.length} sellers</p>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <button className="btn btn-primary w-100" onClick={() => setShowListingModal(true)}>List new item</button>
          </div>
        </div>

        <div className="dashboard-main glass-panel">
          <h3 className="dashboard-title">Approval queue</h3>
          <div className="dash-bid-list">
            {pendingListings.length ? pendingListings.map(item => (
              <div key={item.id} className="dash-bid-item">
                <div className="dash-bid-info">
                  <h4>{item.title}</h4>
                  <p>{item.category}</p>
                  <p className="dash-bid-meta">Submitted by seller #{item.sellerId}</p>
                </div>
                <div className="dash-item-actions">
                  <button className="btn btn-primary" onClick={() => approveAuction(item.id)}>Approve</button>
                  <button className="btn btn-danger" onClick={() => removeAuction(item.id)}>Decline</button>
                </div>
              </div>
            )) : <p className="empty-state">No pending auctions in the approval queue.</p>}
          </div>

          <div className="dashboard-section">
            <h4>Active auctions</h4>
            {activeListings.length ? activeListings.slice(0, 4).map(item => (
              <div key={item.id} className="dash-bid-item">
                <div className="dash-bid-info">
                  <h4>{item.title}</h4>
                  <p>{item.category}</p>
                </div>
                <span className="tag-label tag-success">Live</span>
              </div>
            )) : <p className="empty-state">No live auctions available yet.</p>}
          </div>

          <div className="dashboard-section">
            <h4>Seller overview</h4>
            {sellerUsers.length ? sellerUsers.map(seller => (
              <div key={seller.id} className="dash-bid-item">
                <div className="dash-bid-info">
                  <h4>{seller.sellerName || seller.name}</h4>
                  <p>{seller.auctionsCreated?.length || 0} listings</p>
                </div>
                <span className="tag-label tag-primary">Seller</span>
              </div>
            )) : <p className="empty-state">No seller accounts yet.</p>}
          </div>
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
