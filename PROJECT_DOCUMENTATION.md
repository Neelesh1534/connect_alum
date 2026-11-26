# ConnectAlum: Comprehensive Technical and Functional Specification

---

## 1. Executive Summary

ConnectAlum is an enterprise-grade full-stack platform designed to facilitate mentorship, structured career acceleration, and networking between higher education students and graduated alumni. Unlike traditional alumni directory databases that serve merely as static contact registries, ConnectAlum implements actionable, programmatic workflows for career guidance, including an AI-powered mentor matchmaking algorithm, formal job referral pipelines, video-enabled mock interview assessments with 5-star rubric scorecards, and live event management.

The platform is constructed using a unified Next.js 15 App Router architecture with an embedded Express serverless API routing layer, backed by MongoDB Atlas and secured through multi-factor email OTP validation and adaptive rate limiting.

---

## 2. System Architecture

### 2.1 Technology Stack Overview

- Frontend Framework: Next.js 15 (App Router), React 19
- Styling and UI Libraries: Tailwind CSS, Chakra UI, HeroUI, Framer Motion, Lucide Icons
- Backend Architecture: Express.js integrated as serverless route handlers (`/api/[...route]`) within Next.js
- Database and Object Modeling: MongoDB Atlas with Mongoose ODM
- Authentication and Encryption: JSON Web Tokens (JWT), Bcrypt password hashing, Nodemailer OTP verification
- Real-Time Communication and Video: Jitsi Meet SDK (`@jitsi/react-sdk`) with host-guarding protocols
- Asset and Media Pipeline: Multer, Cloudinary SDK (PDF resumes, audio voice profiles, profile photos)
- External Integrations: SerpAPI (Google Jobs Engine integration)

### 2.2 Architectural Layers

```mermaid
graph TD
    Client[Client Browser - Next.js 15 / React 19] --> CDN[Vercel / Cloud Edge Network]
    CDN --> NextRouter[Next.js App Router]
    NextRouter --> UIComponents[UI Views and Context Providers]
    NextRouter --> ServerlessEngine[Embedded Express API Engine]
    
    ServerlessEngine --> AuthMiddleware[JWT and Security Middleware]
    AuthMiddleware --> Controllers[Feature Controllers]
    
    Controllers --> MongoStore[(MongoDB Atlas Database)]
    Controllers --> CloudinaryService[Cloudinary Media Storage]
    Controllers --> MailEngine[Nodemailer SMTP Carrier]
    Controllers --> SerpEngine[SerpAPI Jobs Feed]
    
    Client --> JitsiMeet[Jitsi Video Calling Infrastructure]
```

---

## 3. Core Features and Functional Modules

### 3.1 Authentication, Onboarding, and Security Architecture

1. Dual Role Onboarding:
   - Separate, specialized onboarding flows for Students and Alumni.
   - Profile completion captures academic degree, graduation year, target roles, technical skills, current employer, industry domain, and bio.

2. Verified Sign-Up via Email OTP Carrier:
   - Registration triggers a 6-digit numeric One-Time Password (OTP) dispatched through Nodemailer SMTP.
   - OTP records are governed by a MongoDB Time-To-Live (TTL) index set to 10 minutes, with a 60-second cooldown period between resend requests.

3. Adaptive Login Rate Limiting and Brute-Force Defense:
   - Standard IP and account-level rate limiting using `express-rate-limit`.
   - Adaptive security mechanism: Exceeding 5 failed authentication attempts locks direct credential access and requires a secondary Security OTP delivered to the registered email address.

4. Session Management:
   - Stateless JWT tokens stored in HTTP-only/secure cookies or authorization headers with role-based access control (RBAC) middleware verifying Student and Alumni privileges per route.

---

### 3.2 AI-Powered Mentor Matchmaking Algorithm

The matchmaking engine evaluates compatibility between a Student ($S$) and an Alumni Mentor ($A$) using a 5-pillar mathematical formula:

$$\text{MatchScore}(S, A) = 0.35 \cdot S_{\text{skills}} + 0.25 \cdot S_{\text{roles}} + 0.20 \cdot S_{\text{companies}} + 0.10 \cdot S_{\text{academic}} + 0.10 \cdot S_{\text{rating}}$$

#### Pillar Breakdown

| Component | Weight | Calculation Method |
|---|---|---|
| Skill Overlap ($S_{\text{skills}}$) | 35% | Jaccard Similarity Coefficient: $J(A_{\text{skills}}, S_{\text{skills}}) = \frac{\|A_{\text{skills}} \cap S_{\text{skills}}\|}{\|A_{\text{skills}} \cup S_{\text{skills}}\|}$ |
| Target Role Alignment ($S_{\text{roles}}$) | 25% | Normalized string and token matching between student target roles and alumni job title |
| Target Company Match ($S_{\text{companies}}$) | 20% | Exact/Fuzzy matching of alumni employer against student target company list |
| Academic Background ($S_{\text{academic}}$) | 10% | Overlap score based on college department, major, and graduation year proximity |
| Mentor Rating Boost ($S_{\text{rating}}$) | 10% | Normalized average rating score boost for verified mentors with high performance ratings |

#### Match Score Classification

- 90% - 99%: Super Match (High overlap across skills, roles, and target companies)
- 80% - 89%: Strong Match (Solid alignment in technical stack and career direction)
- 70% - 79%: Good Match (Matching background or relevant industry experience)
- 65% - 69%: General Match (Baseline institutional and domain compatibility)

---

### 3.3 Structured Job Referral Pipeline

Standard cold outreach is replaced with a structured referral application workflow.

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant API as ConnectAlum Backend API
    participant DB as MongoDB Atlas
    actor Alumni
    
    Student->>API: Submit Referral Request (Job Link, Job Code, Pitch Note, PDF Resume)
    API->>DB: Create ReferralRequest Document (Status: Pending)
    API->>Alumni: Trigger Notification and Email Alert
    Alumni->>API: Review Application Details and Inspect Resume
    alt Request Accepted
        Alumni->>API: Update Status to Accepted and Provide Internal Submission Notes
        API->>DB: Persist Status Change
        API->>Student: Send Acceptance Notification and Guidance Email
    else Request Declined
        Alumni->>API: Update Status to Declined and Submit Constructive Feedback
        API->>DB: Persist Status Change
        API->>Student: Dispatch Feedback and Recommendation Notification
    end
```

#### Key Capabilities:
- Application Data: Company name, job title, external URL, internal requisition ID, student pitch message, and uploaded PDF resume.
- Status Lifecycle: `Pending` -> `Reviewing` -> `Accepted` / `Declined`.
- Feedback Loop: Mandatory feedback field when declining, ensuring constructive guidance for the student.

---

### 3.4 Mock Interview and Performance Scorecard System

ConnectAlum provides a formal framework for conducting practice technical and behavioral interviews.

#### 1. Booking and Pre-Session Configuration:
- Session categories: Data Structures and Algorithms, System Design, Behavioral / Leadership, Resume Deep Dive.
- Pre-call questionnaire: Students provide target job descriptions, resume links, and specific areas for assessment.

#### 2. Live Session and Host-Guarding Video Protocol:
- Jitsi Meet SDK integration for in-browser HD audio/video.
- Host Guarding: Students entering the room are held in a waiting state until the alumni host approves entry.
- Entry Triggers: System dispatches instant in-app alerts and priority emails when the counterparty enters the meeting.
- Automated Session Reminders: Background cron task dispatches email notifications with direct meeting URLs 5 minutes before scheduled appointments.

#### 3. 5-Star Performance Scorecard Evaluation:
Post-interview, alumni mentors submit a multi-dimensional assessment:
- Technical Competency (1 to 5 Stars)
- Problem Solving and Analytical Depth (1 to 5 Stars)
- Communication and Articulation (1 to 5 Stars)
- Resume and Project Presentation (1 to 5 Stars)
- Qualitative Feedback: Key strengths, areas for improvement, and recommended resources.
- Formal Hiring Verdict: `Strong Hire`, `Hire`, `Needs Practice`, or `No Hire`.

---

### 3.5 Mentorship Connections and Office Hours

- Mentorship Requests: Asynchronous connection requests allowing students to seek guidance on specific topics.
- Office Hours Scheduling: Alumni configure recurring availability windows (days, start time, end time, maximum slot duration).
- Direct Messaging: Text-based messaging channel between connected pairs with support for document attachments (PDF, DOCX).
- Voice Profile Clips: Alumni can upload audio introductions (stored in Cloudinary) that students can play directly on profile cards.

---

### 3.6 Job and Opportunity Board

- Alumni-Posted Opportunities: Exclusive job openings, internships, and research positions posted by verified alumni with direct referral eligibility tags.
- Google Jobs Engine Integration: External job aggregation powered by SerpAPI, allowing students to search live global listings filtered by role, location, and employment type.
- Application Tracking: Students can mark opportunities as applied, saved, or under interview review.

---

### 3.7 Community Forum and Discussions

- Categorized Discussion Channels: Career Advice, Interview Experiences, System Design, General Networking, Campus Life.
- Thread Hierarchy: Root questions/posts with nested threaded responses.
- Voting Engine: Upvote and downvote counters to surface high-signal community answers.

---

### 3.8 Events, Workshops, and Webinars

- Event Hosting: Alumni and administrators can schedule live webinars, panel discussions, and Ask-Me-Anything (AMA) events.
- Registration Pipeline: One-click student registration with automated calendar generation and attendance tracking.
- Video Link Integration: Direct links to virtual broadcast platforms or embedded meeting rooms.

---

## 4. Database Schema Specifications

### 4.1 Primary Entities

#### User / Alumni / Student Model (`userModel.js`, `mentorModel.js`)
- Identity: `name`, `email`, `passwordHash`, `role` (`student`, `alumni`, `admin`), `avatarUrl`, `isVerified`
- Academic: `college`, `department`, `graduationYear`, `degree`
- Professional: `company`, `jobTitle`, `industry`, `experienceYears`, `skills` (Array of Strings), `linkedinUrl`, `githubUrl`
- Preferences: `targetRoles`, `targetCompanies`, `bio`, `voiceBioUrl`
- Metrics: `averageRating`, `totalReviews`, `referralsCompleted`, `mockInterviewsConducted`

#### Referral Request Model (`ReferralRequest.js`)
- Relations: `studentId` (Ref: User), `alumniId` (Ref: User)
- Job Metadata: `companyName`, `jobTitle`, `jobUrl`, `jobCode`
- Application Material: `pitchNote`, `resumeUrl`
- Status: `status` (`pending`, `accepted`, `declined`), `feedbackNote`, `createdAt`, `updatedAt`

#### Mock Session Model (`MockSession.js`)
- Relations: `studentId` (Ref: User), `alumniId` (Ref: User)
- Session Metadata: `sessionType` (`technical`, `system-design`, `behavioral`, `resume-review`), `scheduledTime`, `durationMinutes`, `meetingUrl`, `status` (`scheduled`, `completed`, `cancelled`)
- Candidate Input: `targetRole`, `notes`, `resumeUrl`
- Scorecard:
  - Ratings: `technicalScore`, `problemSolvingScore`, `communicationScore`, `resumeScore` (1 to 5 numeric scale)
  - Qualitative: `strengths`, `improvements`, `detailedNotes`
  - Verdict: `verdict` (`strong-hire`, `hire`, `needs-practice`, `no-hire`)

#### Appointment / Mentorship Model (`Appointment.js`, `MentorshipRequest.js`)
- Relations: `studentId`, `alumniId`
- Scheduling: `dateTime`, `topic`, `message`, `status` (`pending`, `confirmed`, `rejected`, `completed`), `meetingLink`

#### Job Post Model (`jobPostModel.js`)
- Fields: `title`, `company`, `location`, `jobType` (`Full-time`, `Part-time`, `Internship`, `Remote`), `description`, `requirements`, `salaryRange`, `applyUrl`, `postedBy` (Ref: User), `tags`

#### Event Model (`eventModel.js`)
- Fields: `title`, `description`, `hostId` (Ref: User), `category`, `dateTime`, `meetingUrl`, `maxAttendees`, `registeredUsers` (Array of Refs: User)

#### Forum Post Model (`ForumPost.js`)
- Fields: `authorId` (Ref: User), `title`, `content`, `category`, `upvotes` (Array of User IDs), `downvotes` (Array of User IDs), `comments` (Subdocument Array: `authorId`, `text`, `createdAt`)

#### OTP Verification Model (`otpModel.js`)
- Fields: `email`, `otpHash`, `type` (`registration`, `security_login`), `createdAt` (Indexed with TTL: 600 seconds)

---

## 5. API Route Directory

### Authentication & User
- `POST /api/user/register`: Initiate student/alumni registration and dispatch OTP.
- `POST /api/user/verify-otp`: Validate 6-digit OTP and activate account.
- `POST /api/user/login`: Authenticate credentials; enforce rate limit or trigger security OTP.
- `POST /api/user/verify-login-otp`: Complete MFA login following rate-limit trigger.
- `GET /api/user/profile`: Retrieve authenticated user context.
- `PUT /api/user/profile`: Update profile attributes, target goals, and skills.

### Alumni & AI Matching
- `GET /api/alumni`: Retrieve alumni directory with calculated similarity match percentages.
- `GET /api/alumni/:id`: Retrieve detailed alumni profile, voice clip, and ratings.
- `POST /api/alumni/voice-intro`: Upload voice introduction audio file.

### Referrals
- `POST /api/referrals/request`: Submit a new job referral application with resume attachment.
- `GET /api/referrals/student`: List student referral submissions and status updates.
- `GET /api/referrals/alumni`: List incoming referral applications for alumni review.
- `PUT /api/referrals/:id/status`: Update referral status (`accepted` / `declined`) with feedback.

### Mock Interviews
- `POST /api/mock-sessions/book`: Schedule a mock interview session.
- `GET /api/mock-sessions/my-sessions`: Fetch scheduled and past sessions for current user.
- `POST /api/mock-sessions/:id/scorecard`: Submit 5-star rubric evaluation and hiring verdict.
- `GET /api/mock-sessions/:id/scorecard`: Retrieve completed scorecard report.

### Jobs & Events
- `GET /api/jobs`: Fetch internal opportunities and cached external Google Jobs listings.
- `POST /api/jobs/create`: Publish a new opportunity (Alumni role restricted).
- `GET /api/events`: Retrieve upcoming webinars and AMA sessions.
- `POST /api/events/:id/register`: Register for a webinar or event.

### Forum & Communications
- `GET /api/forum/posts`: Query forum threads with category filters and sorting.
- `POST /api/forum/posts`: Publish a new discussion post.
- `POST /api/forum/posts/:id/vote`: Submit upvote or downvote.
- `POST /api/forum/posts/:id/comments`: Post a comment to an existing thread.

---

## 6. Installation, Configuration, and Deployment

### 6.1 Prerequisites
- Node.js version 18.x or higher
- MongoDB Atlas cluster URI
- Cloudinary account credentials
- SMTP service credentials (Gmail App Password, SendGrid, or AWS SES)

### 6.2 Environment Variable Configuration (`.env`)

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/connectalum
JWT_SECRET=your_jwt_private_key_string

# Email Service (Nodemailer)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@domain.com
EMAIL_PASS=your_application_password

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# External Job Engine (Optional)
SERPAPI_API_KEY=your_serpapi_key
```

### 6.3 Setup Commands

```bash
# Clone the repository
git clone <repository_url>
cd Connect-Alum

# Install all dependencies
npm install

# Start development server
npm run dev

# Compile production bundle
npm run build

# Start production server
npm run start
```

---

## 7. Security and Compliance Summary

1. Data Protection: Passwords encrypted via Bcrypt with 10 salt rounds. Sensitive tokens are signed using HMAC-SHA256.
2. Input Sanitization: Incoming payloads are validated and sanitized via `express-validator` and `validator` libraries to prevent NoSQL injection and Cross-Site Scripting (XSS).
3. Network Security: `helmet` HTTP headers protection, CORS policy control, and automated IP-based rate limiting on all public API endpoints.
