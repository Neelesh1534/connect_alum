# 💼 Structured Job Referral Request Portal

## Problem Statement
Traditional job referral requests often occur via unstructured LinkedIn DMs or emails. Students miss essential details (job links, referral codes, tailored pitches), while alumni receive cluttered inboxes.

## Solution Architecture
ConnectAlum introduces a formal Job Referral Request workflow:

### Key Components
- **`ReferralRequest` Mongoose Model** (`backend/models/ReferralRequest.js`):
  - Stores `studentId`, `alumniId`, `company`, `jobTitle`, `jobUrl`, `jobIdOrCode`, `pitch`, `resumeUrl`, and `status` (`pending`, `accepted`, `rejected`).
- **`referralController.js` & `referralRoutes.js`**:
  - `POST /api/referrals/request`: Validates and submits referral requests.
  - `GET /api/referrals/student`: Fetches student request status list.
  - `GET /api/referrals/alumni`: Fetches alumni incoming referral queue.
  - `PUT /api/referrals/:id/status`: Updates referral status with feedback.
- **Frontend Components**:
  - `RequestReferralModal.jsx`: Modal for students to craft referral submissions.
  - `StudentReferrals.jsx`: Live tracking table with status badges and feedback tooltips.
  - `AlumniReferrals.jsx`: Alumni dashboard to review pitches, download resumes, and accept/reject referrals.
