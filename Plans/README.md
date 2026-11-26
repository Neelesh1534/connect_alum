# 📋 ConnectAlum — Master Feature Engineering & Development Plans

This directory contains comprehensive, end-to-end technical blueprints and implementation plans for every major feature in ConnectAlum. Each plan covers architectural design, database schemas, REST APIs, frontend components, edge case handling, and scalability considerations.

---

## 📑 Feature Plans Index

| # | Feature Plan | Focus Area | Status |
| :- | :--- | :--- | :-: |
| **01** | [AI Matchmaking & Smart Mentor Directory](file:///d:/Connect-Alum/Plans/01_ai_matchmaking_directory.md) | 5-Pillar Weighted Similarity Formula, dynamic scoring | 🟢 Ready |
| **02** | [Appointment Booking & HD Video Calling](file:///d:/Connect-Alum/Plans/02_appointments_and_video_calling.md) | Slot booking, Jitsi Meet SDK, host-guarding | 🟢 Ready |
| **03** | [Mock Interviews & 5-Star Scorecard System](file:///d:/Connect-Alum/Plans/03_mock_interviews_scorecards.md) | Questionnaires, rubric scoring, hiring verdicts | 🟢 Ready |
| **04** | [Formal Job Referral Pipeline](file:///d:/Connect-Alum/Plans/04_job_referral_pipeline.md) | Application tracking, resume attachments, review workflows | 🟢 Ready |
| **05** | [Real-time Direct Chat & Document Sharing](file:///d:/Connect-Alum/Plans/05_direct_chat_messaging.md) | Threaded 1-on-1 messaging, attachments, read status | 🟢 Ready |
| **06** | [Authentication, OTP Verification & RBAC](file:///d:/Connect-Alum/Plans/06_authentication_otp_rbac.md) | JWT auth, 6-digit email OTP, student/alumni roles | 🟢 Ready |
| **07** | [Automated 5-Minute Pre-Call Reminder Daemon](file:///d:/Connect-Alum/Plans/07_precall_reminder_daemon.md) | Background cron sweep, countdown HTML email dispatch | 🟢 Ready |
| **08** | [Events & Workshop Management System](file:///d:/Connect-Alum/Plans/08_events_and_workshops.md) | RSVP tracking, live virtual room links, calendar integration | 🟢 Ready |
| **09** | [Community Discussion Forum & Knowledge Base](file:///d:/Connect-Alum/Plans/09_community_forum.md) | Threaded discussions, tags, voting, rich text | 🟢 Ready |
| **10** | [Alumni Analytics & Mentorship Dashboard](file:///d:/Connect-Alum/Plans/10_alumni_analytics_dashboard.md) | Engagement metrics, ratings, referral stats | 🟢 Ready |
| **11** | [Scalability & Production Hardening (1.5L Users)](file:///d:/Connect-Alum/Plans/11_scalability_production_hardening.md) | Redis caching, S3 storage, AWS SES, PM2 clustering | 🟢 Ready |

---

## 🛠️ Tech Stack Foundation

- **Frontend:** Next.js 15 (App Router), React 19, TailwindCSS v4, Framer Motion, Lucide React
- **Backend:** Embedded Express.js Catch-all API (`/api/[...route]`)
- **Database:** MongoDB Atlas with Mongoose 8 ORM (Indexed Connection Pooling)
- **Security:** Helmet, CORS Origin Validation, Rate Limiting, JWT Tokens, Bcrypt
