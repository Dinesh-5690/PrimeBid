import React, { useState, useEffect } from 'react'
import porscheImage from '../assents/Porsche 911 Turbo S – 2022.jpeg'
import paintingImage from '../assents/Abstract Expressionist – “Celestial Drift”.jpeg'
import sonyImage from '../assents/Sony Bravia XR 85” OLED – Limited Edition.jpeg'
import rolexImage from '../assents/Vintage Rolex Submariner – 1968.jpeg'
import ferrariImage from '../assents/Ferrari Roma Spider – 2024.jpeg'
import banksyImage from '../assents/Banksy Print – “Rage, Flower Thrower” Signed.jpeg'
import macProImage from '../assents/Apple Mac Pro M3 Ultra + Pro Display XDR Bundle.jpeg'
import lvImage from '../assents/Louis Vuitton Keepall 55 – Monogram Canvas 1980s.jpeg'

function ModalTimer({ initialSeconds }) {
  const [s, setS] = useState(initialSeconds)
  useEffect(() => {
    const t = setInterval(() => setS(p => Math.max(0, p - 1)), 1000)
    return () => clearInterval(t)
  }, [])
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return <>{`${h}h : ${m}m : ${sec}s`}</>
}

export default function BidModal({ auction, wallet, onClose, onPlaceBid }) {
  const [bidAmount, setBidAmount] = useState('')
  const [autoBid, setAutoBid] = useState(false)
  const [autoBidLimit, setAutoBidLimit] = useState('')
  const [error, setError] = useState('')
  const [localAuction, setLocalAuction] = useState(auction)
  const auctionImages = {
    porsche_911: porscheImage,
    celestial_drift: paintingImage,
    sony_bravia: sonyImage,
    rolex_submariner: rolexImage,
    ferrari_roma: ferrariImage,
    banksy_rage: banksyImage,
    apple_mac_pro: macProImage,
    lv_keepall: lvImage,
  }
  const imageSrc = auctionImages[localAuction.image] || porscheImage

  const minBid = localAuction.currentBid + localAuction.increment

  const handleSubmit = () => {
    const amount = parseFloat(bidAmount)
    if (!amount || amount < minBid) {
      setError(`Minimum bid is $${minBid.toLocaleString()}`)
      return
    }
    if (amount > wallet) {
      setError('Insufficient wallet balance.')
      return
    }
    setError('')
    const newBid = {
      user: 'You',
      amount,
      time: 'just now'
    }
    setLocalAuction(prev => ({
      ...prev,
      currentBid: amount,
      totalBids: prev.totalBids + 1,
      bids: [newBid, ...prev.bids]
    }))
    onPlaceBid(localAuction.id, amount)
    setBidAmount('')
  }

  if (!auction) return null

  return (
    <div className="modal-overlay active" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card glass-panel bid-modal-card animate-fade-in">
        <button className="modal-close-btn" onClick={onClose}>&times;</button>
        <div className="bid-modal-grid">
          {/* Left */}
          <div className="bid-modal-visual">
            <div className="bid-modal-img-container">
              <img src={imageSrc} alt={localAuction.title} className="bid-modal-image" />
            </div>
            <div className="bid-modal-item-meta">
              <span className="live-indicator-pill"><span className="pulse-dot" />Active Auction</span>
              <h2>{localAuction.title}</h2>
              <p className="modal-desc">{localAuction.description}</p>
            </div>
          </div>

          {/* Right */}
          <div className="bid-modal-controls">
            <div className="bid-modal-timer-block">
              <span className="time-lbl">Time Remaining</span>
              <div className="timer-countdown">
                <ModalTimer initialSeconds={localAuction.timeLeft} />
              </div>
            </div>

            <div className="bid-modal-stats">
              <div className="modal-stat">
                <span className="stat-lbl">Current Bid</span>
                <h3 className="font-cyan">${localAuction.currentBid.toLocaleString()}</h3>
              </div>
              <div className="modal-stat">
                <span className="stat-lbl">Total Bids</span>
                <h3>{localAuction.totalBids}</h3>
              </div>
            </div>

            <div className="bid-action-box">
              <label className="bid-input-label">Your Bid Amount</label>
              <div className="bid-input-wrapper">
                <span className="currency-symbol">$</span>
                <input
                  type="number"
                  className="bid-input"
                  min={minBid}
                  step={localAuction.increment}
                  value={bidAmount}
                  onChange={e => { setBidAmount(e.target.value); setError('') }}
                  placeholder={minBid.toLocaleString()}
                />
              </div>
              <span className="min-bid-hint">
                Minimum Bid Required: ${minBid.toLocaleString()}
              </span>
              {error && <span className="bid-error">{error}</span>}

              <div className="bid-options-container">
                <label className="checkbox-container text-sm">
                  <input
                    type="checkbox"
                    checked={autoBid}
                    onChange={e => setAutoBid(e.target.checked)}
                  />
                  <span className="checkmark" />
                  Enable Proxy / Auto-Bidding (Auto-bid up to limit)
                </label>
                {autoBid && (
                  <div className="auto-bid-limit-group">
                    <label className="text-xs">Max Bid Limit ($)</label>
                    <input
                      type="number"
                      className="small-input"
                      placeholder="e.g. 50000"
                      value={autoBidLimit}
                      onChange={e => setAutoBidLimit(e.target.value)}
                    />
                  </div>
                )}
              </div>

              <button className="btn btn-primary w-100 btn-lg" onClick={handleSubmit}>
                Place Bid
              </button>
            </div>

            <div className="bids-history-section">
              <h4>Live Activity Feed</h4>
              <div className="bids-history-list">
                {localAuction.bids.map((bid, i) => (
                  <div key={i} className="bid-history-item">
                    <span className="bid-user">{bid.user}</span>
                    <span className="bid-amt font-cyan">${bid.amount.toLocaleString()}</span>
                    <span className="bid-time">{bid.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
