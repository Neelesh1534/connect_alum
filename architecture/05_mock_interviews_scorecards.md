# 🎯 1-on-1 Mock Session & Candidate Performance Scorecard System Architecture

This document describes the pre-call questionnaire, session category classification, meeting scheduling, and post-call 5-star performance scorecard evaluation pipeline.

---

## 📐 Mock Session Lifecycle & Scorecard Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Modal as Book Mock Session Modal
    participant API as Express API Mock Sessions Router
    participant DB as MongoDB Mock Sessions Collection
    actor Alumni
    participant ScorecardModal as Submit Scorecard Modal

    Student->>Modal: Select Category - Technical Mock Behavioral Mock Resume Audit or Career Strategy
    Student->>Modal: Fill Pre-Call Questionnaire - Target Role Focus Areas Target Company Resume URL
    Modal->>API: POST Book Mock Session Endpoint
    API->>DB: Save MockSession Document with Status Pending
    API->>DB: Create Notification for Alumni
    API-->>Student: Return Session Booking Confirmation

    Alumni->>API: GET Alumni Assigned Mock Sessions Endpoint
    API->>DB: Fetch Assigned Mock Sessions
    Alumni->>API: PATCH Update Session Status with Scheduled Status and Meeting Link
    API->>DB: Update Session Status and Save Meeting Link
    API->>DB: Create Notification for Student - Mock Session Scheduled

    note over Student, Alumni: 1-on-1 Interview Call Conducted via Video Link

    Alumni->>ScorecardModal: Open Submit Scorecard Form
    ScorecardModal->>ScorecardModal: Rate Metrics - Overall Technical Communication Logic Resume Impact
    ScorecardModal->>ScorecardModal: Select Strengths and Improvement Tags and Hiring Verdict
    ScorecardModal->>API: POST Submit Scorecard Endpoint
    API->>DB: Save Scorecard Object and Set Session Status to Completed
    API->>DB: Update Alumni Average Rating in User Model
    API->>DB: Create Notification for Student - Scorecard Submitted
    API-->>ScorecardModal: Return Success Response
```

---

## 🗄️ Scorecard Metric Vector Structure

```json
{
  "overallRating": 5,
  "technicalScore": 4,
  "communicationScore": 5,
  "problemSolvingScore": 4,
  "resumeImpactScore": 5,
  "keyStrengths": ["Clear STAR Explanation", "Strong System Design Principles"],
  "areasForImprovement": ["Edge-case Error Handling in Code"],
  "verdict": "ready_for_onsite",
  "detailedFeedback": "Candidate demonstrated impressive depth in distributed caching."
}
```
