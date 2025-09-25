import React from 'react'
import { NavLink } from 'react-router-dom'
export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="nav-title">Navigation</div>
      <NavLink to="/dashboard" className="link">Dashboard</NavLink>
      <NavLink to="/new-shipment" className="link">Create Shipment</NavLink>
      <NavLink to="/orders" className="link">Orders</NavLink>
      <NavLink to="/tracking" className="link">GPS Tracking</NavLink>
      <NavLink to="/returns" className="link">Returns</NavLink>
      <NavLink to="/payments" className="link">Payments</NavLink>
      <NavLink to="/from" className="link">From (Sender)</NavLink>
      <NavLink to="/to" className="link">To (Receiver)</NavLink>
      <NavLink to="/profile" className="link">Profile</NavLink>
    </aside>
  )
}
