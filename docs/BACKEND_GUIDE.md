# ⚙️ Backend Developer Guide

The ConnectAlum backend is built with **Node.js**, **Express.js**, and **MongoDB** using ES Modules (`import/export`).

---

## 📁 Directory Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection using Mongoose
├── controllers/              # Business logic handlers
│   ├── userController.js     # User registration, login, profile updates
│   ├── jobController.js      # Job & internship postings
│   ├── referralController.js # Job referral requests & evaluation
│   └── mockController.js     # Mock interview booking & scorecards
├── middleware/
│   └── auth.js               # JWT verification middleware
├── models/                   # Mongoose data schemas
│   ├── userModel.js          # Unified Student/Alumni schema
│   ├── jobModel.js           # Job posting schema
│   ├── referralModel.js      # Job referral request schema
│   ├── mockSessionModel.js   # Mock session & scorecard schema
│   └── notificationModel.js  # Real-time notification schema
├── routes/                   # Express router handlers
├── uploads/                  # Static file uploads (resumes, voice clips, avatars)
└── server.js                 # Express app initialization & server entry point
```

---

## 🗄️ Database Schemas Overview

### 1. User Schema (`userModel.js`)
Stores both Students and Alumni differentiated by the `role` enum field:
- **Core Fields**: `name`, `email`, `password`, `role`, `department`, `gradYear`, `bio`, `photo`
- **Alumni Fields**: `company`, `currentRole`, `experienceYears`, `linkedinUrl`, `skills`, `voiceIntroUrl`
- **Student Fields**: `targetRole`, `targetCompany`, `skills`, `interests`, `resumeUrl`

### 2. Job Referral Schema (`referralModel.js`)
- `studentId` (Ref to User)
- `alumniId` (Ref to User)
- `company`, `jobTitle`, `jobUrl`, `jobIdOrCode`, `pitch`, `resumeUrl`
- `status`: Enum (`pending`, `accepted`, `rejected`)
- `feedback`: String note provided by alumni upon accepting/declining

### 3. Mock Session Schema (`MockSession.js`)
- `studentId`, `alumniId` (Refs to User)
- `sessionCategory`, `title`, `durationMinutes`, `date`, `time`
- `preCallQuestionnaire`: `{ targetRole, targetCompany, focusAreas, experienceLevel, resumeUrl }`
- `status`: Enum (`pending`, `scheduled`, `completed`, `declined`)
- `meetingLink`: Google Meet / Zoom link
- `scorecard`: `{ overallRating, technicalScore, communicationScore, problemSolvingScore, resumeImpactScore, keyStrengths, areasForImprovement, verdict, detailedFeedback }`

### 4. Appointment Schema (`Appointment.js`)
- `studentId`, `alumniId` (Refs to User)
- `date`, `time`, `topic`, `description`
- `status`: Enum (`pending`, `approved`, `rejected`)
- `meetingLink`: Auto-generated Jitsi Meet URL (`https://meet.jit.si/connectalum-[id]`)
- `resume`, `photo`: Base64 strings or static `/uploads/` paths

### 5. Direct Message Schema (`Message.js`)
- `sender`, `receiver` (Refs to User)
- `content`, `fileUrl`, `fileName`, `fileType`
- `timestamp`: Date

### 6. Mentorship Request Schema (`MentorshipRequest.js`)
- `studentId`, `alumniId` (Refs to User)
- `status`: Enum (`pending`, `accepted`, `rejected`)
- `note`: Personalized introductory note from student

### 7. OTP Schema (`otpModel.js`)
- `email`: String (Recipient email address)
- `otp`: String (6-digit hashed/plaintext verification code)
- `purpose`: Enum (`signup`, `login_security`, `password_reset`)
- `tempUserData`: Temporary unverified registration payload (with hashed password)
- `createdAt`: Date with TTL Index (`expires: 600`) for automatic 10-minute self-destruction

---

## 🛠️ Backend Utility Services (`utils/`)

| Utility | File Path | Functionality |
| :--- | :--- | :--- |
| **Email & OTP Carrier** | `utils/email.js` | Dispatches glassmorphic Nodemailer HTML emails for OTP codes, appointment requests, call alerts, and 5-minute pre-call countdowns. |
| **File Handler** | `utils/fileHandler.js` | Converts Base64 file attachments to disk files in `/uploads/` to prevent MongoDB 16MB bloat. |
| **AI Matchmaking** | `utils/matchmakingService.js` | Implements the 5-pillar similarity scoring formula ($65\% - 99\%$) across skills, roles, and companies. |
| **Reminder Cron** | `utils/reminderCron.js` | Background scheduler scanning MongoDB every 60 seconds to fire 5-minute pre-call reminders to students and alumni. |


