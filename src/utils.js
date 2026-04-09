// ─── Utils ────────────────────────────────────────────────────────────────────
export const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
export const getFirstDay = (y, m) => new Date(y, m, 1).getDay();
export const toDateKey = (y, m, d) => `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
export const todayKey = () => { const n = new Date(); return toDateKey(n.getFullYear(), n.getMonth(), n.getDate()); };
export const formatTime = t => { if (!t) return ""; const [h, m] = t.split(":"); const hr = +h; return `${hr%12||12}:${m} ${hr>=12?"PM":"AM"}`; };
export const uid = () => Math.random().toString(36).slice(2, 9);
export const loadStorage = () => { try { return JSON.parse(localStorage.getItem("cal_v2") || "{}"); } catch { return {}; } };
export const saveStorage = d => { try { localStorage.setItem("cal_v2", JSON.stringify(d)); } catch {} };
