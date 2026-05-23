import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (role && user.role !== role) {
    const destination = user.role === 'seller' ? '/seller' : user.role === 'buyer' ? '/buyer' : '/admin'
    return <Navigate to={destination} replace />
  }

  return children
}
