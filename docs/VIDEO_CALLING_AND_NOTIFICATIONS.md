# Video Calling & Automated Email Notification System

## Overview
ConnectAlum integrates a zero-friction, unlimited-time video conferencing engine with an intelligent multi-channel notification and reminder system. This architecture ensures high engagement rates, prevents missed appointments, and safeguards mentor availability through strict host-approval controls.

---

## Key Pillars of the System

### 1. Student Video Call Request & Host Guarding
- **Access Restriction:** Students cannot join a video call room unless the appointment or mock interview has been explicitly reviewed and **approved** (`status: 'approved'` or `'scheduled'`) by the Alumni/Mentor.
- **Pending Safeguards:** Pending appointments display a clear status indicator informing the student that the meeting room unlocks upon mentor confirmation.
- **One-Click Mentor Alert:** When a student enters the call room or requests the mentor to start the session, the system automatically:
  1. Triggers an in-app instant alert in the Alumni's notification inbox.
  2. Dispatches an urgent, high-priority HTML email with a direct 1-click Join button directly to the Alumni's inbox.

---

### 2. Automated 5-Minute Pre-Call Reminder Daemon
- **Background Cron Engine (`utils/reminderCron.js`):**
  - Runs every 60 seconds.
  - Automatically queries upcoming approved appointments and scheduled mock interviews starting in the next ~5 minutes (`diffMinutes <= 5.5 && diffMinutes >= -2.0`).
  - Utilizes a database-level index flag `reminderSent: { type: Boolean, default: false }` to guarantee idempotent, single-dispatch delivery.
- **Dual-Party Dispatch:**
  - **Student Email:** Receives an alert with session agenda, mentor details, countdown badge ("Starts in 5 Minutes!"), and direct video room link.
  - **Alumni Email:** Receives an alert with student candidate info, session goals/questionnaire, and direct video room link.
  - **Dual In-App Alerts:** Both users also receive an in-app persistent notification.

---

## Email Template Design System

All emails sent by ConnectAlum use responsive, dark-mode-first HTML layouts with inline CSS compatible with all major email clients (Gmail, Outlook, Apple Mail, Thunderbird).

### Email Types
1. **Mentorship Booking Request:** Dispatched to Alumni upon student appointment booking.
2. **Mentorship Approval Confirmation:** Dispatched to Student when Alumni approves the request (includes meeting link).
3. **Live Video Call Join Alert:** Urgent alert sent to Alumni when student enters the video room (`🎥 URGENT: [Student Name] is waiting in the video call room`).
4. **5-Minute Pre-Call Reminder:** Countdown alert sent to both parties 5 minutes prior to start time.
5. **Mock Interview Booking & Reminders:** Structured emails detailing role, target company, focus areas, and scorecard feedback.

---

## Architectural Sequence Diagram

### 1. Booking & Approval Phase
```text
[Student] ────────► (1. Books Appointment: Topic, Date, Time)
    │
    ▼
[Backend & DB] ───► (2. Saves Appointment: status = 'pending')
    │
    ▼
[Email Engine] ───► (3. Dispatches Booking Request HTML email to Alumni)
    │
    ▼
[Alumni Portal] ──► (4. Alumni approves: generates Jitsi meetingLink & status = 'approved')
    │
    ▼
[Student Email] ──► (5. Confirmation email with 1-click meeting access sent to Student)
```

### 2. Automated 5-Minute Reminder Daemon (Cron)
```text
[Reminder Cron] ──► (1. Sweeps MongoDB every 60s for sessions starting in ~5 mins)
    │
    ▼
[Dual Dispatches]─► (2. Sends rich HTML countdown emails to BOTH Student & Alumni)
    │
    ▼
[MongoDB Record] ─► (3. Sets reminderSent = true to ensure idempotent delivery)
```

### 3. Video Call Initiation
```text
[Student] ────────► (1. Clicks "Join Video Call & Alert Mentor")
    │
    ▼
[Backend & Alerts]► (2. Emits in-app alert & urgent "Student Waiting" email to Alumni)
    │
    ▼
[Jitsi WebRTC] ───► (3. Student & Alumni join embedded zero-time-limit HD video room)
```


---

## Environment Variables Configuration

| Variable | Description | Example |
|---|---|---|
| `EMAIL_USER` | Gmail SMTP sender email address | `connectalum@gmail.com` |
| `EMAIL_PASS` | Gmail App Password (16-character token) | `abcd efgh ijkl mnop` |
| `FRONTEND_URL` | Base web application URL | `https://connectalum.edu` or `http://localhost:3000` |
