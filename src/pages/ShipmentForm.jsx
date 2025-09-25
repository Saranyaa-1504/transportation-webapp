import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function ShipmentForm(){
  const [form,setForm] = useState({product:'',from:'',to:'',weight:''})
  const navigate = useNavigate()
  const submit = (e)=>{
    e.preventDefault()
    if(!form.product||!form.from||!form.to) return alert('fill required')
    alert('Shipment created (simulated). You will be redirected to Orders.')
    navigate('/orders')
  }
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Header onLogout={()=>{localStorage.removeItem('auth');window.location='/'}}/>
        <h2>Create New Shipment</h2>
        <div className="card" style={{maxWidth:720}}>
          <form onSubmit={submit}>
            <div style={{margin:'8px 0'}}><input className="input" placeholder="Product description" value={form.product} onChange={e=>setForm({...form,product:e.target.value})} /></div>
            <div style={{margin:'8px 0',display:'flex',gap:8}}><input className="input" placeholder="From (address/city)" value={form.from} onChange={e=>setForm({...form,from:e.target.value})} /><input className="input" placeholder="To (address/city)" value={form.to} onChange={e=>setForm({...form,to:e.target.value})} /></div>
            <div style={{margin:'8px 0'}}><input className="input" placeholder="Weight (kg)" value={form.weight} onChange={e=>setForm({...form,weight:e.target.value})} /></div>
            <div style={{display:'flex',justifyContent:'flex-end'}}><button className="btn" type="submit">Create Shipment</button></div>
          </form>
        </div>
      </div>
    </div>
  )
}
