import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    // Provided login credentials (hard-coded)
    if(email === 'admin@transport.com' && password === '12345'){
      localStorage.setItem('auth','true')
      localStorage.setItem('userEmail', email)
      navigate('/dashboard')
    } else {
      alert('Invalid email or password. Try admin@transport.com / 12345')
    }
  }

  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh',padding:16}}>
      <div style={{width:420}}>
        <div className="card">
          <h2>TransportSys - Login</h2>
          <p className="small">Use credentials: <strong>admin@transport.com</strong> / <strong>12345</strong></p>
          <form onSubmit={handleLogin}>
            <div style={{margin:'8px 0'}}><input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
            <div style={{margin:'8px 0'}}><input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
            <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}><button className="btn" type="submit">Login</button></div>
          </form>
        </div>
        <div style={{marginTop:12}}>
          <div className="small">Features included: Create shipment, Orders, GPS tracking (simulated), Returns workflow, Payment simulation, Profile.</div>
        </div>
      </div>
    </div>
  )
}
