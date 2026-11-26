# 📅 Coaching Appointment Booking & Jitsi Video Call Integration Architecture

This document details 1-on-1 coaching appointment scheduling, secure attachment processing, automatic Jitsi Meet URL generation, student approval guards, live email alerts, and the automated 5-minute pre-call reminder service.

---

## 🔄 Appointment & Jitsi Video Call Architecture Flow

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant React as Appointments Component
    participant API as Express API
    participant Mail as Email Transporter Utility
    participant DB as MongoDB Appointments Collection
    actor Alumni
    participant Jitsi as Jitsi Meet WebRTC Room

    Student->>React: Select Date, Time Slot, Topic, Agenda and Attachments
    React->>API: POST /api/student/appointments
    API->>DB: Save Appointment Document with status: 'pending'
    API->>Mail: Send Rich HTML Booking Email to Mentor
    API->>DB: Create Notification for Mentor
    API-->>React: Return Appointment Booking Confirmation

    Alumni->>API: PATCH /api/alumni-role/appointments/:id (status: 'approved')
    API->>API: Generate Unique Jitsi Meeting Room Link
    API->>DB: Save status='approved' and meetingLink
    API->>Mail: Send Rich HTML Confirmation Email to Student
    API->>DB: Create Notification for Student - Appointment Approved

    note over Student, Alumni: 5 Minutes Before Call Time (Automated Cron Sweep)
    API->>DB: Scans upcoming sessions (reminderSent == false)
    API->>Mail: Dispatches 5-Min Pre-Call HTML Reminder to Student
    API->>Mail: Dispatches 5-Min Pre-Call HTML Reminder to Alumni
    API->>DB: Sets reminderSent = true

    note over Student, Alumni: Scheduled Coaching Session Time
    Student->>React: Clicks "Join Video Call & Alert Mentor"
    React->>API: POST /api/student/appointments/:id/join
    API->>DB: Verifies status == 'approved'
    API->>Mail: Sends Urgent "Student is waiting in room" Email to Alumni
    API->>DB: Emits In-App Alert to Alumni
    Student->>Jitsi: Launch Embedded Unlimited Jitsi Room
    Alumni->>Jitsi: Launch Embedded Unlimited Jitsi Room
```

---

## 🛡️ Host Guarding & Security Model

```mermaid
flowchart TD
    A[Student clicks 'Join Video Call'] --> B{Is Appointment Approved?}
    B -- No (Pending/Rejected) --> C[Block Access: 400 Bad Request]
    C --> D[Display UI Banner: Awaiting Mentor Approval]
    B -- Yes (Approved) --> E[Dispatch In-App Notification to Alumni]
    E --> F[Dispatch Urgent HTML Alert Email to Alumni Inbox]
    F --> G[Open HD Video Call Room Modal]
```
