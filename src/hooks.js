import { useState, useCallback } from "react";
import { loadStorage, saveStorage, uid } from "./utils";


export function useEvents() {
  const [events, setEvents] = useState(loadStorage);
  const update = useCallback(fn => setEvents(prev => { const next = fn(prev); saveStorage(next); return next; }), []);
  return {
    events,
    addEvent: (dk, ev) => update(e => ({ ...e, [dk]: [...(e[dk]||[]), { ...ev, id: uid() }] })),
    editEvent: (dk, id, ev) => update(e => ({ ...e, [dk]: (e[dk]||[]).map(x => x.id===id ? {...x,...ev} : x) })),
    deleteEvent: (dk, id) => update(e => ({ ...e, [dk]: (e[dk]||[]).filter(x => x.id!==id) })),
  };
}

export function useDarkMode() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem("cal_dark2") !== "0"; } catch { return true; } });
  const toggle = () => setDark(d => { const n = !d; try { localStorage.setItem("cal_dark2", n?"1":"0"); } catch {} return n; });
  return [dark, toggle];
}
