import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import { ORDERS } from '../data/mockOrders'
import OrderCard from '../components/OrderCard'

export default function Orders(){
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Header onLogout={()=>{localStorage.removeItem('auth');window.location='/'}}/>
        <h2>Orders</h2>
        <div className="card">
          <h4>All Shipments</h4>
          {ORDERS.map(o=> <OrderCard key={o.id} order={o} />)}
        </div>
      </div>
    </div>
  )
}
