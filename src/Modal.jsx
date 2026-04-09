import { useRef, useEffect } from "react";


export default function Modal({ isOpen, onClose, children, theme }) {
  const ref = useRef();
  useEffect(() => {
    if (!isOpen) return;
    const h = e => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return (
    <div style={{
      position:"fixed", inset:0,
      background:"rgba(0,0,0,0.65)", backdropFilter:"blur(10px)",
      display:"flex", alignItems:"center", justifyContent:"center",
      zIndex:1000, padding:16, animation:"fadeIn .2s ease",
    }}>
      <div ref={ref} style={{
        background:"var(--modal-bg)", borderRadius:22, padding:32,
        width:"100%", maxWidth:460,
        border:"1px solid var(--border)",
        boxShadow:`0 32px 80px rgba(0,0,0,.5), 0 0 0 1px ${theme.accent}22`,
        animation:"modalPop .3s cubic-bezier(.16,1,.3,1)",
        position:"relative", overflow:"hidden",
      }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,${theme.accent},${theme.accent}55,transparent)` }} />
        {children}
      </div>
    </div>
  );
}
