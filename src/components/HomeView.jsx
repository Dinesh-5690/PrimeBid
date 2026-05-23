import React, { useState, useEffect } from 'react'
import porscheImage from '../assents/porsche_911.png'
import paintingImage from '../assents/abstract_painting.png'
import kitchenImage from '../assents/smart_kitchen.png'
import vintageImage from '../assents/leica_m3.png'

const CATEGORIES = [
  { id: 'cars', label: 'Car Auctions', emoji: '🚗', image: porscheImage },
  { id: 'paintings', label: 'Painting Auctions', emoji: '🎨', image: paintingImage },
  { id: 'electronics', label: 'Electronic Auctions', emoji: '💻', image: kitchenImage },
  { id: 'vintage', label: 'Vintage Lifestyle', emoji: '⌚', image: vintageImage },
]

function HeroTimer() {
  const [s, setS] = useState(8085)
  useEffect(() => {
    const t = setInterval(() => setS(p => Math.max(0, p - 1)), 1000)
    return () => clearInterval(t)
  }, [])
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return `${h}h : ${m}m : ${sec}s`
}

function FeaturedTimer() {
  const [s, setS] = useState(24800)
  useEffect(() => {
    const t = setInterval(() => setS(p => Math.max(0, p - 1)), 1000)
    return () => clearInterval(t)
  }, [])
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return `${h}h : ${m}m : ${sec}s`
}

export default function HomeView({ onCheckAuctions, onListItem, onBidFeatured }) {
  const heroTime = HeroTimer()
  const featuredTime = FeaturedTimer()

  return (
    <section className="view-section active">
      {/* Hero */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Accelerate, Elevate, <br />and <span className="gradient-text">Innovate!</span></h1>
          <p className="hero-subtitle">
            Bid on Top-Brand Home Appliances, Stunning Artworks, Luxury Cars, and More—All in Our Exclusive Bidding Events!
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={onCheckAuctions}>Check Auctions</button>
            <button className="btn btn-secondary-outline btn-lg" onClick={onListItem}>List an Item</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="glass-gavel-card">
            <div className="card-pulse-dot" />
            <div className="gavel-icon-wrapper">
              <div className="mock-gavel-svg">
                <svg viewBox="0 0 120 120" width="90" height="90">
                  <defs>
                    <linearGradient id="gavelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00E5FF" />
                      <stop offset="100%" stopColor="#0D4B91" />
                    </linearGradient>
                  </defs>
                  <rect x="10" y="50" width="50" height="22" rx="6" fill="url(#gavelGrad)" transform="rotate(-45 35 61)" />
                  <rect x="60" y="80" width="12" height="38" rx="5" fill="#1565C0" transform="rotate(-45 66 99)" />
                  <circle cx="75" cy="45" r="16" fill="url(#gavelGrad)" opacity="0.3" />
                  <circle cx="75" cy="45" r="8" fill="url(#gavelGrad)" />
                </svg>
              </div>
            </div>
            <div className="glass-gavel-info">
              <div className="bid-pill">Live Active</div>
              <h3>Exclusive Art &amp; Collectibles</h3>
              <div className="timer-countdown mini-timer">{heroTime}</div>
            </div>
          </div>
          <div className="ambient-glow" />
        </div>
      </div>

      {/* Categories */}
      <div className="categories-section">
        <h2 className="section-title">Auction Categories</h2>
        <div className="categories-grid">
          {CATEGORIES.map(cat => (
            <div
              key={cat.id}
              className="category-card"
              onClick={onCheckAuctions}
            >
              <div className="category-img-container">
                <img src={cat.image} alt={cat.label} className="category-card-image" />
                <div className="category-overlay-color" />
              </div>
              <span className="category-title">{cat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured */}
      <div className="featured-section">
        <h2 className="section-title">Featured Auctions</h2>
        <div className="featured-banner-card">
          <div className="featured-banner-img">
            <img src={kitchenImage} alt="Featured auction" className="featured-banner-image" />
            <div className="featured-tag">FEATURED LOT</div>
          </div>
          <div className="featured-banner-info">
            <div className="featured-header-row">
              <span className="live-indicator-pill"><span className="pulse-dot" />Live Bidding</span>
              <span className="tag-label">Real-time Auction</span>
            </div>
            <h2>Smart Luxury Home Hub &amp; VR Package</h2>
            <div className="featured-highlights">
              <div className="highlight-item">
                <span className="highlight-bullet" />
                <div>
                  <strong>Home Design &amp; Integration:</strong>
                  <p>Vintage smart-controlled appliances, automated home environment controller.</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-bullet" />
                <div>
                  <strong>Original Art &amp; Value:</strong>
                  <p>Original high-res architectural models &amp; immersive virtual layout blueprints.</p>
                </div>
              </div>
              <div className="highlight-item font-cyan">
                <span className="highlight-bullet accent" />
                <div>
                  <strong>Proxy/Auto Bidding:</strong>
                  <p>Users set max bid, system auto-bids for them instantly to stay ahead.</p>
                </div>
              </div>
            </div>
            <div className="featured-bidding-block">
              <div className="price-info">
                <div className="price-label">Current Bid</div>
                <div className="price-value font-gradient">CHF 1,280,000</div>
                <div className="bid-increment-label">Min Increment: CHF 10,000</div>
              </div>
              <div className="timer-info">
                <div className="price-label">Time Remaining</div>
                <div className="timer-countdown">{featuredTime}</div>
              </div>
            </div>
            <div className="featured-actions-row">
              <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={onBidFeatured}>Bid in Auction</button>
              <button className="btn btn-secondary-outline btn-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
