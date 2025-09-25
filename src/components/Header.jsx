import React from 'react'
export default function Header({onLogout}) {
  return (
    <div className="header">
      <div>
        <strong>TransportSys</strong>
        <div className="small">Manage shipments, tracking & payments</div>
      </div>
      <div>
        <button className="btn" onClick={onLogout}>Logout</button>
      </div>
    </div>
  )
}
