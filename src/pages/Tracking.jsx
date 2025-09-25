import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import MockMap from '../components/MockMap'
import { ORDERS } from '../data/mockOrders'

export default function Tracking(){
  const [selected, setSelected] = useState(ORDERS[0])
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Header onLogout={()=>{localStorage.removeItem('auth');window.location='/'}}/>
        <h2>GPS Tracking (Simulated)</h2>
        <div style={{display:'grid',gridTemplateColumns:'320px 1fr',gap:12,alignItems:'start'}}>
          <div>
            <div className="card">
              <h4>Shipments</h4>
              {ORDERS.map(o=>(
                <div key={o.id} style={{padding:8, cursor:'pointer'}} onClick={()=>setSelected(o)}>
                  <strong>{o.id}</strong>
                  <div className="small">{o.product} • {o.status}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="card">
              <h4>Live map</h4>
              <MockMap path={selected.coords} />
              <div style={{marginTop:8}}>
                <div className="small">Shipment: <strong>{selected.id}</strong></div>
                <div className="small">Status: <strong>{selected.status}</strong></div>
              </div>
            </div>
            <div className="card" style={{marginTop:12}}>
              <h4>Tracking history</h4>
              <ol>
                <li>Dispatched from {selected.from}</li>
                <li>Reached hub</li>
                <li>Out for delivery</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
