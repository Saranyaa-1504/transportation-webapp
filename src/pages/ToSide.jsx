import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function ToSide(){
  const samples = [
    {name:'Bob',address:'58 Park St, Kolkata',contact:'+91 90000 33333'},
    {name:'Customer B',address:'12 Marine Drive, Mumbai',contact:'+91 90000 44444'}
  ]
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Header onLogout={()=>{localStorage.removeItem('auth');window.location='/'}}/>
        <h2>To (Receiver) Side</h2>
        <div className="card">
          <p className="small">View receiver addresses, delivery preferences and contact info.</p>
          <table style={{width:'100%',marginTop:8}}>
            <thead><tr><th>Name</th><th>Address</th><th>Contact</th></tr></thead>
            <tbody>
              {samples.map((s,i)=>(<tr key={i}><td>{s.name}</td><td>{s.address}</td><td>{s.contact}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
