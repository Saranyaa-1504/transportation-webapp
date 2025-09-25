import React, { useEffect, useRef, useState } from 'react'

export default function MockMap({ path }) {
  // path: array of [xPercent, yPercent] points (0-100)
  const containerRef = useRef()
  const [pos, setPos] = useState(path && path[0] ? path[0] : [10,50])
  useEffect(()=> {
    if(!path || path.length<2) return
    let idx = 0
    const t = setInterval(()=>{
      idx = (idx+1) % path.length
      setPos(path[idx])
    }, 1500)
    return ()=> clearInterval(t)
  },[path])
  return (
    <div className="map-mock card" ref={containerRef} style={{position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',left:8,top:8,fontSize:12,color:'#374151'}}>Simulated GPS Map</div>
      <svg width="100%" height="100%" viewBox="0 0 100 60" preserveAspectRatio="none">
        <rect x="0" y="0" width="100" height="60" fill="transparent" />
        {path && <polyline fill="none" stroke="#60a5fa" strokeWidth="0.6" points={path.map(p=>p[0]+','+p[1]).join(' ')} />}
        <circle cx={pos[0]} cy={pos[1]} r="1.6" fill="crimson" />
      </svg>
    </div>
  )
}
