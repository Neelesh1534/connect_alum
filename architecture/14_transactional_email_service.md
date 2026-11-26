# ✉️ Transactional Email Service & Nodemailer Subsystem Architecture

This document describes the Nodemailer SMTP transporter configuration, modern responsive HTML template rendering engine, multi-template dispatch handlers, and fail-safe sandbox simulation logic.

---

## 📐 Nodemailer Transporter Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Controller as System / Cron / Controller
    participant Helper as Email Utility (utils/email.js)
    participant Layout as renderEmailLayout Engine
    participant Config as Environment Config
    participant Nodemailer as Nodemailer Transporter
    participant SMTP as External SMTP Service (Gmail / SES)
    actor Recipient as Student / Alumni Inbox

    Controller->>Helper: Invoke Email Dispatch Method
    Helper->>Config: Read EMAIL_USER & EMAIL_PASS
    
    alt EMAIL_USER Unconfigured or Set to Placeholder
        Helper->>Helper: Console Warning - Simulated email dispatch
        Helper-->>Controller: Return True (Non-blocking sandbox bypass)
    else EMAIL_USER Configured with Valid SMTP Credentials
        Helper->>Layout: Compile Responsive Dark-Mode HTML Layout with CTA
        Layout-->>Helper: Ready HTML string with inline styles
        Helper->>Nodemailer: Execute transporter.sendMail()
        Nodemailer->>SMTP: Secure TLS connection
        SMTP-->>Recipient: Deliver Beautiful HTML Email to Inbox
        Nodemailer-->>Helper: Return Delivery Receipt
        Helper-->>Controller: Return True
    end
```

---

## 🎨 Supported Email Types

| Email Function | Recipient | Trigger Event | Key Elements |
|---|---|---|---|
| `sendAppointmentEmail` | Alumni | Student books appointment | Agenda, date/time, student profile, review CTA |
| `sendAppointmentApprovalEmail` | Student | Alumni accepts appointment | Approval badge, scheduled time, direct room link |
| `sendVideoCallRequestEmail` | Alumni | Student enters/requests call | Urgent waiting alert, 1-click Join Call CTA |
| `sendPreCallReminderEmail` | Both | Automated 5-min pre-call cron | Countdown card, checklist, green Join button |
| `sendMockSessionBookingEmail` | Alumni | Student books mock interview | Target role, focus areas, company, review CTA |

---

## 🛠️ Sandbox Fail-Safe Flowchart

```mermaid
flowchart TD
    Trigger["Email Dispatch Event"] --> Check{"Check EMAIL_USER & EMAIL_PASS"}
    Check -- Unconfigured / Default --> Log["Log: Simulated email to recipient (Bypass)"]
    Check -- Configured --> Render["Render Responsive HTML Template"]
    Render --> Send["Execute Nodemailer sendMail"]
    Send -- Success --> OK["Return True"]
    Send -- Network Error --> ErrLog["Console Error and Return False (Non-blocking)"]
```
