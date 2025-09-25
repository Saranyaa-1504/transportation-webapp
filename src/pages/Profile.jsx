import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function Profile(){
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Header onLogout={()=>{localStorage.removeItem('auth');window.location='/'}}/>
        <h2>Profile</h2>
        <div className="card" style={{maxWidth:560}}>
          <h4>User</h4>
          <div><strong>{localStorage.getItem('userEmail')}</strong></div>
          <div className="small">Role: Admin (simulated)</div>
          <div style={{marginTop:12}}>
            <h4>Preferences</h4>
            <div className="small">Notifications: Enabled (simulated)</div>
          </div>
        </div>
      </div>
    </div>
  )
}
