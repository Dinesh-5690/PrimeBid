import React, { useState } from 'react'

export default function MyBidsView({ wallet, setWallet, userBids, wonItems, listedItems }) {
  const [activeTab, setActiveTab] = useState('active')

  const tabs = [
    { id: 'active', label: 'Active Bids' },
    { id: 'won', label: 'Won Auctions' },
    { id: 'listed', label: 'Your Listed Items' },
  ]

  const handleAddFunds = () => {
    setWallet(w => w + 5000)
  }

  const renderContent = () => {
    if (activeTab === 'active') {
      if (!userBids.length) return (
        <div className="empty-state">
          <p>You haven't placed any bids yet. <br />Head to Live Auctions to start bidding!</p>
        </div>
      )
      return userBids.map((bid, i) => (
        <div key={i} className="dash-bid-item">
          <div className={`dash-bid-img mock-bg-${bid.category}`} />
          <div className="dash-bid-info">
            <h4>{bid.title}</h4>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{bid.category}</p>
          </div>
          <div className="dash-bid-meta">
            <span className="dash-bid-amount font-cyan">${bid.yourBid.toLocaleString()}</span>
            <span className="dash-bid-status status-active">Active</span>
          </div>
        </div>
      ))
    }
    if (activeTab === 'won') {
      if (!wonItems.length) return (
        <div className="empty-state"><p>No won auctions yet.</p></div>
      )
      return wonItems.map((item, i) => (
        <div key={i} className="dash-bid-item">
          <div className={`dash-bid-img mock-bg-${item.category}`} />
          <div className="dash-bid-info">
            <h4>{item.title}</h4>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item.category}</p>
          </div>
          <div className="dash-bid-meta">
            <span className="dash-bid-amount font-cyan">${item.winAmount.toLocaleString()}</span>
            <span className="dash-bid-status status-won">Won</span>
          </div>
        </div>
      ))
    }
    if (activeTab === 'listed') {
      if (!listedItems.length) return (
        <div className="empty-state"><p>You haven't listed any items yet.</p></div>
      )
      return listedItems.map((item, i) => (
        <div key={i} className="dash-bid-item">
          <div className={`dash-bid-img mock-bg-${item.category}`} />
          <div className="dash-bid-info">
            <h4>{item.title}</h4>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item.category}</p>
          </div>
          <div className="dash-bid-meta">
            <span className="dash-bid-amount font-cyan">${item.startBid.toLocaleString()}</span>
            <span className="dash-bid-status status-active">Live</span>
          </div>
        </div>
      ))
    }
  }

  return (
    <section className="view-section active">
      <div className="dashboard-layout">
        <div className="dashboard-sidebar">
          <div className="user-profile-card glass-panel">
            <div className="user-avatar-circle">U</div>
            <h3 className="user-name">User Account</h3>
            <p className="user-role font-cyan">Premium Bidder</p>
            <div className="user-stat-row">
              <div className="user-stat">
                <span className="stat-num">{userBids.length}</span>
                <span className="stat-label">Active Bids</span>
              </div>
              <div className="user-stat">
                <span className="stat-num">{wonItems.length}</span>
                <span className="stat-label">Wins</span>
              </div>
            </div>
            <hr className="card-divider" />
            <div className="wallet-card-block">
              <span className="wallet-lbl">Available Balance</span>
              <h2 className="wallet-amount">
                ${wallet.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </h2>
              <button className="btn btn-primary btn-sm w-100" onClick={handleAddFunds}>
                + Add Demo Funds
              </button>
            </div>
          </div>
        </div>

        <div className="dashboard-main glass-panel">
          <h2 className="dashboard-title">Your Bidding Activity</h2>
          <div className="tab-selectors">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`dash-tab${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="dash-content-list">
            {renderContent()}
          </div>
        </div>
      </div>
    </section>
  )
}
