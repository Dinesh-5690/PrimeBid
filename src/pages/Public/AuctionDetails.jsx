import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import BidModal from '../../components/BidModal'
import { useAuth } from '../../context/AuthContext'

export default function AuctionDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { auctions, user, placeBid } = useAuth()
  const auction = auctions.find(item => String(item.id) === id)
  const [showBid, setShowBid] = useState(false)

  if (!auction) {
    return (
      <section className="view-section active">
        <h2>Auction not found</h2>
        <p>The auction you are looking for does not exist.</p>
      </section>
    )
  }

  const handleBid = () => {
    if (!user) {
      return navigate('/login')
    }
    setShowBid(true)
  }

  return (
    <section className="view-section active">
      <div className="view-header">
        <div>
          <h2 className="view-title">{auction.title}</h2>
          <p className="view-subtitle">{auction.description}</p>
        </div>
      </div>

      <div className="featured-banner-card" style={{ padding: '1.5rem' }}>
        <div className="featured-banner-img" style={{ minHeight: '280px' }}>
          <img src={auction.image ? `/src/assents/${auction.image}.png` : ''} alt={auction.title} className="featured-banner-image" />
        </div>
        <div className="featured-banner-info">
          <div className="featured-header-row">
            <span className="live-indicator-pill"><span className="pulse-dot" />Live Bidding</span>
            <span className="tag-label">{auction.category}</span>
          </div>
          <h2>{auction.title}</h2>
          <div className="featured-bidding-block">
            <div>
              <div className="price-label">Current Bid</div>
              <div className="price-value font-gradient">${auction.currentBid.toLocaleString()}</div>
            </div>
            <div>
              <div className="price-label">Ends In</div>
              <div className="timer-countdown">{Math.floor(auction.timeLeft / 3600)}h {(Math.floor(auction.timeLeft / 60) % 60)}m</div>
            </div>
          </div>
          <button className="btn btn-primary btn-lg" onClick={handleBid}>Place Bid</button>
        </div>
      </div>

      {showBid && (
        <BidModal
          auction={auction}
          wallet={user?.wallet || 0}
          onClose={() => setShowBid(false)}
          onPlaceBid={(auctionId, amount) => { placeBid(auctionId, amount); setShowBid(false) }}
        />
      )}
    </section>
  )
}
