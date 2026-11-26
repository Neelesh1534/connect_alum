# 📚 ConnectAlum Documentation Suite

Welcome to the official developer documentation for **ConnectAlum** — an enterprise-grade full-stack platform (MERN) designed to foster mentorship, career advancement, job referrals, and mock interview practice between students and alumni.

---

## 🗂️ Documentation Navigation

| Document | Description |
| :--- | :--- |
| **[System Architecture](ARCHITECTURE.md)** | High-level system design, data flow diagrams, Socket.io real-time architecture, and security model. |
| **[Rate Limiting & Security](RATE_LIMITING_AND_SECURITY.md)** | Dual-tier security architecture: IP rate limiters and adaptive >5 failed login security OTP lockouts. |
| **[API Specification](API_DOCUMENTATION.md)** | Comprehensive REST API endpoints breakdown, request payloads, response schemas, and authentication headers. |
| **[Frontend Guide](FRONTEND_GUIDE.md)** | React 19 structure, Vite setup, StoreContext state management, component hierarchy, and CSS design system. |
| **[Backend Guide](BACKEND_GUIDE.md)** | Express.js server layout, Mongoose models, authentication middleware, file uploads with Multer, and database setup. |
| **[AI Matchmaking Algorithm](AI_MATCHMAKING.md)** | Mathematical formulation and code walkthrough of the 5-Pillar Weighted Similarity Matchmaking Engine. |
| **[Setup & Deployment Guide](SETUP_GUIDE.md)** | Complete guide for local installation, environment variables configuration, running dev servers, and production builds. |

---

## 🧩 Modular Feature Documentation (`../features/`)

| Feature Document | Focus Area |
| :--- | :--- |
| **[Master Feature Showcase](../features/FEATURES.md)** | Master architecture overview of all 13 core platform modules. |
| **[Rate Limiting & Security](../features/rate_limiting.md)** | Dual-tier network rate limiting and >5 failed attempts security OTP. |
| **[OTP Carrier & Security](../features/otp_carrier_and_security.md)** | 6-digit email OTP carrier, 10-minute MongoDB TTL auto-expiry, and adaptive login verification. |
| **[AI Matchmaking](../features/ai_matchmaking.md)** | 5-pillar similarity algorithm formulation and matching workflow. |
| **[Appointment & Video Calls](../features/appointment_scheduling.md)** | 1-on-1 booking, Jitsi Meet video integration, and call join triggers. |
| **[Direct Messaging](../features/direct_messaging.md)** | Chat threads, attachment conversion (`saveBase64File`), and connection guards. |
| **[Email Notifications](../features/email_notifications.md)** | Nodemailer SMTP email service, templates, and fallback simulator. |
| **[Mentorship Connections](../features/mentorship_connections.md)** | Mentorship request status lifecycle (`pending` ➔ `accepted`/`rejected`). |
| **[Job Referral Portal](../features/job_referrals.md)** | Formal job referral submissions, resume uploads, and feedback portal. |
| **[Mock Sessions & Scorecards](../features/mock_sessions.md)** | Pre-call questionnaires, session categories, and 5-star performance scorecards. |
| **[Voice Intro Clips](../features/voice_intro_clips.md)** | Audio intro profile widgets and custom player cards. |
| **[Glassmorphism UI](../features/glassmorphism_ui.md)** | CSS design tokens, typography, dark/light themes, and elevation micro-interactions. |


---

## 🎯 Platform Overview

ConnectAlum bridges the gap between academic institutions, current students, and graduated alumni through:

1. **🤖 AI-Powered Smart Mentor Matchmaking**: 5-pillar similarity scoring algorithm ($65\% - 99\%$) matching students with relevant alumni based on skills, target roles, and target companies.
2. **💼 Structured Job Referral Portal**: Formalized job referral requests replacing cold outreach with resume attachments, job code, and personalized pitch notes.
3. **🎯 1-on-1 Mock Sessions & Scorecards**: Pre-call candidate questionnaires and post-call 5-star performance scorecards evaluating technical depth, communication, logic, and resume impact.
4. **📅 Coaching Appointments & Jitsi Calls**: Seamless appointment booking with auto-generated Jitsi video call rooms.
5. **🎙️ Voice Intro Clips**: Audio profile clips allowing mentors to showcase their personality and guidance style.
6. **💬 Real-Time Messaging & Notifications**: Live chat with file attachments, video call overlay invites, and real-time alert badges.
7. **✉️ Transactional Email Alerts**: Automated email dispatches alerting mentors and students of appointments and referral progress.

