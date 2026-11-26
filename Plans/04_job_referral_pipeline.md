# Feature Plan 04: Formal Job Referral Pipeline

## 🎯 Feature Overview
Replaces unstructured cold outreach with a standardized, trackable job referral application workflow. Students submit target company details, job IDs, custom candidate pitch notes, and PDF resumes. Alumni can review, forward, refer, or decline requests with structured feedback.

---

## 🏗️ Architectural Workflow
```mermaid
stateDiagram-v2
    [*] --> Submitted: Student submits application with Resume & Pitch
    Submitted --> Under_Review: Alumni opens & reviews credentials
    Under_Review --> Referred: Alumni submits referral to internal portal
    Under_Review --> Information_Requested: Alumni asks for updated resume/info
    Under_Review --> Declined: Alumni provides constructive rejection reason
    Referred --> [*]
    Declined --> [*]
```

---

## 🗄️ Database Schema (`models/ReferralRequest.js`)

```javascript
const referralRequestSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    alumniId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    company: { type: String, required: true },
    jobTitle: { type: String, required: true },
    jobCode: { type: String, default: "" },
    jobUrl: { type: String, required: true },
    pitch: { type: String, required: true }, // Candidate why-me summary
    resumeUrl: { type: String, required: true },
    status: { 
        type: String, 
        enum: ["submitted", "under_review", "referred", "declined"], 
        default: "submitted" 
    },
    alumniNotes: { type: String, default: "" },
    referralConfirmationCode: { type: String, default: "" }
}, { timestamps: true });

// Compound Indexes for candidate tracking
referralRequestSchema.index({ alumniId: 1, status: 1 });
referralRequestSchema.index({ studentId: 1, status: 1 });
```

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/referrals/apply` | Student | Submit referral application with resume |
| `GET` | `/api/referrals/my-applications` | Student | Track referral stages and feedback |
| `GET` | `/api/referrals/incoming` | Alumni | View incoming referral applications |
| `PUT` | `/api/referrals/:id/status` | Alumni | Update status (`referred`, `declined`) with notes |

---

## 🖥️ UI & Interaction Design

- **Student Application Drawer:** Multi-step modal validating Job URL, Job ID, custom 200-word pitch note, and PDF resume.
- **Alumni Candidate Review Board:** Clean Kanban/list view with one-click resume preview, applicant profile summary, and instant referral status buttons.
- **Real-Time Status Indicators:** Visual stepper (Submitted $\to$ In Review $\to$ Referred) with instant push/email alerts.
