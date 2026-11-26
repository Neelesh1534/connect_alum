# 🏛️ System Architecture

This document provides a technical overview of ConnectAlum's system architecture, component interaction, and data pipelines.

---

## 📐 High-Level Architecture Diagram

```
+-------------------------------------------------------------------+
|                           CLIENT LAYER                            |
|  Next.js 15 App Router + React 19 SPA                             |
|  - Role-Based Portals (Student / Alumni / Admin)                  |
|  - Global State: StoreContext (Auth, Base URL, Global Data)       |
|  - Styling: TailwindCSS v4 + Glassmorphism Design System          |
|  - Video: Embedded Jitsi Meet WebRTC Video Modal Engine           |
+-------------------------------------------------------------------+
                                 │
                     HTTP / REST │ Serverless API Bridge
                                 ▼
+-------------------------------------------------------------------+
|                           SERVER LAYER                            |
|  Unified Express Serverless Backend (/api/[...route])             |
|  - Middleware: Auth JWT Verification, CORS, Role RBAC Guards      |
|  - Cron Daemon: 60-Second 5-Min Pre-Call Reminder Scheduler       |
|  - Email Subsystem: Multi-Template Responsive HTML Nodemailer     |
|  - Business Logic: Controllers & Custom Route Handlers            |
+-------------------------------------------------------------------+
                                 │
                                 ▼
+-------------------------------------------------------------------+
|                          DATABASE LAYER                           |
|  MongoDB Atlas Cloud Cluster                                      |
|  - Collections: users, jobs, referrals, mocksessions, events,     |
|                appointments, forums, notifications                |
|  - Compound Indexes: Fast reminder queries & scheduling lookup    |
+-------------------------------------------------------------------+
```

---

## 🔄 Core Data Workflows

### 1. Authentication & Role-Based Authorization
- **Token Generation**: Upon successful login or registration, the server issues a JSON Web Token (JWT) signed with `JWT_SECRET`.
- **Client Storage**: Token and user role (`student`, `alumni`, `admin`) are stored in `localStorage` and synchronized across app components via `StoreContext`.
- **Protected Requests**: Client passes `Authorization: Bearer <token>` header on protected API endpoints.
- **Middleware Guard**: `authMiddleware.js` extracts, verifies, and attaches `req.user` for downstream route handlers.

---

### 2. Appointment Scheduling & Video Call Pipeline
1. **Booking**: Student submits date, time, topic, and agenda. Backend saves appointment (`status: 'pending'`), dispatches a rich HTML email alert to the mentor, and creates an in-app notification.
2. **Approval & Video Call Link**: When alumni approves, backend generates a unique Jitsi Meet room link (`https://meet.jit.si/connectalum-[id]`) and sends confirmation email to student.
3. **Student Call Initiation Safeguard**: Students cannot enter the call room until the appointment is approved. When a student clicks to join, the backend instantly emits an in-app alert and sends an urgent HTML email to the mentor.
4. **Interactive Call**: Both student and alumni launch the embedded video meeting directly with zero time limits.

---

### 3. Automated 5-Minute Pre-Call Reminder Daemon (`utils/reminderCron.js`)
- Runs every 60 seconds.
- Queries MongoDB for approved appointments and scheduled mock sessions starting in the next ~5 minutes (`reminderSent !== true`).
- Dispatches dual HTML reminder emails with countdown banners and direct video room links to both Student and Alumni.
- Marks `reminderSent = true` to guarantee idempotent, single-dispatch delivery.

---

### 4. Job Referral Request Pipeline
```text
[Student] ────────► (1. Submits Job Details, Pitch & PDF Resume via Modal)
    │
    ▼
[Express API] ────► (2. Saves Referral record: status = 'pending')
    │
    ▼
[MongoDB & Alerts]► (3. Creates in-app alert & notification for Alumni)
    │
    ▼
[Alumni Portal] ──► (4. Alumni reviews request, pitch note & candidate resume)
    │
    ▼
[Express API] ────► (5. PATCH /api/referrals/:id/status: accepted/rejected + feedback)
    │
    ▼
[Student] ────────► (6. Receives real-time status update & mentor feedback)
```


---

### 5. Mock Session & Scorecard Workflow
1. **Student Request**: Student submits pre-call questionnaire (Target Role, Company, Focus Areas, Resume PDF) via `BookMockSessionModal`.
2. **Alumni Scheduling**: Alumni reviews request on `AlumniMockSessions`, assigns a Google Meet/Zoom link, and updates status to `scheduled`.
3. **Session Conduct & Evaluation**: After the call, Alumni opens `SubmitScorecardModal` to grade the candidate on:
   - Overall Rating (1 - 5 Stars)
   - Technical Depth (1 - 5 Stars)
   - Communication & Clarity (1 - 5 Stars)
   - Problem Solving & Logic (1 - 5 Stars)
   - Resume & Portfolio Impact (1 - 5 Stars)
   - Key Strengths & Areas for Improvement (Tags)
   - Hiring Verdict (`ready_for_onsite`, `good_progress_needs_practice`, `needs_structured_prep`)
4. **Student Review**: Student opens `ScorecardModal` on `StudentMockSessions` to view performance insights.

---

### 6. Transactional Email Subsystem (`utils/email.js`)
- Configured via Nodemailer SMTP transport using environment variables (`EMAIL_USER`, `EMAIL_PASS`).
- Features responsive HTML layout rendering (`renderEmailLayout`) with dark-mode styling, badges, and call-to-action buttons.
- Features sandbox logging fail-safe when unconfigured, preventing runtime crashes during local evaluation.

---

## 🔒 Security Model

- **Password Hashing**: User passwords are encrypted using `bcrypt` (salt rounds: 10).
- **Email OTP Verification Carrier**: Ensures all registered accounts are backed by verified email addresses using cryptographically generated 6-digit OTPs with MongoDB TTL 10-minute auto-expiry (`expires: 600`).
- **IP & Network Rate Limiting**: Multi-tiered `express-rate-limit` guards (`authLimiter` with 10 reqs / 15 mins, `apiLimiter` with 100 reqs / 15 mins, and `actionLimiter` with 20 reqs / 15 mins).
- **Adaptive Brute-Force Lockout (>5 Failed Attempts)**: Automatic account-level protection locking single-factor password logins upon 5 consecutive failures and requiring mandatory Email Security OTP dual-verification.
- **CORS Protection**: Access control headers restricted to authorized origins.
- **File Upload Sanitation**: Multer file filter limits uploads to safe extensions (`.pdf`, `.doc`, `.docx`, `.png`, `.jpg`, `.mp3`, `.wav`) and max payload sizes (`10MB`).

