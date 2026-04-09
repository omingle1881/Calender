import { useState } from "react";
import { COLORS } from "./constants";


export default function EventForm({ dateKey, event, onSave, onCancel, onDelete, theme }) {
  const isEdit = !!event;
  const [title, setTitle] = useState(event?.title || "");
  const [time, setTime] = useState(event?.time || "");
  const [desc, setDesc] = useState(event?.desc || "");
  const [color, setColor] = useState(event?.color || theme.accent);

  const inp = {
    width:"100%", padding:"10px 14px", borderRadius:10,
    border:"1px solid var(--border)", background:"var(--input-bg)",
    color:"var(--text)", fontSize:14, fontFamily:"inherit",
    outline:"none", boxSizing:"border-box", marginBottom:14,
    transition:"border-color .2s, box-shadow .2s",
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22 }}>
        <div>
          <div style={{ fontSize:10, color:theme.accent, fontWeight:700, letterSpacing:1.2, marginBottom:3 }}>
            {isEdit ? "EDIT EVENT" : "NEW EVENT"}
          </div>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:"var(--text)", fontWeight:700 }}>{dateKey}</div>
        </div>
        <button onClick={onCancel} style={{
          background:"var(--cell-bg)", border:"1px solid var(--border)", color:"var(--muted)",
          width:32, height:32, borderRadius:"50%", cursor:"pointer", fontSize:16,
          display:"flex", alignItems:"center", justifyContent:"center", transition:"all .15s",
        }}>×</button>
      </div>

      <input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="Event title..." style={inp}
        onFocus={e => { e.target.style.borderColor=theme.accent; e.target.style.boxShadow=`0 0 0 3px ${theme.accent}22`; }}
        onBlur={e => { e.target.style.borderColor="var(--border)"; e.target.style.boxShadow="none"; }}
        onKeyDown={e => e.key==="Enter" && title.trim() && onSave({title:title.trim(),time,desc,color})}
      />
      <input type="time" value={time} onChange={e => setTime(e.target.value)} style={inp}
        onFocus={e => { e.target.style.borderColor=theme.accent; }}
        onBlur={e => { e.target.style.borderColor="var(--border)"; }}
      />
      <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description (optional)..." rows={3}
        style={{...inp, resize:"vertical"}}
        onFocus={e => { e.target.style.borderColor=theme.accent; e.target.style.boxShadow=`0 0 0 3px ${theme.accent}22`; }}
        onBlur={e => { e.target.style.borderColor="var(--border)"; e.target.style.boxShadow="none"; }}
      />

      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:10, fontWeight:700, color:"var(--muted)", letterSpacing:1, marginBottom:8 }}>PICK A COLOR</div>
        <div style={{ display:"flex", gap:10 }}>
          {COLORS.map(c => (
            <button key={c} onClick={() => setColor(c)} style={{
              width:28, height:28, borderRadius:"50%", background:c,
              border: color===c ? "3px solid var(--text)" : "3px solid transparent",
              cursor:"pointer", transition:"all .15s",
              transform: color===c ? "scale(1.25)" : "scale(1)",
              boxShadow: color===c ? `0 0 12px ${c}99` : "none",
            }} />
          ))}
        </div>
      </div>

      <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
        {isEdit && (
          <button onClick={onDelete} style={{
            marginRight:"auto", background:"rgba(244,63,94,0.1)", border:"1px solid rgba(244,63,94,0.35)",
            color:"#f43f5e", borderRadius:10, padding:"9px 16px", cursor:"pointer", fontSize:13, fontFamily:"inherit",
            transition:"background .15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background="rgba(244,63,94,0.2)"}
            onMouseLeave={e => e.currentTarget.style.background="rgba(244,63,94,0.1)"}
          >Delete</button>
        )}
        <button onClick={onCancel} style={{
          background:"none", border:"1px solid var(--border)", color:"var(--muted)",
          borderRadius:10, padding:"9px 16px", cursor:"pointer", fontSize:13, fontFamily:"inherit",
        }}>Cancel</button>
        <button
          onClick={() => title.trim() && onSave({title:title.trim(),time,desc,color})}
          disabled={!title.trim()}
          style={{
            background: title.trim() ? `linear-gradient(135deg,${theme.accent},${theme.accent}bb)` : "var(--border)",
            color:"#fff", border:"none", borderRadius:10, padding:"9px 24px",
            cursor: title.trim() ? "pointer" : "default",
            fontSize:13, fontFamily:"inherit", fontWeight:700,
            boxShadow: title.trim() ? `0 4px 16px ${theme.accent}55` : "none",
            transition:"all .2s",
          }}
          onMouseEnter={e => { if (title.trim()) e.currentTarget.style.transform="translateY(-2px)"; }}
          onMouseLeave={e => e.currentTarget.style.transform="none"}
        >{isEdit ? "Save Changes" : "Add Event ✦"}</button>
      </div>
    </div>
  );
}
