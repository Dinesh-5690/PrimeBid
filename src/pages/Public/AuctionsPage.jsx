import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuctionsView from '../../components/AuctionsView'
import BidModal from '../../components/BidModal'
import { useAuth } from '../../context/AuthContext'

export default function AuctionsPage() {
  const { auctions, user, placeBid } = useAuth()
  const [selectedAuction, setSelectedAuction] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleBid = auction => {
    if (!user) {
      return navigate('/login')
    }
    setSelectedAuction(auction)
  }

  const handlePlaceBid = (auctionId, amount) => {
    placeBid(auctionId, amount)
    setSelectedAuction(null)
  }

  return (
    <section className="view-section active">
      <div className="view-header">
        <div>
          <h2 className="view-title">Live Auctions</h2>
          <p className="view-subtitle">Browse live auctions, filter by category, and place bids in real time.</p>
        </div>
        <div className="filter-controls">
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="small-input"
          />
        </div>
      </div>

      <AuctionsView
        auctions={auctions}
        onBid={handleBid}
        searchQuery={searchQuery}
      />

      {selectedAuction && (
        <BidModal
          auction={selectedAuction}
          wallet={user?.wallet || 0}
          onClose={() => setSelectedAuction(null)}
          onPlaceBid={handlePlaceBid}
        />
      )}
    </section>
  )
}
