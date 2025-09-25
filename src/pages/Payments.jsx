import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function Payments(){
  const [card,setCard] = useState({name:'',number:'',exp:'',cvv:''})
  const [history,setHistory] = useState([
    {id:'PAY-3001',amount:499,method:'Card',status:'Success'},
    {id:'PAY-3002',amount:120,method:'UPI',status:'Success'}
  ])
  const submit = (e)=>{
    e.preventDefault()
    if(!card.name||!card.number) return alert('fill details')
    setHistory(prev=>[{id:'PAY-'+(3000+prev.length+1),amount:Math.floor(Math.random()*900)+50,method:'Card',status:'Success'},...prev])
    alert('Payment simulated: success')
    setCard({name:'',number:'',exp:'',cvv:''})
  }
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Header onLogout={()=>{localStorage.removeItem('auth');window.location='/'}}/>
        <h2>Payments</h2>
        <div style={{display:'grid',gridTemplateColumns:'420px 1fr',gap:12}}>
          <div>
            <div className="card">
              <h4>Simulate Payment</h4>
              <form onSubmit={submit}>
                <div style={{margin:'8px 0'}}><input className="input" placeholder="Name on card" value={card.name} onChange={e=>setCard({...card,name:e.target.value})} /></div>
                <div style={{margin:'8px 0'}}><input className="input" placeholder="Card number" value={card.number} onChange={e=>setCard({...card,number:e.target.value})} /></div>
                <div style={{display:'flex',gap:8}}>
                  <input className="input" placeholder="MM/YY" value={card.exp} onChange={e=>setCard({...card,exp:e.target.value})} />
                  <input className="input" placeholder="CVV" value={card.cvv} onChange={e=>setCard({...card,cvv:e.target.value})} />
                </div>
                <div style={{display:'flex',justifyContent:'flex-end',marginTop:8}}><button className="btn" type="submit">Pay</button></div>
              </form>
            </div>
          </div>
          <div>
            <div className="card">
              <h4>Payment History</h4>
              {history.map(h=>(
                <div key={h.id} style={{padding:8,borderBottom:'1px solid #f1f5f9'}}>
                  <strong>{h.id}</strong>
                  <div className="small">{h.method} • ₹{h.amount}</div>
                  <div className="small">Status: {h.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
