import React, { useState, useEffect } from 'react'

/* ─── IMAGES MAP (Unsplash) ──────────────────────────────────────── */
const ITEM_IMAGES = {
  1: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
  2: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80',
  3: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&q=80',
  4: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80',
  5: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80',
  6: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&q=80',
  7: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
  8: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
  101: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80',
  102: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600&q=80',
  103: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
  104: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
}

/* ─── DATA ───────────────────────────────────────────────────────── */
const AUCTION_DATA = [
  { id:1, title:'Porsche 911 Turbo S – 2022', category:'cars', seller:'SpeedDealer', sellerVerified:true, description:'Pristine condition, 992 generation. Full factory options, PDK transmission, sport chrono package. Only 4,200 miles.', currentBid:142500, startBid:120000, increment:2500, totalBids:18, timeLeft:7320, bids:[{user:'SpeedKing91',amount:142500,time:'2 min ago'},{user:'AutoBidder_X',amount:140000,time:'5 min ago'},{user:'LuxuryRacer',amount:137500,time:'11 min ago'}] },
  { id:2, title:'Abstract Expressionist – "Celestial Drift"', category:'paintings', seller:'ArtVault', sellerVerified:true, description:'Large-format acrylic on canvas, signed and authenticated. Certificate of provenance included. Museum-quality framing.', currentBid:28750, startBid:15000, increment:500, totalBids:31, timeLeft:3600, bids:[{user:'ArtCollector_M',amount:28750,time:'1 min ago'},{user:'GalleryOwner',amount:28250,time:'4 min ago'}] },
  { id:3, title:'Sony Bravia XR 85" OLED – Limited Edition', category:'electronics', seller:'TechElite', sellerVerified:false, description:'Flagship 85-inch OLED with Cognitive Processor XR. Dolby Vision & Atmos. Original packaging, never used.', currentBid:4200, startBid:2500, increment:100, totalBids:44, timeLeft:1800, bids:[{user:'TechHead_99',amount:4200,time:'30 sec ago'},{user:'HomeCinema_Pro',amount:4100,time:'3 min ago'}] },
  { id:4, title:'Vintage Rolex Submariner – 1968', category:'vintage', seller:'TimePieces', sellerVerified:true, description:'Ref. 1680, original dial with all tritium lume intact. Bracelet is period-correct. Fully serviced by certified watchmaker.', currentBid:42500, startBid:35000, increment:500, totalBids:14, timeLeft:8100, bids:[{user:'WatchCollector',amount:42500,time:'4 min ago'},{user:'VintageTime',amount:42000,time:'12 min ago'}] },
  { id:5, title:'Ferrari Roma Spider – 2024', category:'cars', seller:'ItalianAutos', sellerVerified:true, description:'Grigio Titanio with Cuoio interior. Full panoramic roof, carbon fiber pack, JBL audio. Only 800 miles.', currentBid:218000, startBid:195000, increment:5000, totalBids:9, timeLeft:14400, bids:[{user:'FerrariLover',amount:218000,time:'10 min ago'},{user:'ItalianCars_Fan',amount:213000,time:'28 min ago'}] },
  { id:6, title:'Banksy Print – "Rage, Flower Thrower" Signed', category:'paintings', seller:'UrbanArtDealer', sellerVerified:true, description:'Authenticated screenprint, 2005. Comes with Pest Control certificate. Limited edition of 150.', currentBid:95000, startBid:80000, increment:1000, totalBids:22, timeLeft:5400, bids:[{user:'UrbanArtDealer',amount:95000,time:'6 min ago'},{user:'StreetArtFan',amount:94000,time:'15 min ago'}] },
  { id:7, title:'Apple Mac Pro M3 Ultra + Pro Display XDR Bundle', category:'electronics', seller:'AppleDealer', sellerVerified:false, description:'Fully loaded Mac Pro with M3 Ultra, 192GB RAM, 8TB SSD. Includes 32" Pro Display XDR nano-texture. Sealed box.', currentBid:12800, startBid:9500, increment:200, totalBids:37, timeLeft:2700, bids:[{user:'CreativeStudio',amount:12800,time:'1 min ago'},{user:'ApplePro_User',amount:12600,time:'5 min ago'}] },
  { id:8, title:'Louis Vuitton Keepall 55 – Monogram Canvas 1980s', category:'vintage', seller:'FashionVault', sellerVerified:true, description:'Excellent vintage condition. Original brass hardware, authentic date code. Comes with dust bag and authentication card.', currentBid:3200, startBid:1500, increment:50, totalBids:28, timeLeft:4500, bids:[{user:'FashionVault',amount:3200,time:'2 min ago'},{user:'LuxuryReseller',amount:3150,time:'8 min ago'}] },
]

const UPCOMING_DATA = [
  { id:101, title:'Lamborghini Huracán EVO – 2023', category:'cars', startingBid:185000, startsIn:86400, description:'Arancio Borealis, full Sensonum audio, carbon interior. Certified pre-owned with factory warranty.' },
  { id:102, title:'"Golden Horizon" – Original Oil Painting by A. Chen', category:'paintings', startingBid:22000, startsIn:172800, description:'Large oil on linen, 180x120cm. Gallery-represented artist. Award-winning piece from 2023 exhibition.' },
  { id:103, title:'Dyson Zone Absolute+ Headphones – Gold Edition', category:'electronics', startingBid:800, startsIn:43200, description:'Limited gold colorway, sealed. Full air purification + ANC headphones. Sold out globally.' },
  { id:104, title:'Vintage Hermès Birkin 35 – Togo Leather 1998', category:'vintage', startingBid:14500, startsIn:259200, description:'Gold Hardware, Fauve Barenia Togo leather. Pristine interior, comes with all original accessories.' },
]

/* ─── UTILS ──────────────────────────────────────────────────────── */
function fmtTimer(s) {
  const h = String(Math.floor(s/3600)).padStart(2,'0')
  const m = String(Math.floor((s%3600)/60)).padStart(2,'0')
  const sec = String(s%60).padStart(2,'0')
  return `${h}h : ${m}m : ${sec}s`
}
function fmtD(s) {
  if (s >= 86400) return `${Math.floor(s/86400)}d ${Math.floor((s%86400)/3600)}h`
  if (s >= 3600) return `${Math.floor(s/3600)}h ${Math.floor((s%3600)/60)}m`
  return `${Math.floor(s/60)}m`
}

/* ─── TIMER HOOK ─────────────────────────────────────────────────── */
function useTimer(init) {
  const [s, setS] = useState(init)
  useEffect(()=>{ const t=setInterval(()=>setS(p=>Math.max(0,p-1)),1000); return()=>clearInterval(t) },[])
  return s
}

/* ─── LOGO ───────────────────────────────────────────────────────── */
function Logo({ onClick }) {
  return (
    <div className="logo" onClick={onClick} style={{cursor:'pointer'}}>
      <div className="logo-icon">
        <svg viewBox="0 0 100 100" className="gradient-circle">
          <defs><linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#00E5FF"/><stop offset="100%" stopColor="#0D4B91"/></linearGradient></defs>
          <circle cx="50" cy="50" r="40" fill="url(#lg1)"/>
          <path d="M35,55 L45,65 L65,35" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="logo-text">Prime<span>Bid</span></span>
    </div>
  )
}

/* ─── ITEM IMAGE ─────────────────────────────────────────────────── */
function ItemImage({ id, category, style={}, className='' }) {
  const [err, setErr] = useState(false)
  const src = ITEM_IMAGES[id]
  if (!src || err) return <div className={`mock-bg-${category}${className?' '+className:''}`} style={style}/>
  return <img src={src} alt="" style={{width:'100%',height:'100%',objectFit:'cover',...style}} className={className} onError={()=>setErr(true)}/>
}

/* ─── CARD TIMER ─────────────────────────────────────────────────── */
function CardTimer({ init }) {
  const s = useTimer(init)
  return <div className={`timer-countdown${s<3600?' urgent':''}`}>{fmtTimer(s)}</div>
}

/* ─── TOAST ──────────────────────────────────────────────────────── */
function Toast({ message, type, onClose }) {
  useEffect(()=>{ const t=setTimeout(onClose,3500); return()=>clearTimeout(t) },[onClose])
  return (
    <div className={`notification-toast show${type==='error'?' toast-error':''}`}>
      <span className="toast-icon">{type==='error'?'✕':'✓'}</span>
      <span>{message}</span>
    </div>
  )
}

/* ─── BID MODAL ──────────────────────────────────────────────────── */
function BidModal({ auction, wallet, onClose, onPlaceBid }) {
  const [amt, setAmt] = useState('')
  const [err, setErr] = useState('')
  const min = auction.currentBid + auction.increment
  const s = useTimer(auction.timeLeft)

  const submit = () => {
    const a = parseFloat(amt)
    if (!a || a < min) { setErr(`Min bid: $${min.toLocaleString()}`); return }
    if (a > wallet) { setErr('Insufficient wallet balance.'); return }
    onPlaceBid(auction.id, a)
    setErr('')
  }

  return (
    <div className="modal-overlay active" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-card glass-panel bid-modal-card animate-fade-in" style={{position:'relative'}}>
        <button className="modal-close-btn" onClick={onClose}>×</button>
        <div className="bid-modal-grid">
          <div className="bid-modal-visual">
            <div className="bid-modal-img-container">
              <ItemImage id={auction.id} category={auction.category} style={{position:'absolute',inset:0}}/>
            </div>
            <div className="bid-modal-item-meta">
              <span className="tag-label" style={{fontSize:'0.72rem',textTransform:'capitalize'}}>{auction.category}</span>
              <h2>{auction.title}</h2>
              <p className="modal-desc">{auction.description}</p>
              {auction.seller && <p style={{fontSize:'0.78rem',color:'var(--text-muted)',marginTop:'0.75rem'}}>Seller: <span style={{color:'var(--cyan)'}}>{auction.seller}</span></p>}
            </div>
          </div>
          <div className="bid-modal-controls">
            <div className="bid-modal-timer-block">
              <span className="time-lbl">Time Remaining</span>
              <div className={`timer-countdown${s<3600?' urgent':''}`} style={{fontSize:'1.3rem'}}>{fmtTimer(s)}</div>
            </div>
            <div className="bid-modal-stats">
              <div className="modal-stat"><span className="stat-lbl">Current Bid</span><h3 className="font-cyan">${auction.currentBid.toLocaleString()}</h3></div>
              <div className="modal-stat"><span className="stat-lbl">Total Bids</span><h3>{auction.totalBids}</h3></div>
              <div className="modal-stat"><span className="stat-lbl">Min Increment</span><h3>${auction.increment.toLocaleString()}</h3></div>
              <div className="modal-stat"><span className="stat-lbl">Your Wallet</span><h3>${wallet.toLocaleString()}</h3></div>
            </div>
            <div className="bid-action-box">
              <span className="bid-input-label">Your Bid Amount</span>
              <div className="bid-input-wrapper">
                <span className="currency-symbol">$</span>
                <input className="bid-input" type="number" placeholder={min.toLocaleString()} value={amt} onChange={e=>setAmt(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submit()}/>
              </div>
              <span className="min-bid-hint">Minimum: ${min.toLocaleString()}</span>
              {err && <span className="bid-error">{err}</span>}
              <button className="btn btn-primary w-100" style={{marginTop:'0.5rem'}} onClick={submit}>Place Bid</button>
            </div>
            {auction.bids.length>0 && (
              <div className="bids-history-section">
                <h4>Recent Bids</h4>
                <div className="bids-history-list">
                  {auction.bids.map((b,i)=>(
                    <div key={i} className="bid-history-item">
                      <span className="bid-user">{b.user}</span>
                      <span className="bid-amt font-cyan">${b.amount.toLocaleString()}</span>
                      <span className="bid-time">{b.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── AUCTION CARD ───────────────────────────────────────────────── */
function AuctionCard({ auction, onBid, showSeller=false }) {
  return (
    <div className="auction-card glass-panel">
      <div className="auction-card-img">
        <div style={{position:'absolute',inset:0}}>
          <ItemImage id={auction.id} category={auction.category} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
        </div>
        <div className="card-category-badge">{auction.category}</div>
        <div className="card-live-dot"><span className="pulse-dot"/>LIVE</div>
      </div>
      <div className="auction-card-body">
        <h3 className="auction-card-title">{auction.title}</h3>
        {showSeller && <p style={{fontSize:'0.75rem',color:'var(--text-muted)',marginBottom:'0.4rem'}}>by <span style={{color:'var(--cyan)'}}>{auction.seller}</span>{auction.sellerVerified&&<span style={{color:'#00ff88',marginLeft:'4px'}}>✓</span>}</p>}
        <p className="auction-card-desc">{auction.description}</p>
        <div className="auction-card-stats">
          <div className="card-stat"><span className="card-stat-label">Current Bid</span><span className="card-stat-value font-cyan">${auction.currentBid.toLocaleString()}</span></div>
          <div className="card-stat"><span className="card-stat-label">Total Bids</span><span className="card-stat-value">{auction.totalBids}</span></div>
        </div>
        <div className="auction-card-footer">
          <CardTimer init={auction.timeLeft}/>
          <button className="btn btn-primary btn-sm" onClick={()=>onBid(auction)}>Place Bid</button>
        </div>
      </div>
    </div>
  )
}

/* ─── AUTH MODALS ────────────────────────────────────────────────── */
function LoginModal({ onClose, onSwitchRegister, onSuccess }) {
  const [email,setEmail]=useState('')
  const [pass,setPass]=useState('')
  const submit = (e) => { e.preventDefault(); onSuccess(); onClose() }
  return (
    <div className="modal-overlay active" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-card glass-panel auth-card animate-fade-in" style={{position:'relative'}}>
        <button className="modal-close-btn" onClick={onClose}>×</button>
        <div className="auth-header"><Logo/><h3>Welcome Back</h3><p>Sign in to your PrimeBid account</p></div>
        <form className="auth-form" onSubmit={submit}>
          <div className="form-group"><label>Email</label><input type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
          <div className="form-group"><label>Password</label><input type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} required/></div>
          <button type="submit" className="btn btn-primary w-100">Sign In</button>
        </form>
        <p className="auth-footer-prompt">No account? <a href="#" onClick={e=>{e.preventDefault();onSwitchRegister()}}>Register here</a></p>
      </div>
    </div>
  )
}
function RegisterModal({ onClose, onSwitchLogin }) {
  const submit = (e) => { e.preventDefault(); onClose() }
  return (
    <div className="modal-overlay active" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-card glass-panel auth-card animate-fade-in" style={{position:'relative'}}>
        <button className="modal-close-btn" onClick={onClose}>×</button>
        <div className="auth-header"><Logo/><h3>Create Account</h3><p>Join the PrimeBid community</p></div>
        <form className="auth-form" onSubmit={submit}>
          <div className="form-group"><label>Full Name</label><input type="text" placeholder="John Doe" required/></div>
          <div className="form-group"><label>Email</label><input type="email" placeholder="you@example.com" required/></div>
          <div className="form-group"><label>Password</label><input type="password" placeholder="Min 8 characters" required/></div>
          <div className="form-group">
            <label>Account Type</label>
            <select required><option value="">Select role...</option><option value="user">Bidder / User</option><option value="seller">Seller</option></select>
          </div>
          <button type="submit" className="btn btn-primary w-100">Create Account</button>
        </form>
        <p className="auth-footer-prompt">Have account? <a href="#" onClick={e=>{e.preventDefault();onSwitchLogin()}}>Login</a></p>
      </div>
    </div>
  )
}

/* ─── CREATE LISTING MODAL ───────────────────────────────────────── */
function CreateListingModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({ title:'', category:'vintage', description:'', startBid:'', buyNow:'', duration:24 })
  const set = (k,v) => setForm(p=>({...p,[k]:v}))
  const submit = (e) => {
    e.preventDefault()
    onSubmit({ id:Date.now(), title:form.title, category:form.category, description:form.description, startBid:parseFloat(form.startBid), currentBid:parseFloat(form.startBid), increment:Math.round(parseFloat(form.startBid)*0.05), totalBids:0, timeLeft:form.duration*3600, seller:'You', sellerVerified:true, bids:[] })
    onClose()
  }
  return (
    <div className="modal-overlay active" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-card glass-panel create-listing-card animate-fade-in" style={{position:'relative'}}>
        <button className="modal-close-btn" onClick={onClose}>×</button>
        <h2 className="view-title">List an Item</h2>
        <p className="view-subtitle">Fill in details to launch your auction on PrimeBid.</p>
        <form className="create-listing-form" onSubmit={submit}>
          <div className="form-row">
            <div className="form-group" style={{flex:1}}><label>Item Title</label><input type="text" placeholder="e.g. Vintage Leather Jacket" value={form.title} onChange={e=>set('title',e.target.value)} required/></div>
            <div className="form-group"><label>Category</label><select value={form.category} onChange={e=>set('category',e.target.value)}><option value="cars">Cars</option><option value="paintings">Paintings</option><option value="electronics">Electronics</option><option value="vintage">Vintage</option></select></div>
          </div>
          <div className="form-group"><label>Description</label><textarea rows={3} value={form.description} onChange={e=>set('description',e.target.value)} required/></div>
          <div className="form-row">
            <div className="form-group"><label>Starting Bid ($)</label><input type="number" min="1" value={form.startBid} onChange={e=>set('startBid',e.target.value)} required/></div>
            <div className="form-group"><label>Buy Now ($) – Optional</label><input type="number" min="1" value={form.buyNow} onChange={e=>set('buyNow',e.target.value)}/></div>
            <div className="form-group"><label>Duration (hrs)</label><input type="number" min="1" max="168" value={form.duration} onChange={e=>set('duration',e.target.value)} required/></div>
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

/* ─── HOME VIEW ──────────────────────────────────────────────────── */
function HomeView({ onCheckAuctions, onListItem, onBidFeatured }) {
  const s = useTimer(24800)
  return (
    <section className="view-section active">
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Accelerate, Elevate,<br/>and <span className="gradient-text">Innovate!</span></h1>
          <p className="hero-subtitle">Bid on Top-Brand Home Appliances, Stunning Artworks, Luxury Cars, and More—All in Our Exclusive Bidding Events!</p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={onCheckAuctions}>Check Auctions</button>
            <button className="btn btn-secondary-outline btn-lg" onClick={onListItem}>List an Item</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="ambient-glow"/>
          <div className="glass-gavel-card glass-panel">
            <div className="card-pulse-dot"/>
            <div className="gavel-icon-wrapper">
              <svg width="80" height="80" viewBox="0 0 100 100" className="mock-gavel-svg">
                <defs><linearGradient id="gavel" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#00E5FF"/><stop offset="100%" stopColor="#0D4B91"/></linearGradient></defs>
                <rect x="45" y="10" width="20" height="50" rx="6" fill="url(#gavel)" transform="rotate(-45 50 50)"/>
                <rect x="15" y="72" width="8" height="26" rx="4" fill="#1565C0" transform="rotate(-45 19 85)"/>
              </svg>
            </div>
            <div className="glass-gavel-info">
              <div className="bid-pill">🔴 LIVE NOW</div>
              <h3>Ferrari Roma Spider</h3>
              <div className="timer-countdown" style={{marginTop:'0.5rem'}}>{fmtTimer(s)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="categories-section">
        <h2 className="section-title">Browse by Category</h2>
        <div className="categories-grid">
          {[{id:'cars',label:'Car Auctions',img:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&q=70'},{id:'paintings',label:'Painting Auctions',img:'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&q=70'},{id:'electronics',label:'Electronic Auctions',img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=70'},{id:'vintage',label:'Vintage Lifestyle',img:'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=70'}].map(c=>(
            <div key={c.id} className="category-card" onClick={onCheckAuctions}>
              <div className="category-img-container"><img src={c.img} alt={c.label} style={{width:'100%',height:'100%',objectFit:'cover'}}/></div>
              <div className="category-overlay-color"/>
              <div className="category-title">{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="featured-section">
        <h2 className="section-title">Featured Auction</h2>
        <div className="featured-banner-card">
          <div className="featured-banner-img">
            <div className="featured-tag">⭐ FEATURED</div>
            <img src={ITEM_IMAGES[5]} alt="Ferrari Roma Spider" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
          </div>
          <div className="featured-banner-info">
            <div className="featured-header-row">
              <div className="live-indicator-pill"><span className="pulse-dot"/>Live Bidding</div>
              <div className="tag-label">Cars</div>
            </div>
            <h2>Ferrari Roma Spider – 2024</h2>
            <div className="featured-highlights">
              <div className="highlight-item"><div className="highlight-bullet accent"/><div><h4>Grigio Titanio Exterior</h4><p>Stunning metallic finish with bespoke Cuoio leather interior.</p></div></div>
              <div className="highlight-item"><div className="highlight-bullet accent"/><div><h4>Only 800 Miles</h4><p>Virtually new, full factory warranty still active.</p></div></div>
              <div className="highlight-item"><div className="highlight-bullet accent"/><div><h4>Carbon Fiber Pack</h4><p>Full carbon aero kit with JBL Audiophile Sound System.</p></div></div>
            </div>
            <div className="featured-bidding-block">
              <div><div className="price-label">Current Bid</div><div className="price-value font-cyan">$218,000</div><div className="bid-increment-label">+$5,000 per bid</div></div>
              <div><div className="price-label">Time Left</div><div className="price-value">{fmtTimer(s)}</div><div className="bid-increment-label">Ends soon</div></div>
            </div>
            <div className="featured-actions-row">
              <button className="btn btn-primary btn-lg" onClick={onBidFeatured}>Bid Now</button>
              <button className="btn btn-secondary-outline btn-lg" onClick={onCheckAuctions}>View All</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── AUCTIONS VIEW ──────────────────────────────────────────────── */
function AuctionsView({ auctions, onBid, searchQuery }) {
  const [filter, setFilter] = useState('all')
  const CATS = ['all','cars','paintings','electronics','vintage']
  const visible = auctions.filter(a=>{
    const matchCat = filter==='all' || a.category===filter
    const matchQ = !searchQuery || a.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchQ
  })
  return (
    <section className="view-section active">
      <div className="view-header">
        <div><h2 className="view-title">Live Auctions</h2><p className="view-subtitle">{auctions.length} items currently live</p></div>
        <div className="filter-controls">
          {CATS.map(c=><button key={c} className={`filter-btn${filter===c?' active':''}`} onClick={()=>setFilter(c)}>{c.charAt(0).toUpperCase()+c.slice(1)}</button>)}
        </div>
      </div>
      {visible.length===0 ? <div className="empty-state"><p>No auctions found.</p></div> : (
        <div className="auctions-grid">
          {visible.map(a=><AuctionCard key={a.id} auction={a} onBid={onBid} showSeller/>)}
        </div>
      )}
    </section>
  )
}

/* ─── UPCOMING VIEW ──────────────────────────────────────────────── */
function UpcomingView({ items, onRemind }) {
  return (
    <section className="view-section active">
      <div className="view-header">
        <div><h2 className="view-title">Upcoming Auctions</h2><p className="view-subtitle">Set reminders for upcoming premium auctions</p></div>
      </div>
      <div className="upcoming-grid">
        {items.map(item=>(
          <div key={item.id} className="upcoming-card glass-panel">
            <div className="upcoming-card-img" style={{position:'relative'}}>
              <ItemImage id={item.id} category={item.category} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/>
              <div className="upcoming-badge">Starts in {fmtD(item.startsIn)}</div>
            </div>
            <div className="upcoming-card-body">
              <span className="upcoming-cat-tag">{item.category}</span>
              <h3>{item.title}</h3>
              <p className="upcoming-desc">{item.description}</p>
              <div className="upcoming-footer">
                <div><div className="price-label">Starting Bid</div><div className="price-value font-cyan" style={{fontSize:'1.1rem'}}>${item.startingBid.toLocaleString()}</div></div>
                <button className="btn btn-secondary-outline btn-sm" onClick={onRemind}>Set Reminder</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────────
   ██████╗  █████╗ ███████╗██╗  ██╗██████╗  ██████╗  █████╗ ██████╗ ██████╗ 
   ██╔══██╗██╔══██╗██╔════╝██║  ██║██╔══██╗██╔═══██╗██╔══██╗██╔══██╗██╔══██╗
   ██║  ██║███████║███████╗███████║██████╔╝██║   ██║███████║██████╔╝██║  ██║
   ██║  ██║██╔══██║╚════██║██╔══██║██╔══██╗██║   ██║██╔══██║██╔══██╗██║  ██║
   ██████╔╝██║  ██║███████║██║  ██║██████╔╝╚██████╔╝██║  ██║██║  ██║██████╔╝
   ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ 
   ─────────────────────────────────────────────────────────────────────────── */
function AdminDashboard({ auctions, setAuctions, onBack }) {
  const [tab, setTab] = useState('overview')
  const [users] = useState([
    { id:1, name:'SpeedKing91', email:'speed@email.com', role:'user', bids:18, joined:'Jan 2024', status:'active' },
    { id:2, name:'ArtCollector_M', email:'art@email.com', role:'user', bids:31, joined:'Mar 2024', status:'active' },
    { id:3, name:'TimePieces', email:'time@email.com', role:'seller', bids:0, joined:'Feb 2024', status:'active' },
    { id:4, name:'TechElite', email:'tech@email.com', role:'seller', bids:0, joined:'Apr 2024', status:'suspended' },
    { id:5, name:'FashionVault', email:'fashion@email.com', role:'seller', bids:12, joined:'Jan 2024', status:'active' },
  ])
  const [pendingListings] = useState([
    { id:201, title:'Patek Philippe Nautilus 5711', seller:'WatchKing', category:'vintage', startBid:85000, submitted:'2h ago' },
    { id:202, title:'McLaren 720S Spider 2023', seller:'ExoticCars', category:'cars', startBid:295000, submitted:'5h ago' },
    { id:203, title:'Monet Water Lilies Study', seller:'ArtHouse', category:'paintings', startBid:45000, submitted:'1d ago' },
  ])
  const [reports] = useState([
    { id:1, reporter:'User_123', target:'TechElite', reason:'Fake listing suspected', status:'open', date:'May 19' },
    { id:2, reporter:'WatchCollector', target:'TimePieces', reason:'Item not as described', status:'resolved', date:'May 18' },
    { id:3, reporter:'ArtFan', target:'ArtHouse', reason:'Counterfeit art claim', status:'open', date:'May 20' },
  ])

  const totalRevenue = auctions.reduce((s,a)=>s+a.currentBid*0.025,0)
  const activeListings = auctions.length
  const totalBids = auctions.reduce((s,a)=>s+a.totalBids,0)

  const removeAuction = (id) => setAuctions(p=>p.filter(a=>a.id!==id))

  const TABS = [
    { id:'overview', label:'📊 Overview' },
    { id:'auctions', label:'🏷️ Live Auctions' },
    { id:'pending', label:'⏳ Pending Review' },
    { id:'users', label:'👥 Users & Sellers' },
    { id:'reports', label:'🚩 Reports' },
    { id:'analytics', label:'📈 Analytics' },
  ]

  return (
    <section className="view-section active">
      {/* Admin Header */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'1.5rem',flexWrap:'wrap',gap:'1rem'}}>
        <div>
          <div style={{display:'flex',alignItems:'center',gap:'0.75rem',marginBottom:'0.3rem'}}>
            <div style={{background:'linear-gradient(135deg,#ff6b35,#f7931e)',borderRadius:'10px',padding:'6px 12px',fontSize:'0.72rem',fontWeight:700,color:'#fff',letterSpacing:'0.06em'}}>ADMIN</div>
            <h2 style={{margin:0}}>Control Panel</h2>
          </div>
          <p style={{color:'var(--text-secondary)',fontSize:'0.9rem'}}>Platform management & oversight</p>
        </div>
        <button className="btn btn-secondary-outline btn-sm" onClick={onBack}>← Back to Site</button>
      </div>

      {/* Stats Row */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'1rem',marginBottom:'1.5rem'}}>
        {[
          { label:'Total Revenue (2.5%)', value:`$${Math.round(totalRevenue).toLocaleString()}`, color:'#00E5FF', icon:'💰' },
          { label:'Active Listings', value:activeListings, color:'#00ff88', icon:'🏷️' },
          { label:'Total Bids Today', value:totalBids, color:'#ff9800', icon:'🔨' },
          { label:'Registered Users', value:'1,247', color:'#ab47bc', icon:'👤' },
          { label:'Pending Reviews', value:pendingListings.length, color:'#ff5252', icon:'⏳' },
          { label:'Open Reports', value:reports.filter(r=>r.status==='open').length, color:'#ff6b35', icon:'🚩' },
        ].map((s,i)=>(
          <div key={i} className="glass-panel" style={{padding:'1rem 1.25rem',textAlign:'center'}}>
            <div style={{fontSize:'1.5rem',marginBottom:'0.4rem'}}>{s.icon}</div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'1.4rem',fontWeight:800,color:s.color}}>{s.value}</div>
            <div style={{fontSize:'0.72rem',color:'var(--text-muted)',marginTop:'0.2rem'}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tab Nav */}
      <div className="tab-selectors">
        {TABS.map(t=><button key={t.id} className={`dash-tab${tab===t.id?' active':''}`} onClick={()=>setTab(t.id)}>{t.label}</button>)}
      </div>

      {/* OVERVIEW */}
      {tab==='overview' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Recent Activity</h3>
            {[{msg:'New bid $142,500 on Porsche 911',time:'2m ago',type:'bid'},{msg:'New seller registration: ExoticCars',time:'1h ago',type:'user'},{msg:'Report filed against TechElite',time:'3h ago',type:'report'},{msg:'McLaren listing submitted for review',time:'5h ago',type:'listing'},{msg:'Banksy print auction ended',time:'2h ago',type:'end'}].map((a,i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',gap:'0.75rem',padding:'0.65rem 0',borderBottom:'1px solid var(--border-color)'}}>
                <div style={{width:8,height:8,borderRadius:'50%',background:a.type==='bid'?'#00E5FF':a.type==='report'?'#ff5252':a.type==='user'?'#00ff88':'#ff9800',flexShrink:0}}/>
                <div style={{flex:1,fontSize:'0.85rem'}}>{a.msg}</div>
                <div style={{fontSize:'0.72rem',color:'var(--text-muted)',flexShrink:0}}>{a.time}</div>
              </div>
            ))}
          </div>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Revenue by Category</h3>
            {['cars','paintings','electronics','vintage'].map((cat,i)=>{
              const catRev = auctions.filter(a=>a.category===cat).reduce((s,a)=>s+a.currentBid*0.025,0)
              const pct = Math.round((catRev/totalRevenue)*100)||0
              const colors = ['#00E5FF','#ab47bc','#00ff88','#ff9800']
              return (
                <div key={cat} style={{marginBottom:'1rem'}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.82rem',marginBottom:'0.3rem'}}>
                    <span style={{textTransform:'capitalize'}}>{cat}</span>
                    <span style={{color:colors[i],fontWeight:600}}>${Math.round(catRev).toLocaleString()} ({pct}%)</span>
                  </div>
                  <div style={{background:'var(--border-color)',borderRadius:4,height:8,overflow:'hidden'}}>
                    <div style={{width:`${pct}%`,height:'100%',background:colors[i],borderRadius:4,transition:'width 0.6s ease'}}/>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* LIVE AUCTIONS MANAGEMENT */}
      {tab==='auctions' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>Active Auction Management</h3>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'0.85rem'}}>
            <thead><tr style={{borderBottom:'1px solid var(--border-color)',textAlign:'left'}}>
              {['Item','Category','Seller','Current Bid','Bids','Time Left','Actions'].map(h=><th key={h} style={{padding:'0.6rem 0.75rem',color:'var(--text-muted)',fontWeight:600,fontSize:'0.72rem',textTransform:'uppercase',letterSpacing:'0.04em'}}>{h}</th>)}
            </tr></thead>
            <tbody>
              {auctions.map(a=>(
                <tr key={a.id} style={{borderBottom:'1px solid var(--border-color)'}}>
                  <td style={{padding:'0.75rem'}}>
                    <div style={{display:'flex',alignItems:'center',gap:'0.75rem'}}>
                      <div style={{width:40,height:40,borderRadius:8,overflow:'hidden',flexShrink:0,position:'relative',background:'var(--bg-card)'}}>
                        <ItemImage id={a.id} category={a.category} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                      </div>
                      <span style={{fontWeight:600,lineHeight:1.3,maxWidth:180,display:'block'}}>{a.title}</span>
                    </div>
                  </td>
                  <td style={{padding:'0.75rem'}}><span style={{background:'rgba(0,229,255,0.1)',color:'var(--cyan)',borderRadius:6,padding:'0.15rem 0.5rem',fontSize:'0.75rem',textTransform:'capitalize'}}>{a.category}</span></td>
                  <td style={{padding:'0.75rem',color:'var(--text-secondary)'}}>{a.seller||'—'}</td>
                  <td style={{padding:'0.75rem',fontFamily:'var(--font-display)',fontWeight:700,color:'var(--cyan)'}}>${a.currentBid.toLocaleString()}</td>
                  <td style={{padding:'0.75rem'}}>{a.totalBids}</td>
                  <td style={{padding:'0.75rem'}}><CardTimer init={a.timeLeft}/></td>
                  <td style={{padding:'0.75rem'}}>
                    <div style={{display:'flex',gap:'0.5rem'}}>
                      <button className="btn btn-sm" style={{background:'rgba(255,82,82,0.12)',color:'#ff5252',border:'1px solid rgba(255,82,82,0.3)'}} onClick={()=>removeAuction(a.id)}>Remove</button>
                      <button className="btn btn-sm" style={{background:'rgba(0,229,255,0.08)',color:'var(--cyan)',border:'1px solid var(--border-hover)'}}>Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* PENDING LISTINGS */}
      {tab==='pending' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>Listings Awaiting Approval</h3>
          <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
            {pendingListings.map(l=>(
              <div key={l.id} style={{display:'flex',alignItems:'center',gap:'1rem',padding:'1rem',border:'1px solid var(--border-color)',borderRadius:12,background:'rgba(0,229,255,0.02)'}}>
                <div style={{width:56,height:56,borderRadius:10,overflow:'hidden',flexShrink:0,background:'var(--bg-card)',position:'relative'}}>
                  <div className={`mock-bg-${l.category}`} style={{position:'absolute',inset:0}}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,marginBottom:'0.2rem'}}>{l.title}</div>
                  <div style={{fontSize:'0.8rem',color:'var(--text-secondary)'}}>by <span style={{color:'var(--cyan)'}}>{l.seller}</span> · Starting at <span style={{color:'var(--cyan)',fontWeight:600}}>${l.startBid.toLocaleString()}</span> · Submitted {l.submitted}</div>
                </div>
                <div style={{display:'flex',gap:'0.5rem',flexShrink:0}}>
                  <button className="btn btn-sm" style={{background:'rgba(0,255,136,0.12)',color:'#00ff88',border:'1px solid rgba(0,255,136,0.3)'}}>✓ Approve</button>
                  <button className="btn btn-sm" style={{background:'rgba(255,82,82,0.12)',color:'#ff5252',border:'1px solid rgba(255,82,82,0.3)'}}>✕ Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* USERS */}
      {tab==='users' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>User & Seller Management</h3>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'0.85rem'}}>
            <thead><tr style={{borderBottom:'1px solid var(--border-color)',textAlign:'left'}}>
              {['User','Email','Role','Bids','Joined','Status','Actions'].map(h=><th key={h} style={{padding:'0.6rem 0.75rem',color:'var(--text-muted)',fontWeight:600,fontSize:'0.72rem',textTransform:'uppercase'}}>{h}</th>)}
            </tr></thead>
            <tbody>
              {users.map(u=>(
                <tr key={u.id} style={{borderBottom:'1px solid var(--border-color)'}}>
                  <td style={{padding:'0.75rem'}}>
                    <div style={{display:'flex',alignItems:'center',gap:'0.6rem'}}>
                      <div style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(135deg,var(--cyan),var(--blue-mid))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.75rem',fontWeight:700,color:'#fff',flexShrink:0}}>{u.name[0]}</div>
                      <span style={{fontWeight:600}}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{padding:'0.75rem',color:'var(--text-secondary)',fontSize:'0.8rem'}}>{u.email}</td>
                  <td style={{padding:'0.75rem'}}><span style={{background:u.role==='seller'?'rgba(171,71,188,0.15)':'rgba(0,229,255,0.1)',color:u.role==='seller'?'#ab47bc':'var(--cyan)',borderRadius:6,padding:'0.15rem 0.6rem',fontSize:'0.75rem',textTransform:'capitalize'}}>{u.role}</span></td>
                  <td style={{padding:'0.75rem'}}>{u.bids}</td>
                  <td style={{padding:'0.75rem',color:'var(--text-muted)',fontSize:'0.8rem'}}>{u.joined}</td>
                  <td style={{padding:'0.75rem'}}><span style={{background:u.status==='active'?'rgba(0,255,136,0.1)':'rgba(255,82,82,0.1)',color:u.status==='active'?'#00ff88':'#ff5252',borderRadius:6,padding:'0.15rem 0.6rem',fontSize:'0.75rem',textTransform:'capitalize'}}>{u.status}</span></td>
                  <td style={{padding:'0.75rem'}}>
                    <button className="btn btn-sm" style={{background:u.status==='active'?'rgba(255,82,82,0.1)':'rgba(0,255,136,0.1)',color:u.status==='active'?'#ff5252':'#00ff88',border:`1px solid ${u.status==='active'?'rgba(255,82,82,0.3)':'rgba(0,255,136,0.3)'}`}}>
                      {u.status==='active'?'Suspend':'Reinstate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* REPORTS */}
      {tab==='reports' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>Dispute Reports</h3>
          <div style={{display:'flex',flexDirection:'column',gap:'0.85rem'}}>
            {reports.map(r=>(
              <div key={r.id} style={{display:'flex',alignItems:'center',gap:'1rem',padding:'1rem',border:`1px solid ${r.status==='open'?'rgba(255,82,82,0.25)':'var(--border-color)'}`,borderRadius:12,background:r.status==='open'?'rgba(255,82,82,0.03)':'transparent'}}>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,marginBottom:'0.2rem'}}>Report against <span style={{color:'var(--cyan)'}}>{r.target}</span></div>
                  <div style={{fontSize:'0.82rem',color:'var(--text-secondary)'}}>{r.reason} · Filed by {r.reporter} · {r.date}</div>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:'0.75rem',flexShrink:0}}>
                  <span style={{background:r.status==='open'?'rgba(255,82,82,0.12)':'rgba(0,255,136,0.1)',color:r.status==='open'?'#ff5252':'#00ff88',borderRadius:6,padding:'0.2rem 0.6rem',fontSize:'0.75rem',textTransform:'capitalize'}}>{r.status}</span>
                  {r.status==='open' && <button className="btn btn-sm" style={{background:'rgba(0,229,255,0.08)',color:'var(--cyan)',border:'1px solid var(--border-hover)'}}>Resolve</button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ANALYTICS */}
      {tab==='analytics' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Bid Volume (Last 7 Days)</h3>
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>{
              const val = [42,38,55,61,48,72,65][i]
              return (
                <div key={d} style={{display:'flex',alignItems:'center',gap:'0.75rem',marginBottom:'0.6rem'}}>
                  <span style={{fontSize:'0.78rem',color:'var(--text-muted)',width:28}}>{d}</span>
                  <div style={{flex:1,background:'var(--border-color)',borderRadius:4,height:10,overflow:'hidden'}}>
                    <div style={{width:`${val}%`,height:'100%',background:'linear-gradient(90deg,var(--cyan),var(--blue-mid))',borderRadius:4}}/>
                  </div>
                  <span style={{fontSize:'0.78rem',color:'var(--text-secondary)',width:24}}>{val}</span>
                </div>
              )
            })}
          </div>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Platform Health</h3>
            {[{label:'Auction Success Rate',val:94,color:'#00ff88'},{label:'Seller Satisfaction',val:87,color:'var(--cyan)'},{label:'Payment Completion',val:99,color:'#ab47bc'},{label:'Dispute Resolution',val:78,color:'#ff9800'}].map((m,i)=>(
              <div key={i} style={{marginBottom:'1rem'}}>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.82rem',marginBottom:'0.3rem'}}>
                  <span>{m.label}</span><span style={{color:m.color,fontWeight:600}}>{m.val}%</span>
                </div>
                <div style={{background:'var(--border-color)',borderRadius:4,height:8}}>
                  <div style={{width:`${m.val}%`,height:'100%',background:m.color,borderRadius:4}}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────────
   ██╗   ██╗███████╗███████╗██████╗     ██████╗  █████╗ ███████╗██╗  ██╗
   ██║   ██║██╔════╝██╔════╝██╔══██╗    ██╔══██╗██╔══██╗██╔════╝██║  ██║
   ██║   ██║███████╗█████╗  ██████╔╝    ██║  ██║███████║███████╗███████║
   ██║   ██║╚════██║██╔══╝  ██╔══██╗    ██║  ██║██╔══██║╚════██║██╔══██║
   ╚██████╔╝███████║███████╗██║  ██║    ██████╔╝██║  ██║███████║██║  ██║
    ╚═════╝ ╚══════╝╚══════╝╚═╝  ╚═╝    ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
   ─────────────────────────────────────────────────────────────────────── */
function UserDashboard({ wallet, setWallet, userBids, wonItems, auctions, onBid, onBack }) {
  const [tab, setTab] = useState('overview')
  const [watchlist] = useState([auctions[1], auctions[3]].filter(Boolean))
  const [notifications] = useState([
    { id:1, msg:'You were outbid on Porsche 911 Turbo S – place a new bid!', time:'5m ago', type:'outbid', read:false },
    { id:2, msg:'Reminder: Ferrari Roma Spider auction ends in 4h', time:'1h ago', type:'reminder', read:false },
    { id:3, msg:'Congratulations! You won the Vintage Omega Speedmaster 1975', time:'2d ago', type:'won', read:true },
    { id:4, msg:'Your payment of $18,500 has been processed', time:'2d ago', type:'payment', read:true },
  ])

  const totalBidValue = userBids.reduce((s,b)=>s+b.yourBid,0)
  const wonValue = wonItems.reduce((s,w)=>s+(w.winAmount||0),0)

  const TABS = [
    { id:'overview', label:'🏠 Overview' },
    { id:'mybids', label:'🔨 My Bids' },
    { id:'won', label:'🏆 Won Items' },
    { id:'watchlist', label:'👁️ Watchlist' },
    { id:'wallet', label:'💳 Wallet' },
    { id:'notifications', label:`🔔 Alerts ${notifications.filter(n=>!n.read).length>0?'('+notifications.filter(n=>!n.read).length+')':''}` },
  ]

  return (
    <section className="view-section active">
      {/* User Header */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'1.5rem',flexWrap:'wrap',gap:'1rem'}}>
        <div style={{display:'flex',alignItems:'center',gap:'1rem'}}>
          <div style={{width:56,height:56,borderRadius:'50%',background:'linear-gradient(135deg,var(--cyan),var(--blue-mid))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.3rem',fontWeight:800,color:'#fff',flexShrink:0}}>JD</div>
          <div>
            <div style={{display:'flex',alignItems:'center',gap:'0.5rem',marginBottom:'0.2rem'}}>
              <h2 style={{margin:0,fontSize:'1.3rem'}}>John Doe</h2>
              <div style={{background:'rgba(0,229,255,0.12)',color:'var(--cyan)',borderRadius:6,padding:'0.15rem 0.5rem',fontSize:'0.72rem',fontWeight:700}}>BIDDER</div>
            </div>
            <p style={{color:'var(--text-secondary)',fontSize:'0.85rem',margin:0}}>john.doe@email.com · Member since Jan 2024</p>
          </div>
        </div>
        <button className="btn btn-secondary-outline btn-sm" onClick={onBack}>← Back to Site</button>
      </div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'1rem',marginBottom:'1.5rem'}}>
        {[
          { label:'Wallet Balance', value:`$${wallet.toLocaleString('en-US',{minimumFractionDigits:2})}`, color:'var(--cyan)', icon:'💰' },
          { label:'Active Bids', value:userBids.length, color:'#ff9800', icon:'🔨' },
          { label:'Items Won', value:wonItems.length, color:'#00ff88', icon:'🏆' },
          { label:'Total Bid Value', value:`$${totalBidValue.toLocaleString()}`, color:'#ab47bc', icon:'📊' },
          { label:'Won Value', value:`$${wonValue.toLocaleString()}`, color:'#00ff88', icon:'💎' },
        ].map((s,i)=>(
          <div key={i} className="glass-panel" style={{padding:'1rem 1.25rem',textAlign:'center'}}>
            <div style={{fontSize:'1.4rem',marginBottom:'0.4rem'}}>{s.icon}</div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'1.25rem',fontWeight:800,color:s.color}}>{s.value}</div>
            <div style={{fontSize:'0.72rem',color:'var(--text-muted)',marginTop:'0.2rem'}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tab-selectors">
        {TABS.map(t=><button key={t.id} className={`dash-tab${tab===t.id?' active':''}`} onClick={()=>setTab(t.id)}>{t.label}</button>)}
      </div>

      {/* OVERVIEW */}
      {tab==='overview' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Recommended for You</h3>
            <div style={{display:'flex',flexDirection:'column',gap:'0.75rem'}}>
              {auctions.slice(0,3).map(a=>(
                <div key={a.id} style={{display:'flex',alignItems:'center',gap:'0.75rem',padding:'0.75rem',border:'1px solid var(--border-color)',borderRadius:10}}>
                  <div style={{width:48,height:48,borderRadius:8,overflow:'hidden',flexShrink:0,position:'relative'}}>
                    <ItemImage id={a.id} category={a.category} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:600,fontSize:'0.85rem',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{a.title}</div>
                    <div style={{fontSize:'0.75rem',color:'var(--cyan)',fontFamily:'var(--font-display)',fontWeight:700}}>${a.currentBid.toLocaleString()}</div>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={()=>onBid(a)}>Bid</button>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Recent Notifications</h3>
            {notifications.slice(0,4).map(n=>(
              <div key={n.id} style={{display:'flex',gap:'0.75rem',padding:'0.65rem 0',borderBottom:'1px solid var(--border-color)',alignItems:'flex-start'}}>
                <div style={{width:8,height:8,borderRadius:'50%',background:n.type==='outbid'?'#ff5252':n.type==='won'?'#00ff88':n.type==='payment'?'#ab47bc':'#ff9800',flexShrink:0,marginTop:5}}/>
                <div style={{flex:1}}>
                  <div style={{fontSize:'0.82rem',marginBottom:'0.15rem',opacity:n.read?0.6:1}}>{n.msg}</div>
                  <div style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MY BIDS */}
      {tab==='mybids' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>Active Bids</h3>
          {userBids.length===0 ? (
            <div className="empty-state">
              <p>No active bids yet. Browse live auctions to start bidding!</p>
              <button className="btn btn-primary btn-sm" style={{marginTop:'1rem'}} onClick={onBack}>Browse Auctions</button>
            </div>
          ) : (
            <div style={{display:'flex',flexDirection:'column',gap:'0.85rem'}}>
              {userBids.map((b,i)=>{
                const live = auctions.find(a=>a.id===b.id)
                const isLeading = live && live.currentBid===b.yourBid
                return (
                  <div key={i} className="dash-bid-item">
                    <div className="dash-bid-img" style={{position:'relative'}}>
                      <ItemImage id={b.id} category={b.category} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                    </div>
                    <div className="dash-bid-info">
                      <h4>{b.title}</h4>
                      <p style={{fontSize:'0.78rem',color:'var(--text-secondary)'}}>{live?`Current: $${live.currentBid.toLocaleString()}`:'Auction ended'}</p>
                    </div>
                    <div className="dash-bid-meta">
                      <span className="dash-bid-amount font-cyan">${b.yourBid.toLocaleString()}</span>
                      <span className={`dash-bid-status ${isLeading?'status-won':'status-active'}`}>{isLeading?'Leading':'Outbid'}</span>
                    </div>
                    {!isLeading && live && <button className="btn btn-primary btn-sm" onClick={()=>onBid(live)}>Re-Bid</button>}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* WON ITEMS */}
      {tab==='won' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>Items Won</h3>
          <div style={{display:'flex',flexDirection:'column',gap:'0.85rem'}}>
            {wonItems.map((w,i)=>(
              <div key={i} className="dash-bid-item">
                <div className="dash-bid-img" style={{position:'relative'}}>
                  <div className={`mock-bg-${w.category}`} style={{position:'absolute',inset:0}}/>
                </div>
                <div className="dash-bid-info">
                  <h4>{w.title}</h4>
                  <p style={{fontSize:'0.78rem',color:'var(--text-secondary)'}}>Shipped · Tracking: PB-{Math.random().toString(36).substr(2,8).toUpperCase()}</p>
                </div>
                <div className="dash-bid-meta">
                  <span className="dash-bid-amount font-cyan">${(w.winAmount||0).toLocaleString()}</span>
                  <span className="dash-bid-status status-won">Won 🏆</span>
                </div>
                <button className="btn btn-secondary-outline btn-sm">Track</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WATCHLIST */}
      {tab==='watchlist' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>Watchlist</h3>
          {watchlist.length===0 ? (
            <div className="empty-state"><p>No items in watchlist. Click the heart icon on any auction to watch it.</p></div>
          ) : (
            <div className="auctions-grid">
              {watchlist.map(a=><AuctionCard key={a.id} auction={a} onBid={onBid}/>)}
            </div>
          )}
        </div>
      )}

      {/* WALLET */}
      {tab==='wallet' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>
          <div className="glass-panel" style={{padding:'1.75rem'}}>
            <h3 style={{marginBottom:'1.25rem'}}>Wallet Balance</h3>
            <div style={{background:'linear-gradient(135deg,rgba(0,229,255,0.1),rgba(13,75,145,0.2))',border:'1px solid var(--border-color)',borderRadius:16,padding:'1.5rem',marginBottom:'1.25rem',textAlign:'center'}}>
              <div style={{fontSize:'0.75rem',color:'var(--text-muted)',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:'0.5rem'}}>Available Balance</div>
              <div style={{fontFamily:'var(--font-display)',fontSize:'2.5rem',fontWeight:800,color:'var(--cyan)'}}>${wallet.toLocaleString('en-US',{minimumFractionDigits:2})}</div>
            </div>
            <div style={{display:'flex',gap:'0.75rem',marginBottom:'1.25rem'}}>
              <button className="btn btn-primary" style={{flex:1}} onClick={()=>setWallet(w=>w+5000)}>+ Add $5,000</button>
              <button className="btn btn-secondary-outline" style={{flex:1}}>Withdraw</button>
            </div>
            <div style={{fontSize:'0.8rem',color:'var(--text-muted)',background:'rgba(0,229,255,0.04)',border:'1px solid var(--border-color)',borderRadius:10,padding:'0.85rem'}}>
              💡 5% of each bid amount is held as a deposit and refunded if you are outbid.
            </div>
          </div>
          <div className="glass-panel" style={{padding:'1.75rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Transaction History</h3>
            {[
              { desc:'Bid deposit – Porsche 911', amount:-7125, date:'Today', type:'debit' },
              { desc:'Refund – Outbid on Sony TV', amount:+210, date:'Yesterday', type:'credit' },
              { desc:'Won – Vintage Omega Speedmaster', amount:-18500, date:'May 19', type:'debit' },
              { desc:'Deposit added', amount:+20000, date:'May 18', type:'credit' },
              { desc:'Bid deposit – Ferrari Roma', amount:-10900, date:'May 17', type:'debit' },
            ].map((t,i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0.7rem 0',borderBottom:'1px solid var(--border-color)'}}>
                <div>
                  <div style={{fontSize:'0.85rem',fontWeight:500}}>{t.desc}</div>
                  <div style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{t.date}</div>
                </div>
                <div style={{fontFamily:'var(--font-display)',fontWeight:700,color:t.type==='credit'?'#00ff88':'#ff5252'}}>
                  {t.type==='credit'?'+':''}{t.amount.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {tab==='notifications' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>Notifications & Alerts</h3>
          <div style={{display:'flex',flexDirection:'column',gap:'0.75rem'}}>
            {notifications.map(n=>(
              <div key={n.id} style={{display:'flex',gap:'1rem',padding:'1rem',border:`1px solid ${n.read?'var(--border-color)':'rgba(0,229,255,0.2)'}`,borderRadius:12,background:n.read?'transparent':'rgba(0,229,255,0.03)',alignItems:'flex-start'}}>
                <div style={{fontSize:'1.3rem',flexShrink:0,marginTop:2}}>{n.type==='outbid'?'⚠️':n.type==='won'?'🏆':n.type==='payment'?'💳':'🔔'}</div>
                <div style={{flex:1}}>
                  <p style={{margin:'0 0 0.3rem',fontSize:'0.88rem',fontWeight:n.read?400:600}}>{n.msg}</p>
                  <span style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{n.time}</span>
                </div>
                {!n.read && <div style={{width:8,height:8,borderRadius:'50%',background:'var(--cyan)',flexShrink:0,marginTop:6}}/>}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────────
   ███████╗███████╗██╗     ██╗     ███████╗██████╗ 
   ██╔════╝██╔════╝██║     ██║     ██╔════╝██╔══██╗
   ███████╗█████╗  ██║     ██║     █████╗  ██████╔╝
   ╚════██║██╔══╝  ██║     ██║     ██╔══╝  ██╔══██╗
   ███████║███████╗███████╗███████╗███████╗██║  ██║
   ╚══════╝╚══════╝╚══════╝╚══════╝╚══════╝╚═╝  ╚═╝
   ─────────────────────────────────────────────── */
function SellerDashboard({ auctions, setAuctions, listedItems, onCreateListing, onBack }) {
  const [tab, setTab] = useState('overview')
  const myListings = auctions.filter(a=>a.seller==='SpeedDealer'||a.seller==='You'||listedItems.find(l=>l.id===a.id))
  const completedSales = [
    { id:301, title:'BMW M4 Competition 2021', buyer:'CarEnthusiast', soldFor:68500, fee:1712, net:66788, date:'May 15' },
    { id:302, title:'Vintage Panerai Luminor 1950', buyer:'WatchCollector', soldFor:12000, fee:300, net:11700, date:'May 10' },
  ]
  const totalEarnings = completedSales.reduce((s,sale)=>s+sale.net,0)
  const totalSales = completedSales.length
  const activeBids = myListings.reduce((s,a)=>s+a.totalBids,0)
  const pendingPayouts = completedSales.reduce((s,sale)=>s+sale.net,0)

  const TABS = [
    { id:'overview', label:'📊 Overview' },
    { id:'listings', label:'🏷️ My Listings' },
    { id:'create', label:'➕ New Listing' },
    { id:'sales', label:'💰 Sales History' },
    { id:'analytics', label:'📈 Analytics' },
    { id:'payouts', label:'💳 Payouts' },
  ]

  return (
    <section className="view-section active">
      {/* Seller Header */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'1.5rem',flexWrap:'wrap',gap:'1rem'}}>
        <div style={{display:'flex',alignItems:'center',gap:'1rem'}}>
          <div style={{width:56,height:56,borderRadius:'50%',background:'linear-gradient(135deg,#ff9800,#ff6b35)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.3rem',fontWeight:800,color:'#fff',flexShrink:0}}>SD</div>
          <div>
            <div style={{display:'flex',alignItems:'center',gap:'0.5rem',marginBottom:'0.2rem'}}>
              <h2 style={{margin:0,fontSize:'1.3rem'}}>SpeedDealer</h2>
              <div style={{background:'rgba(255,152,0,0.15)',color:'#ff9800',borderRadius:6,padding:'0.15rem 0.5rem',fontSize:'0.72rem',fontWeight:700}}>VERIFIED SELLER ✓</div>
            </div>
            <p style={{color:'var(--text-secondary)',fontSize:'0.85rem',margin:0}}>speeddealer@primebid.com · 4.9★ · 52 sales</p>
          </div>
        </div>
        <div style={{display:'flex',gap:'0.75rem'}}>
          <button className="btn btn-primary" onClick={()=>setTab('create')}>+ List New Item</button>
          <button className="btn btn-secondary-outline btn-sm" onClick={onBack}>← Back</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'1rem',marginBottom:'1.5rem'}}>
        {[
          { label:'Total Earnings', value:`$${totalEarnings.toLocaleString()}`, color:'#00ff88', icon:'💰' },
          { label:'Active Listings', value:myListings.length, color:'var(--cyan)', icon:'🏷️' },
          { label:'Total Bids on Items', value:activeBids, color:'#ff9800', icon:'🔨' },
          { label:'Completed Sales', value:totalSales, color:'#ab47bc', icon:'✅' },
          { label:'Pending Payouts', value:`$${pendingPayouts.toLocaleString()}`, color:'#ff9800', icon:'⏳' },
          { label:'Seller Rating', value:'4.9 ★', color:'#ffc107', icon:'⭐' },
        ].map((s,i)=>(
          <div key={i} className="glass-panel" style={{padding:'1rem 1.25rem',textAlign:'center'}}>
            <div style={{fontSize:'1.4rem',marginBottom:'0.4rem'}}>{s.icon}</div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'1.25rem',fontWeight:800,color:s.color}}>{s.value}</div>
            <div style={{fontSize:'0.72rem',color:'var(--text-muted)',marginTop:'0.2rem'}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tab-selectors">
        {TABS.map(t=><button key={t.id} className={`dash-tab${tab===t.id?' active':''}`} onClick={()=>setTab(t.id)}>{t.label}</button>)}
      </div>

      {/* OVERVIEW */}
      {tab==='overview' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Active Listings Performance</h3>
            <div style={{display:'flex',flexDirection:'column',gap:'0.75rem'}}>
              {myListings.slice(0,3).map(a=>(
                <div key={a.id} style={{display:'flex',alignItems:'center',gap:'0.75rem',padding:'0.75rem',border:'1px solid var(--border-color)',borderRadius:10}}>
                  <div style={{width:48,height:48,borderRadius:8,overflow:'hidden',flexShrink:0,position:'relative'}}>
                    <ItemImage id={a.id} category={a.category} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:600,fontSize:'0.85rem',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{a.title}</div>
                    <div style={{fontSize:'0.75rem',color:'var(--text-muted)'}}>{a.totalBids} bids</div>
                  </div>
                  <div style={{textAlign:'right',flexShrink:0}}>
                    <div style={{fontFamily:'var(--font-display)',fontWeight:700,color:'var(--cyan)',fontSize:'0.9rem'}}>${a.currentBid.toLocaleString()}</div>
                    <CardTimer init={a.timeLeft}/>
                  </div>
                </div>
              ))}
              {myListings.length===0 && <div className="empty-state"><p>No active listings. Create your first listing!</p></div>}
            </div>
          </div>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Recent Sales</h3>
            {completedSales.map(s=>(
              <div key={s.id} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0.75rem 0',borderBottom:'1px solid var(--border-color)'}}>
                <div>
                  <div style={{fontWeight:600,fontSize:'0.85rem'}}>{s.title}</div>
                  <div style={{fontSize:'0.75rem',color:'var(--text-secondary)'}}>Buyer: {s.buyer} · {s.date}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontFamily:'var(--font-display)',fontWeight:700,color:'#00ff88',fontSize:'0.95rem'}}>+${s.net.toLocaleString()}</div>
                  <div style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>after 2.5% fee</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MY LISTINGS */}
      {tab==='listings' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
            <h3>My Active Listings</h3>
            <button className="btn btn-primary btn-sm" onClick={()=>setTab('create')}>+ New Listing</button>
          </div>
          {myListings.length===0 ? (
            <div className="empty-state"><p>No active listings. Create your first listing!</p></div>
          ) : (
            <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
              {myListings.map(a=>(
                <div key={a.id} style={{display:'flex',alignItems:'center',gap:'1rem',padding:'1rem',border:'1px solid var(--border-color)',borderRadius:12,background:'rgba(0,229,255,0.02)'}}>
                  <div style={{width:64,height:64,borderRadius:10,overflow:'hidden',flexShrink:0,position:'relative'}}>
                    <ItemImage id={a.id} category={a.category} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:700,marginBottom:'0.2rem'}}>{a.title}</div>
                    <div style={{display:'flex',gap:'1rem',fontSize:'0.78rem',color:'var(--text-secondary)',flexWrap:'wrap'}}>
                      <span>Start: ${a.startBid.toLocaleString()}</span>
                      <span>Current: <span style={{color:'var(--cyan)',fontWeight:600}}>${a.currentBid.toLocaleString()}</span></span>
                      <span>{a.totalBids} bids</span>
                    </div>
                  </div>
                  <div style={{textAlign:'right',flexShrink:0}}>
                    <CardTimer init={a.timeLeft}/>
                    <div style={{display:'flex',gap:'0.5rem',marginTop:'0.5rem'}}>
                      <button className="btn btn-sm" style={{background:'rgba(0,229,255,0.08)',color:'var(--cyan)',border:'1px solid var(--border-hover)'}}>Edit</button>
                      <button className="btn btn-sm" style={{background:'rgba(255,82,82,0.1)',color:'#ff5252',border:'1px solid rgba(255,82,82,0.25)'}} onClick={()=>setAuctions(p=>p.filter(x=>x.id!==a.id))}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CREATE LISTING INLINE */}
      {tab==='create' && (
        <div className="glass-panel" style={{padding:'1.75rem',maxWidth:700}}>
          <h3 style={{marginBottom:'0.4rem'}}>List a New Item</h3>
          <p style={{color:'var(--text-secondary)',fontSize:'0.88rem',marginBottom:'1.5rem'}}>Fill in details to launch your auction on PrimeBid. Items go live after admin approval.</p>
          <SellerCreateForm onSubmit={(item)=>{
            setAuctions(p=>[item,...p])
            setTab('listings')
          }}/>
        </div>
      )}

      {/* SALES HISTORY */}
      {tab==='sales' && (
        <div className="glass-panel" style={{padding:'1.5rem'}}>
          <h3 style={{marginBottom:'1rem'}}>Completed Sales</h3>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'0.85rem'}}>
            <thead><tr style={{borderBottom:'1px solid var(--border-color)',textAlign:'left'}}>
              {['Item','Buyer','Sold For','Platform Fee','Net Earnings','Date'].map(h=><th key={h} style={{padding:'0.6rem 0.75rem',color:'var(--text-muted)',fontWeight:600,fontSize:'0.72rem',textTransform:'uppercase'}}>{h}</th>)}
            </tr></thead>
            <tbody>
              {completedSales.map(s=>(
                <tr key={s.id} style={{borderBottom:'1px solid var(--border-color)'}}>
                  <td style={{padding:'0.75rem',fontWeight:600}}>{s.title}</td>
                  <td style={{padding:'0.75rem',color:'var(--cyan)'}}>{s.buyer}</td>
                  <td style={{padding:'0.75rem',fontFamily:'var(--font-display)',fontWeight:700}}>${s.soldFor.toLocaleString()}</td>
                  <td style={{padding:'0.75rem',color:'#ff5252'}}>-${s.fee.toLocaleString()}</td>
                  <td style={{padding:'0.75rem',fontFamily:'var(--font-display)',fontWeight:700,color:'#00ff88'}}>+${s.net.toLocaleString()}</td>
                  <td style={{padding:'0.75rem',color:'var(--text-muted)'}}>{s.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ANALYTICS */}
      {tab==='analytics' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Views per Listing</h3>
            {myListings.slice(0,4).concat(completedSales.map(s=>({...s,title:s.title,id:s.id}))).slice(0,5).map((item,i)=>{
              const views = [342,218,567,145,289][i]||100
              return (
                <div key={item.id||i} style={{marginBottom:'0.85rem'}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.8rem',marginBottom:'0.25rem'}}>
                    <span style={{maxWidth:200,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{item.title}</span>
                    <span style={{color:'var(--cyan)',fontWeight:600}}>{views} views</span>
                  </div>
                  <div style={{background:'var(--border-color)',borderRadius:4,height:8}}>
                    <div style={{width:`${(views/567)*100}%`,height:'100%',background:'linear-gradient(90deg,var(--cyan),var(--blue-mid))',borderRadius:4}}/>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="glass-panel" style={{padding:'1.5rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Bid Activity This Week</h3>
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>{
              const v = [5,3,8,12,7,15,11][i]
              return (
                <div key={d} style={{display:'flex',alignItems:'center',gap:'0.75rem',marginBottom:'0.6rem'}}>
                  <span style={{fontSize:'0.78rem',color:'var(--text-muted)',width:28}}>{d}</span>
                  <div style={{flex:1,background:'var(--border-color)',borderRadius:4,height:10}}>
                    <div style={{width:`${(v/15)*100}%`,height:'100%',background:'linear-gradient(90deg,#ff9800,#ff6b35)',borderRadius:4}}/>
                  </div>
                  <span style={{fontSize:'0.78rem',color:'var(--text-secondary)',width:16}}>{v}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* PAYOUTS */}
      {tab==='payouts' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>
          <div className="glass-panel" style={{padding:'1.75rem'}}>
            <h3 style={{marginBottom:'1.25rem'}}>Payout Summary</h3>
            <div style={{background:'linear-gradient(135deg,rgba(255,152,0,0.1),rgba(255,107,53,0.08))',border:'1px solid rgba(255,152,0,0.2)',borderRadius:16,padding:'1.5rem',marginBottom:'1.25rem',textAlign:'center'}}>
              <div style={{fontSize:'0.75rem',color:'var(--text-muted)',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:'0.5rem'}}>Available for Payout</div>
              <div style={{fontFamily:'var(--font-display)',fontSize:'2.2rem',fontWeight:800,color:'#00ff88'}}>${pendingPayouts.toLocaleString()}</div>
            </div>
            <button className="btn btn-primary w-100" style={{marginBottom:'0.75rem',background:'linear-gradient(135deg,#ff9800,#ff6b35)'}}>Request Payout</button>
            <button className="btn btn-secondary-outline w-100">Add Bank Account</button>
          </div>
          <div className="glass-panel" style={{padding:'1.75rem'}}>
            <h3 style={{marginBottom:'1rem'}}>Payout History</h3>
            {[{date:'May 1',amount:24500,status:'completed'},{date:'Apr 15',amount:18000,status:'completed'},{date:'Apr 1',amount:31200,status:'completed'}].map((p,i)=>(
              <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.75rem 0',borderBottom:'1px solid var(--border-color)'}}>
                <div><div style={{fontWeight:600}}>Payout</div><div style={{fontSize:'0.75rem',color:'var(--text-muted)'}}>{p.date}</div></div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontFamily:'var(--font-display)',fontWeight:700,color:'#00ff88'}}>${p.amount.toLocaleString()}</div>
                  <span style={{background:'rgba(0,255,136,0.1)',color:'#00ff88',borderRadius:6,padding:'0.1rem 0.5rem',fontSize:'0.72rem'}}>{p.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

/* ─── SELLER CREATE FORM ─────────────────────────────────────────── */
function SellerCreateForm({ onSubmit }) {
  const [form, setForm] = useState({ title:'', category:'vintage', description:'', startBid:'', buyNow:'', duration:24 })
  const set = (k,v) => setForm(p=>({...p,[k]:v}))
  const submit = (e) => {
    e.preventDefault()
    onSubmit({ id:Date.now(), title:form.title, category:form.category, description:form.description, startBid:parseFloat(form.startBid), currentBid:parseFloat(form.startBid), increment:Math.round(parseFloat(form.startBid)*0.05), totalBids:0, timeLeft:form.duration*3600, seller:'SpeedDealer', sellerVerified:true, bids:[] })
  }
  return (
    <form style={{display:'flex',flexDirection:'column',gap:'1.1rem'}} onSubmit={submit}>
      <div style={{display:'flex',gap:'0.85rem',flexWrap:'wrap'}}>
        <div className="form-group" style={{flex:1}}><label>Item Title</label><input type="text" placeholder="e.g. Vintage Leather Jacket" value={form.title} onChange={e=>set('title',e.target.value)} required/></div>
        <div className="form-group"><label>Category</label><select value={form.category} onChange={e=>set('category',e.target.value)}><option value="cars">Cars</option><option value="paintings">Paintings</option><option value="electronics">Electronics</option><option value="vintage">Vintage</option></select></div>
      </div>
      <div className="form-group"><label>Description</label><textarea rows={3} value={form.description} onChange={e=>set('description',e.target.value)} required/></div>
      <div style={{display:'flex',gap:'0.85rem',flexWrap:'wrap'}}>
        <div className="form-group"><label>Starting Bid ($)</label><input type="number" min="1" value={form.startBid} onChange={e=>set('startBid',e.target.value)} required/></div>
        <div className="form-group"><label>Buy Now ($)</label><input type="number" min="1" value={form.buyNow} onChange={e=>set('buyNow',e.target.value)}/></div>
        <div className="form-group"><label>Duration (hrs)</label><input type="number" min="1" max="168" value={form.duration} onChange={e=>set('duration',e.target.value)} required/></div>
      </div>
      <div style={{display:'flex',gap:'0.75rem',justifyContent:'flex-end'}}>
        <button type="submit" className="btn btn-primary">Launch Auction →</button>
      </div>
    </form>
  )
}

/* ─── HEADER ─────────────────────────────────────────────────────── */
function Header({ theme, setTheme, activeView, setActiveView, wallet, onLogin, onRegister, onListItem, searchQuery, setSearchQuery, role, setRole }) {
  const NAV = [
    { id:'home', label:'Home' },
    { id:'auctions', label:'Live Auctions' },
    { id:'mybids', label:'My Bids' },
    { id:'upcoming', label:'Upcoming' },
  ]
  return (
    <header className="main-header">
      <div className="header-container">
        <Logo onClick={()=>setActiveView('home')}/>
        <nav className="nav-links">
          {NAV.map(n=>(
            <button key={n.id} className={`nav-btn${activeView===n.id?' active':''}`} onClick={()=>setActiveView(n.id)}>{n.label}</button>
          ))}
        </nav>
        <div className="header-actions">
          <div className="search-bar-container">
            <input type="text" placeholder="Search auctions..." className="header-search-input" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)}/>
            <button className="search-icon-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
          </div>
          <div className="wallet-display">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
            <span>${wallet.toLocaleString('en-US',{minimumFractionDigits:2})}</span>
          </div>
          {/* Role switcher */}
          <select value={role} onChange={e=>setRole(e.target.value)} style={{background:'var(--input-bg)',border:'1px solid var(--border-color)',borderRadius:8,color:'var(--text-primary)',padding:'0.4rem 0.6rem',fontSize:'0.82rem',cursor:'pointer',outline:'none'}}>
            <option value="user">👤 User</option>
            <option value="seller">🏪 Seller</option>
            <option value="admin">🔐 Admin</option>
          </select>
          <div className="auth-buttons">
            <button className="btn btn-secondary-outline" onClick={onLogin}>Login</button>
            <button className="btn btn-primary" onClick={onRegister}>Register</button>
          </div>
          <button className="theme-toggle" onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}>
            {theme==='dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

/* ─── FOOTER ─────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-left"><Logo/><p className="footer-copy">© 2025 PrimeBid. All rights reserved.</p></div>
        <div className="footer-center">
          {['About','Help Center','Terms','Privacy','Sellers'].map((l,i)=>(
            <React.Fragment key={l}><a href="#" className="footer-link">{l}</a>{i<4&&<span className="footer-dot"/>}</React.Fragment>
          ))}
        </div>
        <div className="footer-right">
          <span className="social-label">Follow us</span>
          <div className="social-icons">
            {['T','G','F'].map(s=><button key={s} className="social-icon-btn" style={{fontSize:'0.85rem',fontWeight:700}}>{s}</button>)}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─── MAIN APP ───────────────────────────────────────────────────── */
export default function App() {
  const [theme, setTheme] = useState('dark')
  const [activeView, setActiveView] = useState('home')
  const [auctions, setAuctions] = useState(AUCTION_DATA)
  const [wallet, setWallet] = useState(12500)
  const [searchQuery, setSearchQuery] = useState('')
  const [role, setRole] = useState('user') // 'user' | 'seller' | 'admin'

  const [bidModalAuction, setBidModalAuction] = useState(null)
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)
  const [showCreateListing, setShowCreateListing] = useState(false)
  const [toast, setToast] = useState(null)
  const [userBids, setUserBids] = useState([])
  const [wonItems] = useState([{ id:99, title:'Vintage Omega Speedmaster 1975', category:'vintage', winAmount:18500 }])
  const [listedItems, setListedItems] = useState([])

  useEffect(()=>{ document.body.className = theme==='dark'?'dark-theme':'light-theme' },[theme])

  const showToast = (msg, type='success') => setToast({ msg, type })

  const handlePlaceBid = (auctionId, amount) => {
    setAuctions(prev=>prev.map(a=>a.id===auctionId?{...a,currentBid:amount,totalBids:a.totalBids+1,bids:[{user:'You',amount,time:'just now'},...a.bids]}:a))
    setWallet(w=>w-amount*0.05)
    const auction = auctions.find(a=>a.id===auctionId)
    if (auction) {
      setUserBids(prev=>{
        const ex=prev.find(b=>b.id===auctionId)
        if(ex) return prev.map(b=>b.id===auctionId?{...b,yourBid:amount}:b)
        return [...prev,{id:auctionId,title:auction.title,category:auction.category,yourBid:amount}]
      })
    }
    showToast(`Bid of $${amount.toLocaleString()} placed successfully!`)
    setBidModalAuction(null)
  }

  const handleCreateListing = (item) => {
    setAuctions(p=>[item,...p])
    setListedItems(p=>[...p,item])
    showToast(`"${item.title}" is now live on PrimeBid!`)
  }

  // Dashboard mode
  if (role==='admin') {
    return (
      <>
        <Header theme={theme} setTheme={setTheme} activeView={activeView} setActiveView={setActiveView} wallet={wallet} onLogin={()=>setShowLogin(true)} onRegister={()=>setShowRegister(true)} onListItem={()=>setShowCreateListing(true)} searchQuery={searchQuery} setSearchQuery={setSearchQuery} role={role} setRole={setRole}/>
        <main className="main-content">
          <AdminDashboard auctions={auctions} setAuctions={setAuctions} onBack={()=>setRole('user')}/>
        </main>
        <Footer/>
        {toast && <Toast message={toast.msg} type={toast.type} onClose={()=>setToast(null)}/>}
      </>
    )
  }

  if (role==='seller') {
    return (
      <>
        <Header theme={theme} setTheme={setTheme} activeView={activeView} setActiveView={setActiveView} wallet={wallet} onLogin={()=>setShowLogin(true)} onRegister={()=>setShowRegister(true)} onListItem={()=>setShowCreateListing(true)} searchQuery={searchQuery} setSearchQuery={setSearchQuery} role={role} setRole={setRole}/>
        <main className="main-content">
          <SellerDashboard auctions={auctions} setAuctions={setAuctions} listedItems={listedItems} onCreateListing={handleCreateListing} onBack={()=>setRole('user')}/>
        </main>
        <Footer/>
        {toast && <Toast message={toast.msg} type={toast.type} onClose={()=>setToast(null)}/>}
      </>
    )
  }

  // User (default) view
  return (
    <>
      <Header theme={theme} setTheme={setTheme} activeView={activeView} setActiveView={setActiveView} wallet={wallet} onLogin={()=>setShowLogin(true)} onRegister={()=>setShowRegister(true)} onListItem={()=>setShowCreateListing(true)} searchQuery={searchQuery} setSearchQuery={setSearchQuery} role={role} setRole={setRole}/>
      <main className="main-content">
        {activeView==='home' && <HomeView onCheckAuctions={()=>setActiveView('auctions')} onListItem={()=>setShowCreateListing(true)} onBidFeatured={()=>setActiveView('auctions')}/>}
        {activeView==='auctions' && <AuctionsView auctions={auctions} onBid={setBidModalAuction} searchQuery={searchQuery}/>}
        {activeView==='mybids' && <UserDashboard wallet={wallet} setWallet={setWallet} userBids={userBids} wonItems={wonItems} auctions={auctions} onBid={setBidModalAuction} onBack={()=>setActiveView('home')}/>}
        {activeView==='upcoming' && <UpcomingView items={UPCOMING_DATA} onRemind={()=>showToast("Reminder set! We'll notify you when bidding opens.")}/>}
      </main>
      <Footer/>
      {bidModalAuction && <BidModal auction={bidModalAuction} wallet={wallet} onClose={()=>setBidModalAuction(null)} onPlaceBid={handlePlaceBid}/>}
      {showLogin && <LoginModal onClose={()=>setShowLogin(false)} onSwitchRegister={()=>{setShowLogin(false);setShowRegister(true)}} onSuccess={()=>showToast('Welcome back to PrimeBid!')}/>}
      {showRegister && <RegisterModal onClose={()=>setShowRegister(false)} onSwitchLogin={()=>{setShowRegister(false);setShowLogin(true)}}/>}
      {showCreateListing && <CreateListingModal onClose={()=>setShowCreateListing(false)} onSubmit={handleCreateListing}/>}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={()=>setToast(null)}/>}
    </>
  )
}
