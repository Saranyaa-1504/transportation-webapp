import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function Returns(){
  const [requests, setRequests] = useState([
    {id:'RET-2001',order:'SHP-1002',reason:'Damaged',status:'Requested'},
    {id:'RET-2002',order:'SHP-1003',reason:'Wrong item',status:'Approved'}
  ])
  const [orderId,setOrderId] = useState('')
  const [reason,setReason] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if(!orderId||!reason) return alert('fill both')
    setRequests(prev=>[{id:'RET-'+(2000+prev.length+1),order:orderId,reason,status:'Requested'},...prev])
    setOrderId('');setReason('')
  }
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Header onLogout={()=>{localStorage.removeItem('auth');window.location='/'}}/>
        <h2>Returns</h2>
        <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:12}}>
          <div>
            <div className="card">
              <h4>Request a return</h4>
              <form onSubmit={submit}>
                <div style={{margin:'8px 0'}}><input className="input" placeholder="Order ID (e.g. SHP-1002)" value={orderId} onChange={e=>setOrderId(e.target.value)} /></div>
                <div style={{margin:'8px 0'}}><input className="input" placeholder="Reason for return" value={reason} onChange={e=>setReason(e.target.value)} /></div>
                <div style={{display:'flex',justifyContent:'flex-end'}}><button className="btn" type="submit">Submit Return</button></div>
              </form>
            </div>
            <div className="card" style={{marginTop:12}}>
              <h4>Requests</h4>
              {requests.map(r=>(
                <div key={r.id} style={{padding:8,borderBottom:'1px solid #f1f5f9'}}>
                  <strong>{r.id}</strong>
                  <div className="small">{r.order} • {r.reason}</div>
                  <div>Status: {r.status}</div>
                </div>
              ))}
            </div>
          </div>
          <aside>
            <div className="card">
              <h4>Return Policy</h4>
              <div className="small">Returns accepted within 7 days. Simulated policy for the demo.</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
