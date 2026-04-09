import { useState } from "react";
import { MONTH_THEMES, DAYS_SHORT } from "./constants";
import { toDateKey, todayKey, getDaysInMonth, getFirstDay, formatTime } from "./utils";
import { useEvents, useDarkMode } from "./hooks";
import OrbBackground from "./OrbBackground";
import Particles from "./Particles";
import MonthHero from "./MonthHero";
import DayCell from "./DayCell";
import Modal from "./Modal";
import EventForm from "./EventForm";
import MiniCal from "./MiniCal";
import SeasonWidget from "./SeasonWidget";


export default function InteractiveCalendar() {
  const [dark, toggleDark] = useDarkMode();
  const [viewYear, setViewYear] = useState(() => new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(() => new Date().getMonth());
  const [viewMode, setViewMode] = useState("month");
  const [selectedKey, setSelectedKey] = useState(todayKey());
  const [modal, setModal] = useState(null);
  const [animDir, setAnimDir] = useState("Right");
  const [gridKey, setGridKey] = useState(0);
  const [particles, setParticles] = useState(null);
  const { events, addEvent, editEvent, deleteEvent } = useEvents();

  const theme = MONTH_THEMES[viewMonth];

  const changeMonth = dir => {
    setAnimDir(dir > 0 ? "Right" : "Left");
    setGridKey(k => k+1);
    setViewMonth(m => {
      if (dir>0 && m===11) { setViewYear(y=>y+1); return 0; }
      if (dir<0 && m===0) { setViewYear(y=>y-1); return 11; }
      return m+dir;
    });
  };

  const goToday = () => {
    const n = new Date();
    setAnimDir("Right"); setGridKey(k=>k+1);
    setViewYear(n.getFullYear()); setViewMonth(n.getMonth());
    setSelectedKey(todayKey());
  };

  const handleSelectDate = (dk, e) => {
    setSelectedKey(dk);
    if (e) {
      const r = e.currentTarget.getBoundingClientRect();
      setParticles({ x:r.left+r.width/2, y:r.top+r.height/2, color:theme.accent });
      setTimeout(() => setParticles(null), 700);
    }
    setModal({ dateKey:dk });
  };

  const handleEventClick = (dk, ev) => setModal({ dateKey:dk, event:ev });

  const handleSave = ({ title, time, desc, color }) => {
    if (modal.event) editEvent(modal.dateKey, modal.event.id, { title,time,desc,color });
    else addEvent(modal.dateKey, { title,time,desc,color });
    setModal(null);
  };


  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDay(viewYear, viewMonth);
  const prevDays = getDaysInMonth(viewYear, viewMonth===0?11:viewMonth-1);
  const cells = [];
  for (let i=firstDay-1; i>=0; i--) {
    const d=prevDays-i, m=viewMonth===0?11:viewMonth-1, y=viewMonth===0?viewYear-1:viewYear;
    cells.push({day:d, dateKey:toDateKey(y,m,d), isOtherMonth:true});
  }
  for (let d=1; d<=daysInMonth; d++) cells.push({day:d, dateKey:toDateKey(viewYear,viewMonth,d), isOtherMonth:false});
  while (cells.length < 42) {
    const d=cells.length-firstDay-daysInMonth+1;
    const m=viewMonth===11?0:viewMonth+1, y=viewMonth===11?viewYear+1:viewYear;
    cells.push({day:d, dateKey:toDateKey(y,m,d), isOtherMonth:true});
  }


  const weekCells = (() => {
    const sel = selectedKey || todayKey();
    const [sy,sm,sd] = sel.split("-").map(Number);
    const base = new Date(sy,sm-1,sd);
    const dow = base.getDay();
    return Array.from({length:7},(_,i) => {
      const d = new Date(base); d.setDate(base.getDate()-dow+i);
      return {day:d.getDate(), dateKey:toDateKey(d.getFullYear(),d.getMonth(),d.getDate()), isOtherMonth:false};
    });
  })();

  const gridCells = viewMode==="week" ? weekCells : cells;

  const upcoming = Object.entries(events)
    .filter(([k]) => k >= todayKey())
    .sort(([a],[b]) => a.localeCompare(b))
    .slice(0,5)
    .flatMap(([k,evs]) => evs.map(ev => ({...ev, dateKey:k})));

  const totalEvents = Object.values(events).flat().length;

  const cssVars = dark ? {
    "--bg":"#080b12", "--sidebar-bg":"#0d1117", "--cell-bg":"#111827",
    "--cell-hover":"#1a2233", "--modal-bg":"#0d1117", "--input-bg":"#080b12",
    "--text":"#e2e8f0", "--muted":"#64748b", "--border":"rgba(255,255,255,0.07)",
    "--header-bg":"#0d1117",
  } : {
    "--bg":"#eef2f7", "--sidebar-bg":"#fff", "--cell-bg":"#fff",
    "--cell-hover":"#f5f8ff", "--modal-bg":"#fff", "--input-bg":"#f8fafc",
    "--text":"#1e293b", "--muted":"#94a3b8", "--border":"rgba(0,0,0,0.07)",
    "--header-bg":"#fff",
  };

  return (
    <div style={{ ...cssVars, minHeight:"100vh", background:"var(--bg)", fontFamily:"'DM Sans',system-ui,sans-serif", color:"var(--text)", position:"relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        @keyframes fadeIn      { from{opacity:0}to{opacity:1} }
        @keyframes modalPop    { from{opacity:0;transform:scale(.93) translateY(14px)}to{opacity:1;transform:none} }
        @keyframes cellReveal  { from{opacity:0;transform:scale(.9) translateY(4px)}to{opacity:1;transform:none} }
        @keyframes heroSlideRight { from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none} }
        @keyframes heroSlideLeft  { from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none} }
        @keyframes orbFloat    { 0%,100%{transform:translateY(0)scale(1)}50%{transform:translateY(-35px)scale(1.06)} }
        @keyframes spinOrbit   { from{transform:rotate(0)}to{transform:rotate(360deg)} }
        @keyframes shimmer     { 0%,100%{opacity:.3;transform:scaleX(.4)}50%{opacity:1;transform:scaleX(1)} }
        @keyframes pulseRing   { 0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.03)} }
        @keyframes particle    { 0%{opacity:1;transform:translate(0,0)scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy))scale(0)} }
        @keyframes sidebarIn   { from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none} }

        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px;height:4px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px;}
        input[type=time]::-webkit-calendar-picker-indicator{filter:${dark?"invert(1)":"none"};}
        textarea,input,button{font-family:inherit;}

        @media(max-width:700px){
          .cal-layout{grid-template-columns:1fr!important;}
          .cal-sidebar{display:none!important;}
        }
      `}</style>

      <OrbBackground theme={theme} />
      {particles && <Particles origin={particles} color={particles.color} onDone={() => setParticles(null)} />}

      <div className="cal-layout" style={{ display:"grid", gridTemplateColumns:"280px 1fr", minHeight:"100vh", position:"relative", zIndex:1 }}>

        {/* ── Sidebar ── */}
        <aside className="cal-sidebar" style={{
          background: dark ? "rgba(13,17,23,0.96)" : "rgba(255,255,255,0.96)",
          backdropFilter:"blur(24px)",
          borderRight:"1px solid var(--border)",
          padding:"24px 18px", display:"flex", flexDirection:"column", gap:18,
          overflowY:"auto", animation:"sidebarIn .4s ease",
          position:"sticky", top:0, height:"100vh",
        }}>
        
          <div style={{ display:"flex", alignItems:"center", gap:10, paddingBottom:4 }}>
            <div style={{
              width:38, height:38, borderRadius:10,
              background:`linear-gradient(135deg,${theme.accent},${theme.accent}99)`,
              display:"flex", alignItems:"center", justifyContent:"center",
              boxShadow:`0 4px 16px ${theme.accent}55`, transition:"all .4s", flexShrink:0,
            }}>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="3" width="14" height="12" rx="2" stroke="#fff" strokeWidth="1.5"/>
                <path d="M5 1v4M11 1v4M1 7h14" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="5" cy="11" r="1" fill="#fff"/>
                <circle cx="8" cy="11" r="1" fill="#fff"/>
                <circle cx="11" cy="11" r="1" fill="#fff"/>
              </svg>
            </div>
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700 }}>Calender</div>
            </div>
          </div>

          {/* New Event */}
          <button
            onClick={() => setModal({ dateKey: selectedKey || todayKey() })}
            style={{
              background:`linear-gradient(135deg,${theme.accent},${theme.accent}cc)`,
              color:"#fff", border:"none", borderRadius:12,
              padding:"12px 0", fontSize:14, fontWeight:700, cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center", gap:6,
              boxShadow:`0 4px 20px ${theme.accent}44`, transition:"all .22s",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow=`0 8px 28px ${theme.accent}55`; }}
            onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow=`0 4px 20px ${theme.accent}44`; }}
          >
            <span style={{fontSize:20,lineHeight:1,fontWeight:300}}>+</span> New Event
          </button>

          <SeasonWidget theme={theme} month={viewMonth} />

          {/* Stats */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {[
              { label:"Total Events", val:totalEvents },
              { label:"This Month", val:Object.entries(events).filter(([k])=>k.startsWith(`${viewYear}-${String(viewMonth+1).padStart(2,"0")}`)).reduce((a,[,v])=>a+v.length,0) },
            ].map(s => (
              <div key={s.label} style={{
                background:`${theme.accent}12`, border:`1px solid ${theme.accent}25`,
                borderRadius:10, padding:"10px 12px", textAlign:"center",
              }}>
                <div style={{ fontSize:22, fontWeight:700, color:theme.accent }}>{s.val}</div>
                <div style={{ fontSize:9, color:"var(--muted)", fontWeight:600, letterSpacing:.5, marginTop:1 }}>{s.label.toUpperCase()}</div>
              </div>
            ))}
          </div>

          {/* Mini Cal */}
          <div>
            <div style={{ fontSize:10, fontWeight:700, color:"var(--muted)", letterSpacing:1.2, marginBottom:10 }}>MINI CALENDAR</div>
            <MiniCal year={viewYear} month={viewMonth} selectedKey={selectedKey} events={events} theme={theme}
              onDateSelect={dk => {
                setSelectedKey(dk);
                const [y,m] = dk.split("-");
                setViewYear(+y); setViewMonth(+m-1);
              }}
            />
          </div>

          {/* Upcoming */}
          <div style={{ flex:1 }}>
            <div style={{ fontSize:10, fontWeight:700, color:"var(--muted)", letterSpacing:1.2, marginBottom:10 }}>UPCOMING</div>
            {upcoming.length === 0
              ? <div style={{ fontSize:12, color:"var(--muted)", fontStyle:"italic" }}>No upcoming events</div>
              : upcoming.map((ev, i) => (
                <div key={ev.id}
                  onClick={() => handleEventClick(ev.dateKey, ev)}
                  style={{
                    display:"flex", alignItems:"center", gap:10, padding:"8px 0",
                    borderBottom:"1px solid var(--border)", cursor:"pointer",
                    transition:"opacity .15s",
                    animation:"sidebarIn .3s ease both", animationDelay:`${i*.06}s`,
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity=".65"}
                  onMouseLeave={e => e.currentTarget.style.opacity="1"}
                >
                  <div style={{ width:4, minHeight:28, borderRadius:2, background:ev.color, flexShrink:0 }} />
                  <div style={{ flex:1, overflow:"hidden" }}>
                    <div style={{ fontSize:12, fontWeight:600, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{ev.title}</div>
                    <div style={{ fontSize:10, color:"var(--muted)" }}>{ev.dateKey}{ev.time ? " · "+formatTime(ev.time):""}</div>
                  </div>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:ev.color, flexShrink:0 }} />
                </div>
              ))
            }
          </div>

          {/* Theme */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:8, borderTop:"1px solid var(--border)" }}>
            <span style={{ fontSize:12, color:"var(--muted)" }}>Theme</span>
            <button onClick={toggleDark} style={{
              background:`${theme.accent}1a`, border:`1px solid ${theme.accent}40`,
              borderRadius:20, padding:"5px 14px", fontSize:12, cursor:"pointer",
              color:theme.accent, fontWeight:600, transition:"all .2s",
            }}
              onMouseEnter={e => e.currentTarget.style.background=`${theme.accent}30`}
              onMouseLeave={e => e.currentTarget.style.background=`${theme.accent}1a`}
            >{dark ? "☀️ Light" : "🌙 Dark"}</button>
          </div>
        </aside>

        {/* ── Main ── */}
        <main style={{ display:"flex", flexDirection:"column", overflow:"hidden", minHeight:"100vh" }}>
          <MonthHero theme={theme} month={viewMonth} year={viewYear} onPrev={() => changeMonth(-1)} onNext={() => changeMonth(1)} animDir={animDir} />

          {/* Controls */}
          <div style={{
            background: dark ? "rgba(13,17,23,0.95)" : "rgba(255,255,255,0.95)",
            backdropFilter:"blur(20px)",
            borderBottom:"1px solid var(--border)",
            padding:"10px 20px",
            display:"flex", alignItems:"center", gap:10, flexWrap:"wrap",
          }}>
            <button onClick={goToday} style={{
              background:`${theme.accent}1a`, border:`1px solid ${theme.accent}40`,
              borderRadius:8, padding:"6px 16px", fontSize:13, fontWeight:600,
              color:theme.accent, cursor:"pointer", transition:"all .2s",
            }}
              onMouseEnter={e => e.currentTarget.style.background=`${theme.accent}30`}
              onMouseLeave={e => e.currentTarget.style.background=`${theme.accent}1a`}
            >Today</button>
            <div style={{ flex:1 }} />
            <div style={{ fontSize:12, color:"var(--muted)" }}>{totalEvents} event{totalEvents!==1?"s":""}</div>
            <div style={{ display:"flex", background:"var(--cell-bg)", border:"1px solid var(--border)", borderRadius:10, padding:3, gap:3 }}>
              {["month","week"].map(m => (
                <button key={m} onClick={() => setViewMode(m)} style={{
                  padding:"5px 14px", borderRadius:8, fontSize:12, fontWeight:600,
                  background: viewMode===m ? `linear-gradient(135deg,${theme.accent},${theme.accent}bb)` : "transparent",
                  color: viewMode===m ? "#fff" : "var(--muted)",
                  border:"none", cursor:"pointer", transition:"all .2s",
                  boxShadow: viewMode===m ? `0 2px 8px ${theme.accent}44` : "none",
                  textTransform:"capitalize",
                }}>{m}</button>
              ))}
            </div>
          </div>

          {/* Day labels */}
          <div style={{
            display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4,
            padding:"8px 16px 4px",
            background: dark ? "rgba(8,11,18,0.6)" : "rgba(238,242,247,0.8)",
          }}>
            {DAYS_SHORT.map((d,i) => (
              <div key={d} style={{
                textAlign:"center", fontSize:11, fontWeight:700,
                color: i===0||i===6 ? theme.accent : "var(--muted)",
                letterSpacing:.5, padding:"4px 0",
              }}>{d}</div>
            ))}
          </div>

         
          <div key={gridKey} style={{
            display:"grid", gridTemplateColumns:"repeat(7,1fr)",
            gap:4, padding:"4px 16px 16px", flex:1, overflowY:"auto",
            gridTemplateRows: viewMode==="week" ? "1fr" : "repeat(6,1fr)",
          }}>
            {gridCells.map((cell, i) => (
              <DayCell
                key={cell.dateKey+i}
                day={cell.day}
                dateKey={cell.dateKey}
                isToday={cell.dateKey === todayKey()}
                isSelected={cell.dateKey === selectedKey}
                isOtherMonth={cell.isOtherMonth}
                events={events[cell.dateKey] || []}
                onSelect={handleSelectDate}
                onEventClick={ev => handleEventClick(cell.dateKey, ev)}
                onEventDelete={deleteEvent}
                theme={theme}
                animIdx={i}
              />
            ))}
          </div>
        </main>
      </div>

      {/* Modal */}
      <Modal isOpen={!!modal} onClose={() => setModal(null)} theme={theme}>
        {modal && (
          <EventForm
            dateKey={modal.dateKey}
            event={modal.event || null}
            theme={theme}
            onSave={handleSave}
            onCancel={() => setModal(null)}
            onDelete={() => { if (modal.event) deleteEvent(modal.dateKey, modal.event.id); setModal(null); }}
          />
        )}
      </Modal>
    </div>
  );
}
