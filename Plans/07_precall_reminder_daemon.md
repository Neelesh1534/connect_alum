# Feature Plan 07: Automated 5-Minute Pre-Call Reminder Daemon

## 🎯 Feature Overview
A resilient background scheduler that sweeps the database every 60 seconds to detect scheduled appointments and mock interviews starting within the next 5 minutes. Automatically dispatches countdown reminder emails with one-click direct meeting join links to both student and mentor.

---

## 🏗️ Architecture & Cron Flow
```mermaid
graph TD
    A[Background Cron Sweep: Every 60s] --> B[Query Approved Appointments with reminderSent == false]
    B --> C[Filter appointments where sessionStartTime - Now <= 5 mins]
    C --> D{Are there matches?}
    D -- Yes --> E[Dispatch Rich HTML Reminder Email to Student & Alumni]
    E --> F[Update DB: Set appointment.reminderSent = true]
    D -- No --> G[Sleep until next cycle]
```

---

## ⚙️ Cron Daemon Implementation (`utils/reminderCron.js`)

- **Trigger:** Runs via `setInterval` inside the server entrypoint or via HTTP trigger (`POST /api/reminders/trigger` for serverless cron jobs).
- **Idempotency Guard:** Every appointment schema includes `reminderSent: Boolean` and index `{ status: 1, reminderSent: 1, date: 1 }` to guarantee no user receives duplicate emails.

---

## 📧 Email Template Design

- **Subject:** `⏰ [Reminder] Your ConnectAlum 1-on-1 Mentorship session starts in 5 minutes!`
- **Content:**
  - Topic and Mentor/Student details.
  - Large glowing "Join Call Now" CTA button.
  - Tips for optimal audio/video call quality.
