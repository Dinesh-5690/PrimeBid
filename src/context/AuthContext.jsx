import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { AUCTION_DATA } from '../data/auctionData'

const AuthContext = createContext(null)

const initialUsers = [
  {
    id: 1,
    name: 'Buyer One',
    email: 'buyer@primebid.com',
    password: 'buyer123',
    role: 'buyer',
    wallet: 12500,
    watchlist: [1, 2],
    bidHistory: [
      { auctionId: 1, amount: 140000, time: '5 min ago' },
      { auctionId: 2, amount: 28000, time: '12 min ago' },
    ],
    wonItems: [
      { id: 99, title: 'Vintage Omega Speedmaster 1975', amount: 18500, category: 'vintage' }
    ],
    favorites: [8],
    notifications: [
      { id: 1, message: 'Your bid was accepted for Porsche 911 Turbo S.', type: 'success', time: '2m ago' }
    ],
    verified: true,
  },
  {
    id: 2,
    name: 'Seller One',
    email: 'seller@primebid.com',
    password: 'seller123',
    role: 'seller',
    wallet: 8200,
    kycVerified: true,
    sellerName: 'PrimeSeller',
    auctionsCreated: [1, 5],
    orders: [
      { id: 301, title: 'Porsche 911 Turbo S', amount: 142500, status: 'Paid', shipping: 'Pending' }
    ],
    notifications: [
      { id: 21, message: 'New bid placed on Ferrari Roma Spider!', type: 'alert', time: '7m ago' }
    ],
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@primebid.com',
    password: 'admin123',
    role: 'admin',
    wallet: 0,
    notifications: [
      { id: 41, message: 'New seller registration pending verification.', type: 'info', time: '1h ago' }
    ],
  }
]

const storedUser = typeof window !== 'undefined' ? localStorage.getItem('primebid-user') : null
const fallbackUser = storedUser ? JSON.parse(storedUser) : null

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(initialUsers)
  const [user, setUser] = useState(fallbackUser)
  const [auctions, setAuctions] = useState(AUCTION_DATA)
  const [darkMode, setDarkMode] = useState(false)
  const [authMessage, setAuthMessage] = useState('')

  useEffect(() => {
    if (user) {
      localStorage.setItem('primebid-user', JSON.stringify(user))
    } else {
      localStorage.removeItem('primebid-user')
    }
  }, [user])

  useEffect(() => {
    document.body.className = darkMode ? 'dark-theme' : 'light-theme'
  }, [darkMode])

  const login = ({ email, password }) => {
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) {
      setAuthMessage('Invalid email or password.')
      return { success: false }
    }
    setUser(found)
    setAuthMessage('')
    return { success: true, user: found }
  }

  const register = ({ name, email, password, role, sellerName }) => {
    if (users.some(u => u.email === email)) {
      setAuthMessage('Email already registered.')
      return { success: false }
    }
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role,
      wallet: role === 'buyer' ? 8000 : 0,
      watchlist: [],
      bidHistory: [],
      wonItems: [],
      favorites: [],
      auctionsCreated: [],
      orders: [],
      notifications: [{ id: Date.now(), message: 'Welcome to PrimeBid!', type: 'success', time: 'Just now' }],
      verified: role === 'buyer',
      kycVerified: role === 'seller' ? false : undefined,
      sellerName: role === 'seller' ? sellerName || 'Prime Seller' : undefined,
    }
    setUsers(prev => [...prev, newUser])
    setUser(newUser)
    setAuthMessage('')
    return { success: true, user: newUser }
  }

  const logout = () => {
    setUser(null)
    setAuthMessage('')
  }

  const updateProfile = updates => {
    if (!user) return
    setUser(prev => ({ ...prev, ...updates }))
    setUsers(prev => prev.map(u => (u.id === user.id ? { ...u, ...updates } : u)))
  }

  const resetPassword = (email, newPassword) => {
    setUsers(prev => prev.map(u => u.email === email ? { ...u, password: newPassword } : u))
    if (user?.email === email) {
      setUser(prev => ({ ...prev, password: newPassword }))
    }
  }

  const placeBid = (auctionId, amount) => {
    if (!user) return
    const now = 'just now'
    setAuctions(prev => prev.map(a => a.id === auctionId ? {
      ...a,
      currentBid: amount,
      totalBids: a.totalBids + 1,
      bids: [{ user: user.name, amount, time: now }, ...a.bids]
    } : a))
    if (user.role === 'buyer') {
      setUser(prev => ({
        ...prev,
        wallet: Math.max(0, prev.wallet - amount * 0.05),
        bidHistory: [{ auctionId, amount, time: now }, ...prev.bidHistory],
        notifications: [{ id: Date.now(), message: `Bid of $${amount.toLocaleString()} placed on ${auctions.find(a => a.id === auctionId)?.title}.`, type: 'success', time: 'Just now' }, ...prev.notifications]
      }))
    }
  }

  const addAuction = auction => {
    const newAuction = {
      ...auction,
      id: Date.now(),
      sellerId: user?.id,
      sellerName: user?.sellerName || user?.name,
      totalBids: 0,
      bids: [],
      status: 'active',
      approved: false,
      pendingApproval: true,
    }
    setAuctions(prev => [newAuction, ...prev])
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, auctionsCreated: [...(u.auctionsCreated || []), newAuction.id] } : u))
  }

  const updateAuction = (auctionId, updates) => {
    setAuctions(prev => prev.map(a => a.id === auctionId ? { ...a, ...updates } : a))
  }

  const removeAuction = auctionId => {
    setAuctions(prev => prev.filter(a => a.id !== auctionId))
  }

  const approveAuction = auctionId => {
    setAuctions(prev => prev.map(a => a.id === auctionId ? { ...a, approved: true, pendingApproval: false } : a))
  }

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev)
  }

  const value = useMemo(() => ({
    users,
    user,
    auctions,
    darkMode,
    authMessage,
    login,
    register,
    logout,
    updateProfile,
    resetPassword,
    placeBid,
    addAuction,
    updateAuction,
    removeAuction,
    approveAuction,
    toggleDarkMode,
  }), [users, user, auctions, darkMode, authMessage])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
