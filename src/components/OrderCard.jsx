import React from 'react'
export default function OrderCard({order}) {
  return (
    <div className="card" style={{marginBottom:10}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <strong>{order.id}</strong>
          <div className="small">{order.product}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="small">Status</div>
          <div>{order.status}</div>
        </div>
      </div>
    </div>
  )
}
