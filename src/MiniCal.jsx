import { getDaysInMonth, getFirstDay, toDateKey, todayKey } from "./utils";


export default function MiniCal({ year, month, selectedKey, events, theme, onDateSelect }) {
  const days = getDaysInMonth(year, month);
  const first = getFirstDay(year, month);
  const cells = [...Array(first).fill(null), ...Array.from({length:days},(_,i)=>i+1)];
  const tk = todayKey();
  return (
    <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:1 }}>
      {["S","M","T","W","T","F","S"].map((d,i) => (
        <div key={i} style={{ textAlign:"center", fontSize:9, fontWeight:700, color:"var(--muted)", padding:"2px 0" }}>{d}</div>
      ))}
      {cells.map((d, i) => {
        const dk = d ? toDateKey(year, month, d) : null;
        const hasEv = dk && events[dk]?.length > 0;
        const isT = dk===tk, isSel = dk===selectedKey;
        return (
          <div key={i} onClick={() => d && onDateSelect(dk)} style={{
            textAlign:"center", fontSize:10, padding:"3px 1px", borderRadius:4,
            cursor: d ? "pointer" : "default",
            background: isSel ? theme.accent : isT ? `${theme.accent}28` : "transparent",
            color: isSel ? "#fff" : isT ? theme.accent : d ? "var(--text)" : "transparent",
            fontWeight: isT||isSel ? 700 : 400,
            position:"relative", transition:"all .15s",
          }}>
            {d || ""}
            {hasEv && !isSel && <span style={{
              position:"absolute", bottom:1, left:"50%", transform:"translateX(-50%)",
              width:3, height:3, borderRadius:"50%", background:theme.accent, display:"block",
            }} />}
          </div>
        );
      })}
    </div>
  );
}
