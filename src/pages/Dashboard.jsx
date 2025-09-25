import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import { useNavigate } from 'react-router-dom'
import { ORDERS } from '../data/mockOrders'
import OrderCard from '../components/OrderCard'

export default function Dashboard(){
  const navigate = useNavigate()
  const handleLogout = ()=> {
    localStorage.removeItem('auth')
    localStorage.removeItem('userEmail')
    navigate('/')
  }
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="content">
        <Header onLogout={handleLogout}/>
        <h2 style={{margin:'12px 0'}}>Dashboard</h2>
        <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:16,alignItems:'start'}}>
          <div>
            <div className="card" style={{marginBottom:12}}>
              <h3>Quick actions</h3>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                <button className="btn" onClick={()=>navigate('/new-shipment')}>Create Shipment</button>
                <button className="btn" onClick={()=>navigate('/orders')}>View Orders</button>
                <button className="btn" onClick={()=>navigate('/tracking')}>Track Shipments</button>
              </div>
            </div>

            <div className="card">
              <h3>Recent Shipments</h3>
              <div style={{marginTop:8}}>
                {ORDERS.map(o=> <OrderCard key={o.id} order={o} />)}
              </div>
            </div>
          </div>

          <aside>
            <div className="card" style={{marginBottom:12}}>
              <h4>Account</h4>
              <div className="small">{localStorage.getItem('userEmail')}</div>
            </div>
            <div className="card">
              <h4>System</h4>
              <div className="small">Uptime: Simulated</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
