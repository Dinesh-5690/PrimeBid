import React, { useState } from 'react'

function formatTimeUntil(seconds) {
  const d = Math.floor(seconds / 86400)
  const h = Math.floor((seconds % 86400) / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (d > 0) return `${d}d ${h}h`
  if (h > 0) return `${h}h ${m}m`
  return `${m}m`
}

export default function UpcomingView({ items, onRemind }) {
  const [reminded, setReminded] = useState(new Set())

  const handleRemind = (id) => {
    setReminded(prev => new Set([...prev, id]))
    onRemind && onRemind()
  }

  return (
    <section className="view-section active">
      <div className="view-header">
        <div>
          <h2 className="view-title">Upcoming Auction Lots</h2>
          <p className="view-subtitle">Items going live soon. Set up reminders to get notified when bidding opens.</p>
        </div>
      </div>

      <div className="upcoming-grid">
        {items.map(item => (
          <div key={item.id} className="upcoming-card glass-panel">
            <div className={`upcoming-card-img mock-bg-${item.category}`}>
              <div className="upcoming-badge">
                Starts in {formatTimeUntil(item.startsIn)}
              </div>
            </div>
            <div className="upcoming-card-body">
              <span className="upcoming-cat-tag">{item.category}</span>
              <h3>{item.title}</h3>
              <p className="upcoming-desc">{item.description}</p>
              <div className="upcoming-footer">
                <div>
                  <span className="card-stat-label">Starting Bid</span>
                  <div className="font-cyan" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                    ${item.startingBid.toLocaleString()}
                  </div>
                </div>
                <button
                  className={`btn ${reminded.has(item.id) ? 'btn-secondary-outline' : 'btn-primary'} btn-sm`}
                  onClick={() => handleRemind(item.id)}
                >
                  {reminded.has(item.id) ? '✓ Reminded' : 'Set Reminder'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
