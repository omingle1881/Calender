import { useEffect } from "react";


export default function Particles({ origin, color, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 700); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{ position:"fixed", left:origin.x, top:origin.y, pointerEvents:"none", zIndex:2000 }}>
      {Array.from({length:12}).map((_, i) => {
        const angle = (i/12)*360;
        const dist = 28 + Math.random()*28;
        return (
          <div key={i} style={{
            position:"absolute", width:7, height:7, borderRadius:"50%",
            background: i%2===0 ? color : "#fff",
            left:-3.5, top:-3.5,
            animation:"particle 0.6s ease-out forwards",
            animationDelay:`${i*0.025}s`,
            "--dx":`${Math.cos(angle*Math.PI/180)*dist}px`,
            "--dy":`${Math.sin(angle*Math.PI/180)*dist}px`,
          }} />
        );
      })}
    </div>
  );
}
