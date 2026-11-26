# 🤝 Mentorship Connection Gateway & Network Architecture

This document details the mentorship connection network lifecycle, request validation, status transitions (`pending` ➔ `accepted`/`rejected`), and feature authorization gating.

---

## 🔄 Mentorship Connection State Machine

```mermaid
stateDiagram-v2
    [*] --> Unconnected : Student views Alumni Profile in Directory

    Unconnected --> Pending : Student Sends Connection Request

    state Pending {
        [*] --> InIncomingQueue : Request rendered on Alumni Dashboard
    }

    Pending --> Accepted : Alumni Clicks Accept
    Pending --> Rejected : Alumni Clicks Decline

    state Accepted {
        [*] --> MessagingUnlocked : Bi-directional Direct Messaging Enabled
        [*] --> AppointmentsUnlocked : 1-on-1 Coaching Appointments Enabled
    }

    state Rejected {
        [*] --> ConnectionClosed : Features remain locked
    }

    Accepted --> [*]
    Rejected --> [*]
```

---

## 📐 Network Connection Request Flow

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant UI as Mentors Browser UI
    participant API as Express API Mentorship Router
    participant DB as MongoDB Mentorship Collection
    actor Alumni

    Student->>UI: Click Connect Mentor and Enter Introductory Note
    UI->>API: POST Student Connect Mentor Endpoint
    API->>DB: Check Existing Request for Student and Alumni Pair
    alt Request Exists
        API-->>UI: Return 400 Bad Request - Request already sent
    else New Connection
        API->>DB: Create MentorshipRequest Document with Pending Status
        API->>DB: Create Notification Document for Alumni
        API-->>UI: Return 200 OK - Connection request sent
    end

    Alumni->>API: GET Alumni Student Requests Endpoint
    API->>DB: Query Requests for Alumni ID and Populate Student Details
    DB-->>Alumni: Return Connection Requests List
    Alumni->>API: PATCH Update Student Request Status to Accepted
    API->>DB: Update Status to Accepted
    API->>DB: Create Notification for Student - Connection Accepted
    API-->>Alumni: Return Success and Unlock Direct Messaging Gateway
```
