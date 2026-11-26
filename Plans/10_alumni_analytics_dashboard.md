# Feature Plan 10: Alumni Analytics & Mentorship Dashboard

## 🎯 Feature Overview
Empowers alumni mentors with real-time analytics on their community impact, including mentorship hours completed, total students coached, mock interviews conducted, referral success rates, and average rating breakdown.

---

## 🏗️ Analytics Pipeline & Aggregations
```mermaid
graph TD
    A[Alumni Navigates to Analytics] --> B[API: GET /api/alumni/analytics]
    B --> C[Aggregate Completed Appointments: Count & Total Hours]
    B --> D[Aggregate Mock Interviews: Count & Scorecards]
    B --> E[Aggregate Referral Pipeline: Referred vs Under Review vs Hired]
    B --> F[Calculate Average Feedback Rating & Student Satisfaction]
    C --> G[Combine JSON Payload]
    D --> G
    E --> G
    F --> G
    G --> H[Frontend Renders KPI Cards & Charts]
```

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/alumni/analytics` | Alumni | Get aggregate mentorship stats & chart metrics |
| `GET` | `/api/alumni/feedback` | Alumni | Get recent feedback reviews & student testimonials |

---

## 🖥️ Frontend Dashboard Components

- **Route:** `src/app/alumni/analytics/page.jsx`
- **Widgets:**
  - ⏱️ **Total Mentorship Hours:** Cumulative call duration tracked across appointments.
  - 🎓 **Students Guided:** Count of distinct students assisted.
  - 💼 **Referrals Processed:** Breakdown of Submitted vs. Referred vs. Hired.
  - ⭐ **Satisfaction Rating:** 5-star metric distribution and review quotes.
  - 📈 **Monthly Engagement Chart:** Visual trend of monthly appointments.
