# 🚀 ConnectAlum - Comprehensive Feature Showcase & System Architecture

Welcome to the official feature documentation for **ConnectAlum**, an ultra-premium, AI-enhanced alumni engagement and mentorship platform designed to connect students with verified industry alumni.

---

## 📋 Overview of Core Features

### 1. 💼 Structured Job Referral Request Portal
- **Purpose**: Solves cold-outreach fatigue by providing a formal, structured referral submission workflow.
- **Student Capabilities**: Submit formal referral requests targeting specific alumni and companies, attaching a resume, direct job link, job code, and tailored pitch note.
- **Alumni Dashboard**: Dedicated referral management portal to accept, decline, track, and provide constructive feedback on referral requests.
- **Live Notifications**: Real-time notifications sent to alumni upon new requests and to students when referral status changes.

---

### 2. 🎯 Mock Interview & Resume Review Sessions
- **Purpose**: Enables alumni to host structured 1-on-1 career prep sessions with pre-call questionnaires and post-session performance scorecards.
- **Session Categories**:
  - `technical_mock`: Technical / Coding / System Design Mock Interview
  - `behavioral_mock`: Behavioral & STAR Method Interview
  - `resume_audit`: Comprehensive Resume & Portfolio Audit
  - `career_strategy`: General Career Strategy & Promotion Guidance
- **Pre-Call Questionnaire**: Collects student target roles, focus areas, target companies, and resume link before the call.
- **Post-Session Scorecards**: Alumni fill out 5-star performance scorecards evaluating Technical Skill, Communication, Problem Solving, and Resume Impact with detailed strengths & improvement areas.

---

### 3. 🎥 Unlimited Video Conferencing & Host-Guarded Calls
- **Purpose**: Zero-configuration, unlimited-duration WebRTC HD video calling powered by embedded Jitsi Meet.
- **Host Guarding**: Students cannot join call rooms unless the appointment/session is approved by the mentor.
- **Instant Mentor Alert**: When a student clicks to join or request a call, an instant HTML email and in-app alert are dispatched immediately to the Alumni's inbox.
- **Flexible Modes**: Launch directly in an embedded responsive in-page modal or open in a dedicated focused window.

---

### 4. ⏰ Automated 5-Minute Pre-Call Reminder Daemon
- **Purpose**: Eliminates missed calls and ensures punctuality with zero manual intervention.
- **Cadence**: Scans MongoDB on a 60-second interval for approved sessions starting in ~5 minutes.
- **Dual-Party Alerts**: Simultaneously sends rich HTML reminder emails with prep checklists and direct 1-click video join links to both Student and Alumni.

---

### 5. 🤖 AI-Powered Smart Mentor Matchmaking Engine
- **Purpose**: Recommends the highest-compatibility alumni mentors for each student using a multi-factor weighted similarity algorithm.
- **Scoring Pillars**:
  - 🧠 **Skill Overlap (35%)**: Calculates Jaccard & keyword overlap across technical skill sets.
  - 🎯 **Target Role Alignment (25%)**: Matches career aspirations against alumni current roles.
  - 🏢 **Company & Industry Match (20%)**: Evaluates alumni working at student target companies.
  - 🎓 **Academic History (10%)**: Rewards shared department / major history.
  - ⭐️ **Activity & Rating Boost (10%)**: Prioritizes responsive mentors with high scorecard ratings (>= 4.5 ★).
- **UI Experience**: Renders `⚡ XX% AI Match` compatibility badges on mentor cards and provides a `MatchPreferencesModal` to customize career goals in real time.

---

### 6. 🎨 Ultra-Premium Glassmorphism Design System
- **Typography**: Google Fonts `Plus Jakarta Sans` & `Outfit` for ultra-clean UI hierarchy.
- **Aesthetics**: Floating glassmorphic header navbar, dark/light theme support, custom scrollbars, animated mesh gradient hero sections, and micro-interaction hover card elevations.
- **Layouts**: Responsive glass sidebars for Student and Alumni portals with active glowing route indicators.

---

### 7. 👨‍💼 Alumni Directory & Mentorship Network
- **Discovery**: Search alumni by name, company, role, skills, or AI match compatibility.
- **1-Click Connectivity**: Send structured connection requests with personalized introduction notes.
- **Direct Messaging**: In-app real-time messaging between connected students and alumni with file attachment support.

---

### 8. 🌐 Events, Webinars & AMAs
- **Host & Attend**: Alumni and admins host live career webinars, tech AMAs, and industry workshops.
- **Registration Tracking**: Tracks attendee registrations and direct meeting link delivery.

---

### 9. 📑 Job & Internship Board
- **Alumni Job Postings**: Alumni post internal openings, entry-level roles, and internships.
- **Live Search**: Integrated SerpAPI Google Jobs search engine with automatic remote job query sanitization.

---

### 10. 💬 Forum & Community Discussion
- **Knowledge Sharing**: Threaded discussions categorized by General, Career Advice, Interview Prep, Tech Trends, and Referrals.
- **Engagement**: Upvoting and nested community comments.

---

### 11. ✉️ Multi-Channel Email Notification Engine
- **Purpose**: Dispatches responsive, dark-mode-first HTML transactional emails for booking requests, approvals, live call alerts, and 5-min pre-call countdowns via Nodemailer.
- **Fail-Safe Fallback**: Includes simulated log fallback when environment SMTP credentials are not yet configured.

---

### 12. 🔐 Email OTP Verification Carrier & Adaptive Login Security
- **Email OTP Sign-Up Carrier**: Dispatches a cryptographically secure 6-digit OTP to verify student and alumni emails before accounts are registered in MongoDB.
- **10-Minute TTL Auto-Expiry**: Temporary registration details and OTP records self-destruct after 10 minutes via MongoDB TTL indexes (`expires: 600`).
- **Brute-Force Rate Limiting (>5 Failed Attempts)**: Automatically detects consecutive failed logins per account. On 5+ failed attempts, locks single-factor access, triggers an emergency Security OTP email, and requires dual credentials `{ email, password, otp }` to sign in.
- **Resend Cooldown Protection**: 60-second interactive timer prevents mail server flooding while ensuring smooth user recovery.

