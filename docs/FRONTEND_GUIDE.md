# 🎨 Frontend Architecture & Developer Guide

The ConnectAlum frontend is built as a single-page application using **Vite** and **React 19**, styled with Vanilla CSS using Glassmorphism design primitives and FontAwesome icons.

---

## 📁 Directory Hierarchy

```
frontend/src/
├── assets/                  # Logos, banners, vector illustrations
├── components/
│   ├── Audio/               # Voice intro player (AudioPlayerCard.jsx)
│   ├── CTASection/          # Call-to-action banner sections
│   ├── Features/            # Feature highlights grid
│   ├── Footer/              # App footer component
│   ├── Hero/                # Landing page hero header
│   ├── MockSessions/        # BookMockSessionModal, ScorecardModal, SubmitScorecardModal
│   ├── Navbar/              # Role-aware responsive navigation bar (Navbars.jsx)
│   └── Referrals/           # RequestReferralModal
├── context/
│   └── StoreContext.jsx     # Centralized React Context state provider
├── pages/
│   ├── Alumni/              # Alumni Dashboard, Referrals Board, Mock Sessions
│   ├── Student/             # Student Dashboard, Mentors Directory, Referrals, Mocks
│   ├── Login/               # Unified Auth Page (SignIn / SignUp toggle)
│   └── Profile/             # Profile viewer & editor
├── App.jsx                  # Main application routing configuration
└── main.jsx                 # Application entry point
```

---

## ⚛️ Global State (`StoreContext.jsx`)

The frontend relies on `StoreContext` for cross-component state synchronization:

| Property | Type | Description |
| :--- | :--- | :--- |
| `url` | `string` | Base backend server URL (`http://localhost:4000`) |
| `token` | `string` | JWT session token stored in `localStorage` |
| `setToken` | `function` | Updates JWT token in state & `localStorage` |
| `user` | `object` | Current user profile object |
| `role` | `string` | Logged-in user role (`student` or `alumni`) |

---

## 🎨 Glassmorphism & UI Design System

The application design follows modern glassmorphism design tokens defined in custom CSS:

- **Color Palette**:
  - Primary Blue: `#2563eb` / `#1d4ed8`
  - Success Green: `#16a34a` / `#15803d`
  - Dark Glass: `rgba(15, 23, 42, 0.75)`
  - Surface Glass: `rgba(255, 255, 255, 0.85)` with `backdrop-filter: blur(12px)`
- **Typography**: Google Fonts (`Plus Jakarta Sans` & `Outfit`)
- **Animations**:
  - Voice Intro Audio Wave Pulse keyframes (`wavePulse`)
  - Modal Slide-In keyframes (`modalSlideIn`)
  - Soft hover scaling transitions (`transform: scale(1.03)`)
