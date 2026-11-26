<div align="center">
  <img src="./public/readme-banner.png" alt="ConnectAlum Hero Banner" width="900"/>
  <h1>🎓 ConnectAlum</h1>
  <p><strong>Enterprise-Grade Alumni-Student Mentorship & Career Acceleration Ecosystem</strong></p>
  
  <p>
    <a href="#-about-the-project">About The Project</a> •
    <a href="#-key-features">Key Features</a> •
    <a href="#-ai--advanced-algorithmic-modules">AI & Algorithms</a> •
    <a href="#%EF%B8%8F-tech-stack--architecture">Tech Stack & Architecture</a> •
    <a href="#-api-endpoints--services">API Endpoints</a> •
    <a href="#-database-schemas--data-dictionary">Database Schemas</a> •
    <a href="#-repository-structure">Repository Structure</a> •
    <a href="#-installation--setup">Installation</a> •
    <a href="#-troubleshooting--faq">Troubleshooting</a> •
    <a href="#-license--author">License</a>
  </p>
</div>

---

## 📖 About The Project

**ConnectAlum** is a state-of-the-art full-stack platform designed to bridge the gap between higher education institutions, current students, and graduated alumni. Built as a **unified Native Next.js 15 App Router application with an embedded Express serverless backend**, ConnectAlum replaces generic directory listings with actionable, structured career acceleration tools.

### 🌟 Why ConnectAlum ?
- **Beyond Basic Directories:** Standard alumni portals are glorified phone books. ConnectAlum provides **structured workflows** for job referrals, mock interviews, 1-on-1 coaching, and live messaging.
- **🤖 AI-Driven Precision:** Replaces random networking with a **5-Pillar Weighted Similarity Engine** that calculates dynamic compatibility match percentages ($\text{MatchScore} \in [65\%, 99\%]$) between students and mentors.
- **💼 Formal Referral Pipeline:** Standardizes cold outreach into a structured, trackable job referral application workflow complete with PDF resume attachments and candidate pitch notes.
- **🎯 Mock Interview & 5-Star Scorecard System:** Features pre-call candidate questionnaires and structured 5-star performance evaluations with rubric breakdowns and hiring verdicts.
- **⚡ Unified Serverless Architecture:** Integrates Next.js 15 App Router frontend with an Express API catch-all engine (`/api/[...route]`), fully deployable to any cloud platform (Vercel, AWS, Render, Node.js) with zero server overhead.

---

## ✨ Key Features

### 👨‍🎓 For Students

* **🤖 AI Mentor Matchmaking:** Browse alumni mentors with real-time `⚡ XX% AI Match` compatibility badges dynamically calculated based on skills, target roles, and target companies.
* **🎯 Goal & Preference Customization:** Interactively update target job roles and skill sets to dynamically recalculate AI match rankings across the directory.
* **💼 Structured Job Referral Requests:** Submit formal job referral applications complete with target company, job title, job URL, job code, customized pitch note, and PDF resume upload.
* **🎯 Mock Interview Bookings:** Schedule 1-on-1 System Design, Technical Coding, Behavioral, or Resume Review sessions with pre-call candidate questionnaires.
* **📊 Visual Performance Scorecards:** Access post-session scorecards with 5-star metric ratings for Technical Skill, Communication, Problem Solving, and Resume Impact, alongside strengths and areas for improvement.
* **📹 Unlimited HD Video Calling & Host-Guarding:** Book interactive office hours and mentorship calls integrated directly with Jitsi video links. Student entry is strictly guarded until mentor approval, and joining triggers instant email & in-app alerts to the mentor.
* **⏰ Automated 5-Minute Pre-Call Reminders:** Automated background cron daemon dispatches rich HTML reminder countdown emails with direct join links 5 minutes before scheduled appointments and mock interviews.
* **💬 Direct Messaging & File Attachments:** Engage in direct chat threads with connected alumni mentors with instant PDF and Word document attachment support.
* **💼 Opportunity & Google Jobs Board:** Search curated internal alumni opportunities or fetch live external listings via SerpAPI Google Jobs integration.
* **🌐 Webinars & AMA Events:** Register for exclusive alumni-hosted workshops, live webinars, and Ask-Me-Anything panels.
* **🔐 Verified Sign-Up via Email OTP Carrier:** Secure 6-digit email OTP verification during registration with 10-minute MongoDB TTL auto-expiry and 60-second resend cooldown.
* **🛡️ Adaptive Login Rate Limiting & Security OTP:** Automatic brute-force protection that triggers a mandatory Security OTP email when >5 failed login attempts occur.
* **🗣️ Community Forum & Discussions:** Participate in community Q&A boards with category tags, upvotes, downvotes, and threaded comment discussions.
* **🎙️ Voice Profile Clips:** Listen to short voice intro audio clips embedded directly on alumni profile cards.

---

### 💼 For Alumni

* **📊 Real-Time Analytics Dashboard:** Track active engagement metrics including "Mentees Connected," "Pending Referral Requests," "Mock Sessions Conducted," and "Average Rating Score."
* **🔐 Verified Alumni Onboarding & Login Security:** Email OTP carrier verification on signup and adaptive multi-factor security protection against password brute-forcing.
* **📑 Structured Referral Management Board:** Review incoming student pitch notes, inspect uploaded PDF resumes, and accept or decline requests with custom feedback.

* **📝 5-Star Scorecard Evaluator:** Evaluate student mock interview calls using 5-star metric sliders, strength tags, improvement notes, and hiring verdicts (*Strong Hire*, *Hire*, *Needs Practice*).
* **🔔 Instant Call Request Alerts:** Receive real-time in-app alerts and high-priority HTML emails when students enter the video room.
* **⏰ 5-Minute Session Reminders:** Automated reminder emails dispatched 5 minutes before mentorship and mock sessions.
* **🤝 Mentorship Connection Requests Queue:** Review and manage incoming connection requests from interested students.
* **💼 Opportunity Posting Portal:** Share full-time software engineering roles, internships, and internal company referral slots.
* **📅 Office Hours & Availability Management:** Customize availability status, weekly office hours, and preferred mentorship topics....
* **🎙️ Voice Intro Recording:** Upload custom audio voice introductions to showcase background and personality to potential mentees....

---

## 🤖 AI & Advanced Algorithmic Modules

### 1. ⚡ Multi-Factor Weighted Similarity Algorithm

ConnectAlum's matchmaking engine evaluates compatibility scores between a student $S$ and an alumni mentor $A$ using a 5-pillar mathematical formula:

$$\text{MatchScore}(S, A) = 0.35 \cdot S_{\text{skills}} + 0.25 \cdot S_{\text{roles}} + 0.20 \cdot S_{\text{companies}} + 0.10 \cdot S_{\text{academic}} + 0.10 \cdot S_{\text{rating}}$$

```latex
\begin{array}{l|c|l}
\mathbf{Pillar} & \mathbf{Weight} & \mathbf{Mathematical\ Description} \\
\hline
\text{Skill Overlap } (S_{\text{skills}}) & \mathbf{35\%} & \text{Jaccard Similarity } J(A_{\text{skills}}, S_{\text{skills}}) = \frac{|A_{\text{skills}} \cap S_{\text{skills}}|}{|A_{\text{skills}} \cup S_{\text{skills}}|} \\
\text{Target Role Alignment } (S_{\text{roles}}) & \mathbf{25\%} & \text{Fuzzy string match between student target roles and alumni position} \\
\text{Target Company Match } (S_{\text{companies}}) & \mathbf{20\%} & \text{Binary/Weighted match of alumni employer against target companies} \\
\text{Academic History } (S_{\text{academic}}) & \mathbf{10\%} & \text{Department and major overlap score} \\
\text{Rating Multiplier } (S_{\text{rating}}) & \mathbf{10\%} & \text{Normalized score boost for highly rated mentors } (\ge 4.5\bigstar)
\end{array}
```

#### Match Badge Tiers:
- `⚡ 90% - 99%`: **Super Match** (High overlap across skills, roles, and target companies)
- `⚡ 80% - 89%`: **Strong Match** (Solid alignment in technical stack and career direction)
- `⚡ 70% - 79%`: **Good Match** (Matching background or relevant industry experience)

---

### 2. 📑 Structured Job Referral Portal Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant API as ConnectAlum API (Express/Next)
    participant DB as MongoDB Atlas
    actor Alumni
    
    Student->>API: Submit Referral Request (Job URL, Pitch Note, PDF Resume Upload)
    API->>DB: Store ReferralRequest Document (Status: Pending)
    API->>Alumni: Trigger Real-Time Notification & Dashboard Alert
    Alumni->>API: Inspect Pitch Note & PDF Resume Attachment
    alt Accepted Referral
        Alumni->>API: Mark Accepted + Submit Referral Instructions
        API->>DB: Update Status to 'Accepted'
        API->>Student: Send Confirmation Email & In-App Notification
    else Declined Referral
        Alumni->>API: Mark Declined + Provide Feedback Note
        API->>DB: Update Status to 'Declined'
        API->>Student: Notify Student with Constructive Feedback
    end
```

---

### 3. 🎯 Mock Session & Scorecard Evaluation Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant System as ConnectAlum Platform
    actor Alumni
    
    Student->>System: Book Mock Session (Category: System Design, Pre-call Notes)
    System->>Alumni: Dispatch Booking Request & Calendar Alert
    Alumni->>System: Accept Session & Generate Jitsi Video Link
    Note over Student, Alumni: 1-on-1 Mock Interview Conducted via Video Call
    Alumni->>System: Submit 5-Star Scorecard (Technical, Communication, Verdict)
    System->>Student: Unlock Scorecard Analytics & Update Student Profile
```

---

## 🛠️ Tech Stack & Architecture

<div align="center">
  <img src="https://img.shields.io/badge/Next.js%2015-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/MongoDB%20Atlas-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/TailwindCSS%20v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="TailwindCSS v4" />
</div>

<br/>

### Core Architecture Highlights

* **Framework:** Native Next.js 15 (App Router) + React 19.
* **Unified API Catch-All Route:** Embedded Express Serverless router mounted at `src/app/api/[...route]/route.js`.
* **Database & ORM:** MongoDB Atlas connected via Mongoose 8 ORM.
* **Authentication & Security:** JSON Web Tokens (JWT), `bcrypt` password encryption, rate-limiting, and express-validator sanitization.
* **UI & Design System:** TailwindCSS v4, Chakra UI v3, Glassmorphism design tokens, Framer Motion animations, Lucide React, FontAwesome 6 icons.
* **File Handling:** Multer disk/memory storage for PDF resume uploads and document attachments.
* **Third-Party Integrations:** SerpAPI (Google Jobs Search API), Jitsi Meet (Video Calls), Nodemailer (SMTP Email Notifications).

---

## 📡 API Endpoints & Services

The Express backend engine handles requests via Next.js serverless API routes. All secured endpoints require an `Authorization: Bearer <JWT_TOKEN>` header.

### 🔑 Authentication (`/api/user`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/user/register` | Public | Register a new Student or Alumni account. |
| `POST` | `/api/user/login` | Public | Authenticate user credentials and return JWT token. |
| `GET` | `/api/user/profile` | Protected | Fetch current logged-in user profile details. |
| `PUT` | `/api/user/profile` | Protected | Update user profile, skills, bio, and social links. |

---

### 🤖 Student & AI Matchmaking (`/api/student`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/student/mentors` | Student | Fetch alumni directory enriched with live AI match scores. |
| `GET` | `/api/student/smart-matches` | Student | Retrieve top 5 recommended alumni based on 5-pillar algorithm. |
| `POST` | `/api/student/match-preferences` | Student | Update target roles & skills to recalculate match rankings. |

---

### 💼 Job Referral Portal (`/api/referrals`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/referrals/request` | Student | Submit job referral request with pitch note and PDF resume. |
| `GET` | `/api/referrals/student` | Student | View student's submitted referral requests & status history. |
| `GET` | `/api/referrals/alumni` | Alumni | Fetch alumni's incoming referral request queue. |
| `PUT` | `/api/referrals/:id/status` | Alumni | Accept or decline referral request with custom feedback. |

---

### 🎯 Mock Sessions & Scorecards (`/api/mock-sessions`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/mock-sessions/book` | Student | Book a 1-on-1 mock interview with pre-call questionnaire. |
| `GET` | `/api/mock-sessions/student` | Student | View student's upcoming mock sessions & evaluation scorecards. |
| `GET` | `/api/mock-sessions/alumni` | Alumni | View alumni's mock interview appointments queue. |
| `POST` | `/api/mock-sessions/:id/scorecard` | Alumni | Submit post-session 5-star performance scorecard evaluation. |

---

### 💼 Jobs & Opportunities (`/api/jobs`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/jobs` | Protected | Fetch alumni-posted opportunities & job listings. |
| `POST` | `/api/jobs` | Alumni | Create a new job or internship opportunity. |
| `GET` | `/api/jobs/google-jobs` | Protected | Fetch live external job listings via SerpAPI Google Jobs integration. |

---

### 🌐 Events & Webinars (`/api/events`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/events` | Protected | Fetch upcoming webinars, career panels, and AMAs. |
| `POST` | `/api/events` | Alumni/Admin | Host a new webinar or community event. |
| `POST` | `/api/events/:id/register` | Student | Register for an upcoming webinar event. |

---

### 🗣️ Community Forum (`/api/forum`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/forum` | Protected | Get community forum posts with category filtering. |
| `POST` | `/api/forum` | Protected | Create a new discussion post. |
| `PUT` | `/api/forum/:id/vote` | Protected | Upvote or downvote a forum discussion post. |
| `POST` | `/api/forum/:id/comment` | Protected | Add a threaded comment to a forum post. |

---

## 🗄️ Database Schemas & Data Dictionary

ConnectAlum utilizes **11 Mongoose Schemas** in MongoDB Atlas:

| Model File | Collection | Key Fields | Purpose & Description |
| :--- | :--- | :--- | :--- |
| [`userModel.js`](file:///d:/Connect-Alum/models/userModel.js) | `users` | `name`, `email`, `role`, `skills`, `targetRoles`, `targetCompanies`, `company`, `department`, `voiceIntroUrl` | Primary identity store for Students, Alumni, and Admins. |
| [`ReferralRequest.js`](file:///d:/Connect-Alum/models/ReferralRequest.js) | `referralrequests` | `studentId`, `alumniId`, `targetCompany`, `jobTitle`, `jobLink`, `pitchNote`, `resumeUrl`, `status` | Trackable job referral portal requests. |
| [`MockSession.js`](file:///d:/Connect-Alum/models/MockSession.js) | `mocksessions` | `studentId`, `alumniId`, `sessionCategory`, `preCallQuestionnaire`, `scorecard`, `meetingLink`, `status` | 1-on-1 mock interviews & 5-star performance scorecards. |
| [`Appointment.js`](file:///d:/Connect-Alum/models/Appointment.js) | `appointments` | `studentId`, `alumniId`, `date`, `time`, `topic`, `description`, `meetingLink`, `status` | 1-on-1 office hours & Jitsi video call bookings. |
| [`Message.js`](file:///d:/Connect-Alum/models/Message.js) | `messages` | `sender`, `receiver`, `content`, `fileUrl`, `fileName`, `fileType`, `read`, `createdAt` | 1-to-1 direct messaging threads with document attachments. |
| [`MentorshipRequest.js`](file:///d:/Connect-Alum/models/MentorshipRequest.js) | `mentorshiprequests` | `studentId`, `alumniId`, `status`, `note` | Mentorship network connection requests. |
| [`jobPostModel.js`](file:///d:/Connect-Alum/models/jobPostModel.js) | `jobposts` | `title`, `company`, `location`, `salary`, `skillsRequired`, `postedBy`, `type` | Alumni-posted job & internship board. |
| [`eventModel.js`](file:///d:/Connect-Alum/models/eventModel.js) | `events` | `title`, `description`, `speaker`, `date`, `registerLink`, `registeredUsers`, `postedBy` | Webinars, Ask-Me-Anything sessions, and panels. |
| [`ForumPost.js`](file:///d:/Connect-Alum/models/ForumPost.js) | `forumposts` | `title`, `content`, `author`, `category`, `upvotes`, `downvotes`, `comments` | Community Q&A forum & discussion threads. |
| [`Notification.js`](file:///d:/Connect-Alum/models/Notification.js) | `notifications` | `user`, `type`, `title`, `message`, `link`, `read`, `createdAt` | Real-time in-app notification engine. |
| [`mentorModel.js`](file:///d:/Connect-Alum/models/mentorModel.js) | `mentors` | `userId`, `bio`, `company`, `position`, `experience`, `rating` | Legacy mentor details cache. |

---

## 📂 Repository Structure

```text
Connect-Alum/
├── config/                   # System Configuration
│   └── db.js                 # MongoDB Atlas Mongoose Connection Handler
│
├── controllers/              # Express Controller Business Logic
│   ├── alumniController.js   # Alumni metric calculations & requests logic
│   ├── eventController.js    # Webinar & event management handlers
│   ├── forumController.js    # Community forum & comment logic
│   ├── mentorController.js   # Mentor profiles logic
│   ├── mentorshipController.js # Connection request handlers
│   ├── mockSessionController.js # Booking & scorecard submission logic
│   ├── notificationController.js # User alerts & read status logic
│   ├── referralController.js # Referral workflow & resume handling
│   ├── studentController.js  # Student dashboard & AI matchmaking calculation
│   └── userController.js     # JWT auth, login, register & profile handlers
│
├── models/                   # Mongoose Database Schemas (11 Collections)
│   ├── Appointment.js        # 1-on-1 Office Hours Schema
│   ├── ForumPost.js          # Community Q&A Schema
│   ├── MentorshipRequest.js  # Network Connection Request Schema
│   ├── Message.js            # Direct Chat Messaging Schema
│   ├── MockSession.js        # Mock Interviews & Scorecards Schema
│   ├── Notification.js       # Live Alerts Engine Schema
│   ├── ReferralRequest.js    # Job Referral Portal Schema
│   ├── eventModel.js         # Webinars & Events Schema
│   ├── jobPostModel.js       # Alumni Job Board Schema
│   ├── mentorModel.js        # Mentor Metadata Schema
│   └── userModel.js          # Master User Schema (Student/Alumni/Admin)
│
├── middleware/               # Express Guard Middlewares
│   ├── auth.js               # JWT Token Verification Middleware
│   ├── rateLimiter.js        # Express Rate Limiting Engine
│   ├── roleMiddleware.js     # Role-Based Access Control Guards (Student/Alumni)
│   ├── upload.js             # Multer File Upload Handler (PDF/Word Docs)
│   └── validators.js         # Request Body Input Sanitizers
│
├── routes/                   # Express Router Definitions
│   ├── alumniRoute.js        # Legacy Alumni Endpoints
│   ├── alumniRoutes.js       # Alumni Portal Board Routes
│   ├── eventRoutes.js        # Event Endpoints
│   ├── forumRoute.js         # Forum Endpoints
│   ├── jobRoute.js           # Jobs & SerpAPI Endpoints
│   ├── mentorRoute.js        # Mentor Endpoints
│   ├── mentorshipRoute.js    # Mentorship Connection Endpoints
│   ├── mockSessionRoutes.js  # Mock Session & Scorecard Routes
│   ├── notificationRoute.js  # Notification Endpoints
│   ├── referralRoutes.js     # Job Referral Routes
│   ├── studentRoutes.js      # Student & Matchmaking Routes
│   └── userRoute.js          # User Auth Routes
│
├── src/                      # Next.js 15 & React 19 Frontend Codebase
│   ├── app/                  # Next.js App Router Structure
│   │   ├── api/[...route]/   # Express API Catch-All Serverless Bridge
│   │   ├── layout.jsx        # Root Layout Definition
│   │   └── page.jsx          # Next.js Landing Entry
│   ├── components/           # Modular UI Components (Navbar, Modals, Audio Player)
│   ├── context/              # Global React Context Store (StoreContext)
│   ├── layouts/              # Protected Student & Alumni Layout Wrappers
│   ├── views/ / pages/       # Portal Views (MentorsBrowser, Referrals, Analytics)
│   ├── App.jsx               # Master SPA Client Router
│   ├── index.css             # TailwindCSS v4 & Glassmorphism Design System
│   └── main.jsx              # React Vite Entry Wrapper
│
├── utils/                    # Helper Utility Modules
│   ├── email.js              # Modern Responsive HTML Nodemailer Email Service
│   ├── reminderCron.js       # Automated 5-Minute Pre-Call Reminder Daemon
│   ├── fileHandler.js        # Upload Sanitization Helpers
│   ├── matchmakingService.js # 5-Pillar Weighted Similarity Formula Execution
│   └── videoCall.js          # Unlimited Video Room Link Helpers
│
├── architecture/             # Architectural Blueprint Markdown Guides (16 Files)
├── docs/                     # Technical & Architecture Guides (API, Setup, Video Calling)
├── features/                 # Modular Feature Showcases (16 Files)
├── public/                   # Static Banner & Profile Images
├── assests/                  # Application Screenshots & Video Media
├── package.json              # Dependencies & Scripts
├── .env.example              # Environment Configuration Template
└── README.md                 # Project Documentation
```

---

## 📸 Screenshots & Showcase

### 1. Student Portal — Directory & Live AI Compatibility Badges
<img src="./assests/student_dashboard_ss.png" alt="Student Dashboard Screenshot" width="850"/>

<br/>

### 2. Alumni Portal — Real-Time Analytics & Mentorship Dashboard
<img src="./assests/alumini_analytics_dashboard.png" alt="Alumni Analytics Screenshot" width="850"/>

<br/>

### 3. Mentorship Connection & Direct Chat Interface
<img src="./assests/mentorship_ss.png" alt="Mentorship & Chat Screenshot" width="850"/>

<br/>

### 4. Real-Time In-App Notification Center & Referral Board
<img src="./assests/live_notification_ss.png" alt="Live Notifications Screenshot" width="850"/>

---

## 🚀 Installation & Setup

### Prerequisites
* **Node.js** (v18.0.0+ recommended) and **npm**
* **MongoDB Atlas** database connection string (or local MongoDB server)

---

### Step-by-Step Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/ankush850/Connect-Alum.git
   cd Connect-Alum
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the project root based on `.env.example`:
   ```env
   # Server Port Configuration
   PORT=4000
   FRONTEND_URL=http://localhost:3000

   # Database Connection (MongoDB Atlas)
   MONGO_URI="mongodb+srv://<username>:<password>@cluster.mongodb.net/connectalum?retryWrites=true&w=majority"

   # Security & Authentication
   JWT_SECRET="your-super-secret-jwt-key"

   # Third-party Integrations
   SERP_API_KEY="your_serp_api_key_here"
   EMAIL_USER="your-email@gmail.com"
   EMAIL_PASS="your-app-specific-password"

   # Frontend Next.js Public Variable (Leave empty for relative serverless calls)
   NEXT_PUBLIC_BACKEND_URL=""
   ```

4. **Launch Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your web browser.

5. **Build for Production:**
   ```bash
   npm run build
   npm start
   ```

---

## 🌐 Cloud Deployment & Production

ConnectAlum is built with Next.js 15 App Router and can be deployed to any standard hosting provider (Vercel, Render, AWS, Railway, Docker, or self-hosted Node.js server):

1. **Build & Start:**
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
2. **Environment Variables:** Configure `MONGO_URI`, `JWT_SECRET`, `SERP_API_KEY`, `EMAIL_USER`, `EMAIL_PASS` in your host's environment settings.
3. The embedded Express backend automatically executes via Next.js catch-all routes at `/api/*`.

---

## 🔧 Troubleshooting & FAQ

<details>
<summary><strong>Q: Why do SerpAPI Google Jobs queries fail with HTTP 400 Bad Request?</strong></summary>
<p>SerpAPI rejects search queries with <code>location=Remote</code>. ConnectAlum's backend route (<code>jobRoute.js</code>) automatically sanitizes requests containing <code>Remote</code> by extracting the location keyword and appending it to the query parameter (e.g. <code>q: "Software Engineer remote"</code>).</p>
</details>

<details>
<summary><strong>Q: How does Express run inside Next.js App Router without a separate server?</strong></summary>
<p>ConnectAlum uses Next.js App Router catch-all route at <code>src/app/api/[...route]/route.js</code> which wraps the Express application instance inside Next.js HTTP Request/Response handlers, supporting both standalone Node.js execution and serverless cloud functions.</p>
</details>

<details>
<summary><strong>Q: How do I test the 5-Pillar AI Matchmaking algorithm?</strong></summary>
<p>Log in as a Student, navigate to the Alumni Directory, and click <strong>🤖 Adjust AI Match Goals</strong>. Modify target roles and technical skills, then click <strong>Recalculate AI Matches</strong> to watch compatibility badges update dynamically.</p>
</details>

---



