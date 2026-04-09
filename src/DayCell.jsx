import { useState } from "react";
import { formatTime, todayKey } from "./utils";

// ─── Day Cell ─────────────────────────────────────────────────────────────────
export default function DayCell({ day, dateKey, isToday, isSelected, isOtherMonth, events=[], onSelect, onEventClick, onEventDelete, theme, animIdx }) {
  const [hov, setHov] = useState(false);
  const maxShow = 2;
  const overflow = events.length - maxShow;

  return (
    <div
      onClick={e => { if (!isOtherMonth) onSelect(dateKey, e); }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        minHeight:88, padding:"6px 7px", borderRadius:12,
        cursor: isOtherMonth ? "default" : "pointer",
        background: isSelected
          ? `linear-gradient(135deg,${theme.accent}30,${theme.accent}15)`
          : isToday ? `${theme.accent}15`
          : hov && !isOtherMonth ? "var(--cell-hover)"
          : "var(--cell-bg)",
        border: isSelected
          ? `1.5px solid ${theme.accent}77`
          : isToday ? `1.5px solid ${theme.accent}44`
          : `1px solid var(--border)`,
        opacity: isOtherMonth ? 0.28 : 1,
        transition:"all .22s cubic-bezier(.16,1,.3,1)",
        transform: hov && !isOtherMonth ? "translateY(-3px) scale(1.015)" : "scale(1)",
        boxShadow: isSelected ? `0 6px 22px ${theme.accent}30`
          : hov && !isOtherMonth ? "0 6px 18px rgba(0,0,0,.18)" : "none",
        position:"relative", overflow:"hidden",
        animation:"cellReveal .4s ease both",
        animationDelay:`${animIdx * 0.014}s`,
      }}
    >
      {isToday && (
        <div style={{
          position:"absolute", inset:0, borderRadius:11,
          border:`2px solid ${theme.accent}`,
          animation:"pulseRing 2.5s ease-in-out infinite",
          pointerEvents:"none",
        }} />
      )}

      {isSelected && (
        <div style={{
          position:"absolute", top:-10, right:-10, width:60, height:60,
          borderRadius:"50%", background:theme.accent,
          opacity:.18, filter:"blur(14px)", pointerEvents:"none",
        }} />
      )}

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:4 }}>
        <span style={{
          display:"inline-flex", alignItems:"center", justifyContent:"center",
          width:26, height:26, borderRadius:"50%",
          background: isToday ? theme.accent : "transparent",
          color: isToday ? "#fff" : isSelected ? theme.accent : "var(--text)",
          fontSize:12, fontWeight: isToday||isSelected ? 700 : 400,
          boxShadow: isToday ? `0 2px 10px ${theme.accent}66` : "none",
          transition:"all .2s",
          flexShrink:0,
        }}>{day}</span>
        {events.length > 0 && (
          <div style={{ display:"flex", gap:2, flexWrap:"wrap", justifyContent:"flex-end", maxWidth:30 }}>
            {events.slice(0,4).map(ev => (
              <div key={ev.id} style={{ width:5, height:5, borderRadius:"50%", background:ev.color, flexShrink:0 }} />
            ))}
          </div>
        )}
      </div>

      {events.slice(0, maxShow).map(ev => (
        <div key={ev.id}
          onClick={e => { e.stopPropagation(); onEventClick(ev); }}
          style={{
            display:"flex", alignItems:"center", gap:3,
            background:`${ev.color}1f`, borderLeft:`2.5px solid ${ev.color}`,
            borderRadius:"0 5px 5px 0", padding:"1.5px 5px", marginBottom:2,
            fontSize:10, fontWeight:600, color:ev.color,
            overflow:"hidden", cursor:"pointer",
            transition:"transform .15s, opacity .15s",
            whiteSpace:"nowrap", textOverflow:"ellipsis",
          }}
          onMouseEnter={e => { e.currentTarget.style.transform="translateX(2px)"; e.currentTarget.style.opacity=".75"; }}
          onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.opacity="1"; }}
          title={ev.title}
        >
          {ev.time && <span style={{opacity:.65, fontWeight:400, flexShrink:0}}>{formatTime(ev.time)} </span>}
          <span style={{overflow:"hidden",textOverflow:"ellipsis"}}>{ev.title}</span>
        </div>
      ))}
      {overflow > 0 && (
        <div style={{ fontSize:9, color:theme.accent, fontWeight:700, paddingLeft:5 }}>+{overflow} more</div>
      )}
    </div>
  );
}
