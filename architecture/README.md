# 🏛️ ConnectAlum Production Architecture Suite

Welcome to the official production architecture documentation for **ConnectAlum**. This folder contains 15 production-level technical specification documents featuring comprehensive **Mermaid.js** C4 diagrams, sequence flows, state machines, and entity-relationship models.

---

## 🗂️ Production Architecture Navigation Matrix

| # | Architecture Document | Focus Area & Diagrams |
| :---: | :--- | :--- |
| 01 | **[Overall System Architecture](01_overall_system_architecture.md)** | Full system C4 diagram, client layer, API gateway, controllers, database cluster, and external services. |
| 02 | **[Authentication & RBAC](02_authentication_jwt_rbac.md)** | Password security (bcrypt), JWT token lifecycle, and role-based access control middleware sequence. |
| 03 | **[AI Matchmaking Engine](03_ai_matchmaking_engine.md)** | 5-pillar weighted similarity algorithm flowchart, Jaccard index formula, and dynamic preference recalculation. |
| 04 | **[Job Referral Portal](04_job_referral_portal_flow.md)** | Structured referral submission flow, Multer file handler, status state machine (`pending` ➔ `accepted`/`rejected`). |
| 05 | **[Mock Interviews & Scorecards](05_mock_interviews_scorecards.md)** | Category selection, pre-call questionnaire, scheduling, and 5-star performance scorecard evaluation matrix. |
| 06 | **[Appointments & Video Calls](06_appointment_jitsi_videocalls.md)** | 1-on-1 coaching booking, Base64 upload disk helper (`saveBase64File`), and Jitsi Meet room generation. |
| 07 | **[Direct Messaging & Attachments](07_direct_messaging_attachments.md)** | Mentorship connection security guard, Base64 static file conversion, and conversation thread aggregation. |
| 08 | **[Mentorship Connection Network](08_mentorship_connection_network.md)** | Student discovery, connection request lifecycle, status state machine, and unlocked feature gateways. |
| 09 | **[Events, Webinars & AMAs](09_events_webinars_amas.md)** | Host creation pipeline, category taxonomy, attendee registration tracking, and meeting link delivery. |
| 10 | **[Job Board & SerpAPI Integration](10_job_board_serpapi_integration.md)** | Internal job postings store, SerpAPI Google Jobs integration, and query sanitization (`Remote` filter rewrite). |
| 11 | **[Community Forum](11_community_forum_discussions.md)** | Discussion category taxonomy, post creation, atomic upvote increment engine, and nested comment trees. |
| 12 | **[Voice Intro Profile Clips](12_voice_intro_clips_media.md)** | Audio recording/upload pipeline, static `/uploads/` storage, and `<AudioPlayerCard />` React component. |
| 13 | **[Real-time Notification Engine](13_realtime_notification_engine.md)** | Event notification triggers, database schema, unread badge counter, and user read-acknowledgement logic. |
| 14 | **[Transactional Email Service](14_transactional_email_service.md)** | Nodemailer SMTP transporter setup, HTML email templates, and sandbox fail-safe simulation logic. |
| 15 | **[Database ER Diagram](15_database_schema_er_diagram.md)** | Master Mongoose ER (Entity-Relationship) diagram displaying all 9 collections and schema relationships. |
| 16 | **[Automated Reminder Cron Service](16_automated_reminder_cron_service.md)** | Background 5-minute pre-call scheduler, database indexing, and dual-party HTML reminder delivery. |
