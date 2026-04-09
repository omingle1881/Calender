
export default function OrbBackground({ theme }) {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, overflow:"hidden" }}>
      {[
        { size:500, x:"5%",  y:"-5%", delay:0, dur:10 },
        { size:350, x:"70%", y:"10%", delay:3,  dur:14 },
        { size:280, x:"40%", y:"65%", delay:6,  dur:12 },
        { size:200, x:"88%", y:"75%", delay:1,  dur:16 },
        { size:160, x:"0%",  y:"80%", delay:4,  dur:11 },
      ].map((o, i) => (
        <div key={i} style={{
          position:"absolute", width:o.size, height:o.size,
          left:o.x, top:o.y, borderRadius:"50%",
          background:theme.accent,
          opacity:.06,
          filter:"blur(80px)",
          animation:`orbFloat ${o.dur}s ease-in-out infinite`,
          animationDelay:`${o.delay}s`,
        }} />
      ))}
    </div>
  );
}
