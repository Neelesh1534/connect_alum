# 🔌 ConnectAlum REST API Specification

Base URL: `http://localhost:4000/api`

---

## 🔑 Authentication & User Endpoints (`/api/user`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/user/send-signup-otp` | Hashes temp password, stores signup data in TTL OTP store, and sends 6-digit verification code email | ❌ |
| `POST` | `/api/user/verify-signup-otp` | Validates 6-digit signup OTP, creates verified user account, and issues JWT token | ❌ |
| `POST` | `/api/user/resend-otp` | Resends OTP for signup or login security verification with rate-limit cooldown | ❌ |
| `POST` | `/api/user/register` | Direct user registration fallback | ❌ |
| `POST` | `/api/user/login` | Authenticates user; enforces adaptive OTP security if failed attempts exceed 5 | ❌ |
| `GET` | `/api/user/profile` | Fetch authenticated user profile | ✅ |
| `POST` | `/api/user/update-profile` | Update user profile details & bio | ✅ |
| `POST` | `/api/user/upload-audio-intro` | Upload voice audio intro clip (`.mp3`/`.wav`) | ✅ |


---

## 👥 Alumni & Student Directories (`/api/alumni`, `/api/student`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/alumni` | Fetch all registered alumni profiles | ✅ |
| `GET` | `/api/alumni/:id` | Fetch specific alumni profile by ID | ✅ |
| `GET` | `/api/alumni/matchmaking` | Fetch alumni list ranked by AI Match Score | ✅ |
| `GET` | `/api/student` | Fetch all student profiles | ✅ |

---

## 💼 Referral Portal Endpoints (`/api/referrals`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/referrals/request` | Submit a formal job referral request with resume | ✅ |
| `GET` | `/api/referrals/student` | Fetch referral requests submitted by student | ✅ |
| `GET` | `/api/referrals/alumni` | Fetch referral requests received by alumni | ✅ |
| `PATCH` | `/api/referrals/:id/status` | Update referral status (`accepted`/`rejected`) and add feedback | ✅ |
| `DELETE` | `/api/referrals/:id` | Cancel a pending referral request | ✅ |

---

## 🎯 Mock Session & Scorecard Endpoints (`/api/mock-sessions`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/mock-sessions/book` | Book a 1-on-1 mock interview session | ✅ |
| `GET` | `/api/mock-sessions/student` | Fetch mock sessions booked by student | ✅ |
| `GET` | `/api/mock-sessions/alumni` | Fetch mock session requests assigned to alumni | ✅ |
| `PATCH` | `/api/mock-sessions/:id/status` | Update session status & meeting link | ✅ |
| `POST` | `/api/mock-sessions/:id/scorecard` | Submit post-call candidate performance scorecard | ✅ |

---

## 💼 Job & Internship Endpoints (`/api/jobs`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/jobs` | Fetch all job & internship postings | ❌ |
| `POST` | `/api/jobs` | Post a new job/internship opportunity (Alumni/Admin) | ✅ |
| `DELETE` | `/api/jobs/:id` | Remove a job posting | ✅ |

---

## 🔔 Notification Endpoints (`/api/notifications`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/notifications` | Fetch notifications for logged-in user | ✅ |
| `POST` | `/api/notifications/read` | Mark notification as read | ✅ |

---

## 📅 Coaching Appointments & Video Calls (`/api/student`, `/api/alumni-role`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/student/book-appointment` | Submit 1-on-1 coaching appointment request | ✅ |
| `GET` | `/api/student/appointments` | Fetch student appointment booking history | ✅ |
| `POST` | `/api/student/appointments/:id/join` | Notify mentor that student joined the video call | ✅ |
| `GET` | `/api/alumni-role/appointments` | Fetch incoming appointment requests for alumni | ✅ |
| `PATCH` | `/api/alumni-role/appointments/:id` | Approve/reject appointment & generate Jitsi link | ✅ |
| `POST` | `/api/alumni-role/appointments/:id/join` | Notify student that mentor joined video call | ✅ |

---

## 💬 Direct Messaging & Chat (`/api/student`, `/api/alumni-role`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/student/message` | Student sends chat message or file attachment to alumni | ✅ |
| `GET` | `/api/student/messages/:alumniId` | Fetch message thread between student and specified alumni | ✅ |
| `GET` | `/api/alumni-role/conversations` | List active conversation threads for logged-in alumni | ✅ |
| `GET` | `/api/alumni-role/messages/:studentId` | Fetch message thread between alumni and specified student | ✅ |
| `POST` | `/api/alumni-role/message` | Alumni sends chat message or attachment to student | ✅ |

---

## 🤝 Mentorship Connectivity (`/api/student`, `/api/alumni-role`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/student/connect-mentor` | Send formal mentorship connection request | ✅ |
| `GET` | `/api/student/connections` | Fetch mentorship requests sent by student | ✅ |
| `GET` | `/api/alumni-role/student-requests` | Fetch incoming connection requests for alumni | ✅ |
| `PATCH` | `/api/alumni-role/student-requests/:id` | Accept or decline student connection request | ✅ |

---

## 🌐 Events & Webinars (`/api/events`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/events` | Fetch all scheduled events and webinars | ❌ |
| `GET` | `/api/events/:id` | Fetch specific event details | ❌ |
| `POST` | `/api/events/alumni-post` | Create a new webinar or workshop event (Alumni) | ✅ |
| `DELETE` | `/api/events/alumni-post/:id` | Delete an alumni-hosted event | ✅ |

---

## 💬 Community Forum (`/api/forum`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/forum` | Fetch forum discussion posts | ❌ |
| `POST` | `/api/forum/create` | Create a new forum discussion thread | ✅ |
| `POST` | `/api/forum/upvote` | Upvote a discussion post | ✅ |
| `POST` | `/api/forum/comment` | Add a nested comment to a discussion thread | ✅ |

---

## 📊 Alumni Dashboard Analytics (`/api/alumni-role`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/alumni-role/analytics` | Fetch real-time dashboard statistics & activity log | ✅ |

