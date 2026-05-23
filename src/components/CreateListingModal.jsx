import React, { useState } from 'react'

export default function CreateListingModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    category: 'vintage',
    description: '',
    startBid: '',
    buyNow: '',
    duration: 24,
    mockVisual: 'cars'
  })

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      id: Date.now(),
      title: form.title,
      category: form.category,
      description: form.description,
      startBid: parseFloat(form.startBid),
      currentBid: parseFloat(form.startBid),
      increment: Math.round(parseFloat(form.startBid) * 0.05),
      totalBids: 0,
      timeLeft: form.duration * 3600,
      bids: []
    })
    onClose()
  }

  return (
    <div className="modal-overlay active" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card glass-panel create-listing-card animate-fade-in">
        <button className="modal-close-btn" onClick={onClose}>&times;</button>
        <h2 className="view-title">List an Item for Auction</h2>
        <p className="view-subtitle">Fill in details to place your item in our premium catalog.</p>

        <form className="create-listing-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group" style={{ flex: 1 }}>
              <label>Item Title</label>
              <input
                type="text"
                placeholder="e.g. Vintage Leather Jacket"
                value={form.title}
                onChange={e => set('title', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select value={form.category} onChange={e => set('category', e.target.value)} required>
                <option value="cars">Cars</option>
                <option value="paintings">Paintings</option>
                <option value="electronics">Electronics</option>
                <option value="vintage">Vintage Lifestyle</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Item Description</label>
            <textarea
              rows={3}
              placeholder="Describe the condition, history, and key details of the item..."
              value={form.description}
              onChange={e => set('description', e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Starting Bid ($)</label>
              <input
                type="number"
                placeholder="100"
                min="1"
                value={form.startBid}
                onChange={e => set('startBid', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Buy Now Price ($) – Optional</label>
              <input
                type="number"
                placeholder="e.g. 500"
                min="1"
                value={form.buyNow}
                onChange={e => set('buyNow', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Duration (Hours)</label>
              <input
                type="number"
                min="1"
                max="168"
                value={form.duration}
                onChange={e => set('duration', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Item Visual Style</label>
            <div className="visual-style-picker">
              {['cars', 'paintings', 'electronics', 'vintage'].map(v => (
                <label key={v} className="visual-option">
                  <input
                    type="radio"
                    name="mockVisual"
                    value={v}
                    checked={form.mockVisual === v}
                    onChange={() => set('mockVisual', v)}
                  />
                  <span className="visual-indicator">{v.charAt(0).toUpperCase() + v.slice(1)} Style</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-actions-listing">
            <button type="button" className="btn btn-secondary-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Launch Auction</button>
          </div>
        </form>
      </div>
    </div>
  )
}
