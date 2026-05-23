import React, { useState, useEffect } from 'react'
import porscheImage from '../assents/Porsche 911 Turbo S – 2022.jpeg'
import paintingImage from '../assents/Abstract Expressionist – “Celestial Drift”.jpeg'
import sonyImage from '../assents/Sony Bravia XR 85” OLED – Limited Edition.jpeg'
import rolexImage from '../assents/Vintage Rolex Submariner – 1968.jpeg'
import ferrariImage from '../assents/Ferrari Roma Spider – 2024.jpeg'
import banksyImage from '../assents/Banksy Print – “Rage, Flower Thrower” Signed.jpeg'
import macProImage from '../assents/Apple Mac Pro M3 Ultra + Pro Display XDR Bundle.jpeg'
import lvImage from '../assents/Louis Vuitton Keepall 55 – Monogram Canvas 1980s.jpeg'

function CardTimer({ initialSeconds }) {
  const [s, setS] = useState(initialSeconds)
  useEffect(() => {
    const t = setInterval(() => setS(p => Math.max(0, p - 1)), 1000)
    return () => clearInterval(t)
  }, [])
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  const isUrgent = s < 3600
  return (
    <div className={`timer-countdown${isUrgent ? ' urgent' : ''}`}>
      {`${h}h : ${m}m : ${sec}s`}
    </div>
  )
}

export default function AuctionCard({ auction, onBid }) {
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
  const imageSrc = auctionImages[auction.image] || porscheImage

  return (
    <div className="auction-card glass-panel">
      <div className="auction-card-img">
        <img src={imageSrc} alt={auction.title} className="auction-card-image" />
        <div className="card-category-badge">{auction.category}</div>
        <div className="card-live-dot">
          <span className="pulse-dot" />LIVE
        </div>
      </div>
      <div className="auction-card-body">
        <h3 className="auction-card-title">{auction.title}</h3>
        <p className="auction-card-desc">{auction.description}</p>
        <div className="auction-card-stats">
          <div className="card-stat">
            <span className="card-stat-label">Current Bid</span>
            <span className="card-stat-value font-cyan">
              ${auction.currentBid.toLocaleString()}
            </span>
          </div>
          <div className="card-stat">
            <span className="card-stat-label">Total Bids</span>
            <span className="card-stat-value">{auction.totalBids}</span>
          </div>
        </div>
        <div className="auction-card-footer">
          <CardTimer initialSeconds={auction.timeLeft} />
          <button className="btn btn-primary btn-sm" onClick={() => onBid(auction)}>
            Place Bid
          </button>
        </div>
      </div>
    </div>
  )
}
