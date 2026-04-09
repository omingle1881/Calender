// ─── Season Widget ────────────────────────────────────────────────────────────
export default function SeasonWidget({ theme, month }) {
  const info = [
    {n:"Winter",t:"Cold & Crisp",i:"🌨️"},{n:"Winter",t:"Chilly Winds",i:"❄️"},
    {n:"Spring",t:"Fresh & Cool",i:"🌱"},{n:"Spring",t:"Warming Up",i:"🌸"},
    {n:"Spring",t:"Sunny Days",i:"🌷"},{n:"Summer",t:"Hot & Bright",i:"☀️"},
    {n:"Summer",t:"Peak Heat",i:"🏄"},{n:"Summer",t:"Warm Nights",i:"🌅"},
    {n:"Autumn",t:"Golden Days",i:"🍂"},{n:"Autumn",t:"Crisp Air",i:"🎃"},
    {n:"Autumn",t:"First Frost",i:"🍁"},{n:"Winter",t:"Festive Cold",i:"🎄"},
  ][month];
  return (
    <div style={{
      background:`linear-gradient(135deg,${theme.accent}1a,${theme.accent}08)`,
      border:`1px solid ${theme.accent}30`,
      borderRadius:12, padding:"10px 14px",
      display:"flex", alignItems:"center", gap:10,
    }}>
      <span style={{ fontSize:26 }}>{info.i}</span>
      <div>
        <div style={{ fontSize:12, fontWeight:700, color:theme.accent }}>{info.n}</div>
        <div style={{ fontSize:10, color:"var(--muted)" }}>{info.t}</div>
      </div>
    </div>
  );
}
