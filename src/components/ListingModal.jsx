import React, { useState } from 'react'


export default function ListingModal({ onClose, onSubmit, user }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [currentBid, setCurrentBid] = useState('')
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')
  const [condition, setCondition] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [error, setError] = useState('')

  const handleFileChange = e => {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!title || !description || !category || !currentBid || !imageFile || !brand || !model || !year || !condition) {
      setError('All fields are required.')
      return
    }
    onSubmit({
      title,
      description,
      category,
      currentBid: Number(currentBid),
      brand,
      model,
      year,
      condition,
      image: imagePreview,
      imageFile,
      sellerId: user?.id,
      sellerName: user?.sellerName || user?.name,
    })
    onClose()
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card glass-panel" style={{ maxWidth: 480 }}>
        <h2>List New Item</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Name</label>
            <input value={title} onChange={e => setTitle(e.target.value)} required placeholder="e.g. Rolex Submariner" />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} required placeholder="Describe the item, its features, and any history." />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input value={category} onChange={e => setCategory(e.target.value)} required placeholder="e.g. Watches, Cars, Art" />
          </div>
          <div className="form-group">
            <label>Brand</label>
            <input value={brand} onChange={e => setBrand(e.target.value)} required placeholder="e.g. Rolex, Ferrari" />
          </div>
          <div className="form-group">
            <label>Model</label>
            <input value={model} onChange={e => setModel(e.target.value)} required placeholder="e.g. Submariner, 911 Turbo S" />
          </div>
          <div className="form-group">
            <label>Year</label>
            <input value={year} onChange={e => setYear(e.target.value)} required placeholder="e.g. 2022" />
          </div>
          <div className="form-group">
            <label>Condition</label>
            <input value={condition} onChange={e => setCondition(e.target.value)} required placeholder="e.g. New, Used, Mint" />
          </div>
          <div className="form-group">
            <label>Starting Bid ($)</label>
            <input type="number" value={currentBid} onChange={e => setCurrentBid(e.target.value)} required placeholder="e.g. 10000" />
          </div>
          <div className="form-group">
            <label>Upload Image</label>
            <input type="file" accept="image/*" onChange={handleFileChange} required />
            {imagePreview && <img src={imagePreview} alt="Preview" style={{ width: 120, marginTop: 8, borderRadius: 8 }} />}
          </div>
          {error && <p className="bid-error">{error}</p>}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button className="btn btn-primary" type="submit">List New Item</button>
            <button className="btn btn-secondary-outline" type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
