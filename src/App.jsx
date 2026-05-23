import React, { useState } from 'react'
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Header from './components/Header'
import Footer from './components/Footer'
import HomeView from './components/HomeView'
import UpcomingView from './components/UpcomingView'
import RoleLoginPage from './components/RoleLoginPage'
import Toast from './components/Toast'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Public/Home'
import AuctionsPage from './pages/Public/AuctionsPage'
import AuctionDetails from './pages/Public/AuctionDetails'
import RegisterPage from './pages/Public/RegisterPage'
import ForgotPassword from './pages/Public/ForgotPassword'
import BuyerDashboard from './pages/Buyer/BuyerDashboard'
import SellerDashboard from './pages/Seller/SellerDashboard'
import AdminDashboard from './pages/Admin/AdminDashboard'
import { UPCOMING_DATA } from './data/auctionData'

export default function App() {
  const { user, darkMode, toggleDarkMode, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [toast, setToast] = useState(null)

  const wallet = user?.wallet || 0

  const pathToView = (pathname) => {
    if (pathname === '/') return 'home'
    if (pathname.startsWith('/auctions')) return 'auctions'
    if (pathname.startsWith('/buyer') || pathname.startsWith('/seller') || pathname.startsWith('/admin') || pathname.startsWith('/mybids')) return 'mybids'
    if (pathname.startsWith('/upcoming')) return 'upcoming'
    return 'home'
  }

  const activeView = pathToView(location.pathname)

  const navigateToView = (id) => {
    switch (id) {
      case 'home': return navigate('/')
      case 'auctions': return navigate('/auctions')
      case 'mybids':
        if (!user) return navigate('/login')
        return navigate(user.role === 'buyer' ? '/buyer' : user.role === 'seller' ? '/seller' : '/admin')
      case 'upcoming': return navigate('/upcoming')
      default: return navigate('/')
    }
  }

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
  }

  return (
    <>
      <Header
        activeView={activeView}
        setActiveView={navigateToView}
        wallet={wallet}
        user={user}
        onLogin={() => navigate('/login')}
        onLogout={() => {
          logout()
          navigate('/')
        }}
        onRegister={() => navigate('/register')}
        onDashboard={() => navigate(user?.role === 'seller' ? '/seller' : user?.role === 'admin' ? '/admin' : '/buyer')}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onCheckAuctions={() => navigate('/auctions')} onListItem={() => navigate(user?.role === 'seller' ? '/seller' : '/login')} onBidFeatured={() => navigate('/auctions')} />} />
          <Route path="/auctions" element={<AuctionsPage />} />
          <Route path="/auction/:id" element={<AuctionDetails />} />
          <Route path="/login" element={<RoleLoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/buyer" element={<ProtectedRoute role="buyer"><BuyerDashboard /></ProtectedRoute>} />
          <Route path="/seller" element={<ProtectedRoute role="seller"><SellerDashboard /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route
            path="/mybids"
            element={
              <ProtectedRoute>
                {user?.role === 'seller' ? <SellerDashboard /> : user?.role === 'admin' ? <AdminDashboard /> : <BuyerDashboard />}
              </ProtectedRoute>
            }
          />
          <Route path="/upcoming" element={<UpcomingView items={UPCOMING_DATA} onRemind={() => showToast('Reminder set! We\'ll notify you when bidding opens.')} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      {toast && (
        <Toast
          message={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  )
}
