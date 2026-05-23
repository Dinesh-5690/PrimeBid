import React, { useState } from 'react'
import AuctionCard from './AuctionCard'

const FILTERS = ['all', 'cars', 'paintings', 'electronics', 'vintage']

export default function AuctionsView({ auctions, onBid, searchQuery }) {
  const [filter, setFilter] = useState('all')

  const filtered = auctions.filter(a => {
    const matchesFilter = filter === 'all' || a.category === filter
    const matchesSearch = !searchQuery || 
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <section className="view-section active">
      <div className="view-header">
        <div>
          <h2 className="view-title">Live Active Auctions</h2>
          <p className="view-subtitle">Bid live on active, authenticated listings from across our catalog.</p>
        </div>
        <div className="filter-controls">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-btn${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No auctions match your search.</p>
        </div>
      ) : (
        <div className="auctions-grid">
          {filtered.map(auction => (
            <AuctionCard key={auction.id} auction={auction} onBid={onBid} />
          ))}
        </div>
      )}
    </section>
  )
}
