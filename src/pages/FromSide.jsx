import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function FromSide(){
  const samples = [
    {name:'Alice',address:'123 MG Road, Bengaluru',contact:'+91 90000 11111'},
    {name:'Logistics Co',address:'Warehouse 5, Chennai',contact:'+91 90000 22222'}
  ]
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Header onLogout={()=>{localStorage.removeItem('auth');window.location='/'}}/>
        <h2>From (Sender) Side</h2>
        <div className="card">
          <p className="small">Add sender information and prepare shipments from this side.</p>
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
