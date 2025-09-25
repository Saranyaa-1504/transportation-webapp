import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import FromSide from './pages/FromSide'
import ToSide from './pages/ToSide'
import Tracking from './pages/Tracking'
import Returns from './pages/Returns'
import Payments from './pages/Payments'
import Orders from './pages/Orders'
import ShipmentForm from './pages/ShipmentForm'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

function RequireAuth({ children }) {
  const authed = localStorage.getItem('auth') === 'true'
  return authed ? children : <Navigate to="/" replace />
}

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/dashboard" element={<RequireAuth><Dashboard/></RequireAuth>} />
      <Route path="/from" element={<RequireAuth><FromSide/></RequireAuth>} />
      <Route path="/to" element={<RequireAuth><ToSide/></RequireAuth>} />
      <Route path="/tracking" element={<RequireAuth><Tracking/></RequireAuth>} />
      <Route path="/returns" element={<RequireAuth><Returns/></RequireAuth>} />
      <Route path="/payments" element={<RequireAuth><Payments/></RequireAuth>} />
      <Route path="/orders" element={<RequireAuth><Orders/></RequireAuth>} />
      <Route path="/new-shipment" element={<RequireAuth><ShipmentForm/></RequireAuth>} />
      <Route path="/profile" element={<RequireAuth><Profile/></RequireAuth>} />
      <Route path="*" element={<NotFound/>} />
    </Routes>
  )
}
