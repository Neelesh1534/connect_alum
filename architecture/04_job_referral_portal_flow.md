# 💼 Structured Job Referral Portal Architecture

This document maps the end-to-end referral submission, resume upload, alumni evaluation queue, and status lifecycle state machine.

---

## 🔄 Referral Request Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> Pending : Student Submits Referral Request
    
    state Pending {
        [*] --> InAlumniQueue : Document Saved and Notification Created
    }

    Pending --> Accepted : Alumni Reviews Resume and Clicks Accept
    Pending --> Rejected : Alumni Reviews Resume and Clicks Decline

    state Accepted {
        [*] --> DispatchAcceptNotif : Push Notification to Student and Log Feedback
    }

    state Rejected {
        [*] --> DispatchDeclineNotif : Push Notification to Student and Log Feedback
    }

    Accepted --> [*]
    Rejected --> [*]
```

---

## 📐 Detailed Data Flow & Component Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Modal as Referral Modal Component
    participant API as Express API Referrals Router
    participant Multer as Multer File Handler
    participant DB as MongoDB Referral Collection
    actor Alumni
    participant Dash as Alumni Referral Dashboard

    Student->>Modal: Fill Referral Form - Company Role Pitch and Resume PDF
    Modal->>API: POST Referral Request Multipart Form Data
    API->>Multer: Validate PDF DOC Extension and Max Size 10MB
    Multer-->>API: File Saved to Server Uploads Directory
    API->>DB: Create ReferralRequest Document with Status Pending
    API->>DB: Create Notification Document for Alumni
    API-->>Student: Return 201 Created Response

    Alumni->>Dash: Open Referral Queue Dashboard
    Dash->>API: GET Alumni Referrals Endpoint
    API->>DB: Query Referrals by Alumni ID and Populate Student Data
    DB-->>Dash: Return Pending Requests and Resume File URLs
    Alumni->>Dash: Review Resume PDF and Type Constructive Feedback
    Alumni->>Dash: Click Accept or Decline Button
    Dash->>API: PATCH Update Referral Status Endpoint with Feedback
    API->>DB: Update Referral Status and Save Feedback
    API->>DB: Create Notification for Student - Referral Status Updated
    API-->>Dash: Return 200 OK Response
```
