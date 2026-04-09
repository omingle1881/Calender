import { useState, useEffect } from "react";
import { MONTHS } from "./constants";


export default function MonthHero({ theme, month, year, onPrev, onNext, animDir }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [key, setKey] = useState(0);
  useEffect(() => { setImgLoaded(false); setKey(k => k+1); }, [month]);

  return (
    <div style={{ position:"relative", height:210, overflow:"hidden", flexShrink:0, background:theme.gradient }}>
      <img
        src={theme.img} alt="" onLoad={() => setImgLoaded(true)}
        style={{
          position:"absolute", inset:0, width:"100%", height:"100%",
          objectFit:"cover", objectPosition:"center 40%",
          opacity: imgLoaded ? 0.3 : 0, transition:"opacity 1.2s ease",
        }}
      />
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,rgba(0,0,0,0.05) 0%,rgba(0,0,0,0.65) 100%)" }} />

      {[60,110,170].map((s,i) => (
        <div key={i} style={{
          position:"absolute", width:s, height:s, borderRadius:"50%",
          border:`1px solid ${theme.accent}40`,
          right: -s/4, top: -s/4,
          animation:`spinOrbit ${14+i*5}s linear infinite`,
          animationDirection: i%2===0 ? "normal" : "reverse",
        }} />
      ))}

      {[{side:"left",label:"‹",fn:onPrev},{side:"right",label:"›",fn:onNext}].map(({side,label,fn}) => (
        <button key={side} onClick={fn} style={{
          position:"absolute", [side]:18, top:"50%", transform:"translateY(-50%)",
          width:44, height:44, borderRadius:"50%",
          background:"rgba(255,255,255,0.13)", backdropFilter:"blur(10px)",
          border:"1px solid rgba(255,255,255,0.25)", color:"#fff",
          cursor:"pointer", fontSize:22, display:"flex", alignItems:"center", justifyContent:"center",
          transition:"all .2s", zIndex:2, fontWeight:300,
        }}
          onMouseEnter={e => { e.currentTarget.style.background="rgba(255,255,255,0.28)"; e.currentTarget.style.transform="translateY(-50%) scale(1.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.13)"; e.currentTarget.style.transform="translateY(-50%)"; }}
        >{label}</button>
      ))}

      <div key={key} style={{
        position:"absolute", bottom:0, left:0, right:0,
        padding:"16px 24px 20px",
        animation:`heroSlide${animDir} .45s cubic-bezier(.16,1,.3,1) both`,
      }}>
        <div style={{ display:"flex", alignItems:"flex-end", gap:14 }}>
          <div>
            <div style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.65)", letterSpacing:3, textTransform:"uppercase", marginBottom:2 }}>{year}</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:44, fontWeight:700, color:"#fff", lineHeight:1, textShadow:"0 2px 24px rgba(0,0,0,.5)" }}>
              {MONTHS[month]}
            </div>
          </div>
          <div style={{ fontSize:38, marginBottom:4, filter:"drop-shadow(0 2px 8px rgba(0,0,0,.3))" }}>{theme.emoji}</div>
        </div>
      </div>

      <div style={{
        position:"absolute", bottom:0, left:0, right:0, height:3,
        background:`linear-gradient(90deg,transparent 0%,${theme.accent} 40%,${theme.accent} 60%,transparent 100%)`,
        animation:"shimmer 3.5s ease-in-out infinite",
      }} />
    </div>
  );
}
