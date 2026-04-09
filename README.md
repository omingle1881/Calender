# 📅 Calendo — Interactive Calendar
A beautiful, feature-rich calendar component built with **React + Vite**. Designed with smooth animations, per-month themes, and a polished UI that works seamlessly on both desktop and mobile.

---

## ✨ Features

| Feature                          | Details 
---------------------------------------------------------------------------------------------------------------
| 🗓️ Month & Week View             | Switch between full month grid and focused week view 
| ✏️ Event Management              | Add, edit, and delete events with title, time, description & color 
| 🌙 Dark / Light Mode             | Toggle themes — preference saved automatically 
| 🎨 12 Month Themes               | Unique hero image, gradient, and accent color per month 
| 💾 Local Persistence             | All events saved to `localStorage` — survives page refresh 
| 📱 Responsive Design             | Fully adapted for mobile, tablet, and desktop 
| ✨ Micro-animations              | Particle bursts, orb backgrounds, smooth transitions 
| 📆 Mini Calendar                 | Sidebar mini-cal for quick date navigation 
| 🌤️ Season Widget                 | Displays current season with contextual emoji 



---

## 🏗️ Project Structure

```
src/
├── InteractiveCalendar.jsx  # Root component & layout
├── DayCell.jsx              # Individual calendar day tile
├── MonthHero.jsx            # Hero banner with month image & navigation
├── Modal.jsx                # Overlay modal wrapper
├── EventForm.jsx            # Create / edit event form
├── MiniCal.jsx              # Compact sidebar calendar
├── SeasonWidget.jsx         # Season display widget
├── OrbBackground.jsx        # Animated background orbs
├── Particles.jsx            # Confetti burst on date select
├── constants.js             # Month themes, colors, static data
├── utils.js                 # Date helpers & localStorage utils
└── hooks.js                 # useEvents & useDarkMode hooks


---

## 🛠️ Built With

- ⚛️ React 18 — UI library
- ⚡ Vite — Lightning-fast build tool
- 💅 Inline Styles + CSS Variables — Zero external CSS dependencies
- 🗄️ localStorage — Client-side data persistence

---

## 📦 Build for Production

```bash
npm run build
```



---

## 🌐 Live Demo

👉 [View Live Demo](https://calender-wheat-xi.vercel.app/)

