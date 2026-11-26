# 🔔 Event-Driven Real-time Notification Engine Architecture

This document describes the event-driven notification generation pipeline, notification storage schema, polling/WebSocket sync, and user read-acknowledgement logic.

---

## 📐 Event Notification Generation & Delivery Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor ActionUser as Triggering User Student or Alumni
    participant Controllers as Feature Controllers
    participant NotifCtrl as Notification Controller Module
    participant DB as MongoDB Notifications Collection
    actor TargetUser as Recipient User
    participant Nav as Navbar Bell Indicator Component

    ActionUser->>Controllers: Trigger Event - Accept Referral or Book Appointment
    Controllers->>NotifCtrl: Create Notification Request with User ID Type Message Link
    NotifCtrl->>DB: Save Notification Document with Unread Status
    NotifCtrl-->>Controllers: Return Notification ID

    note over TargetUser, Nav: Real-Time Sync Polling Dispatch

    TargetUser->>Nav: View Dashboard Page
    Nav->>DB: GET User Notifications Endpoint
    DB-->>Nav: Return Unread Notifications List and Badge Count
    TargetUser->>Nav: Click Bell Icon and Select Notification Item
    Nav->>DB: POST Mark Notification Read Endpoint
    DB->>DB: Update Notification Record isRead to True
    Nav->>Nav: Decrement Unread Badge Counter
```

---

## 🔔 Event Types & Link Mapping

```mermaid
graph TD
    Trigger["Event Trigger Categories"] --> T1["Referral Event - Links to Student Referrals"]
    Trigger --> T2["Appointment Event - Links to Student Appointments"]
    Trigger --> T3["Mentorship Event - Links to Student Messages"]
    Trigger --> T4["Mock Session Event - Links to Student Mock Sessions"]
    Trigger --> T5["Call Join Event - Links to Video Call Overlay"]
```
