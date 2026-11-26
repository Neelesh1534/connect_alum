# 👨‍💼 Alumni Directory & Mentorship Network

## Overview
ConnectAlum's Alumni Directory enables students to browse verified alumni mentors, search by company or tech stack, view AI compatibility percentages, and initiate 1-click connections.

## Key Capabilities
- **Filtering & Search**: Search by name, company, role, skills, or filter by top AI compatibility score.
- **Connection Workflow**:
  - Student clicks `Connect` -> Sends `MentorshipRequest` with customized introduction note.
  - Alumni approves or rejects from `AlumniRequests.jsx`.
- **Direct Messaging**: Once connected, student and alumni can send instant messages with text and file attachments.

## Components & Files
- `frontend/src/pages/Student/MentorsBrowser.jsx`
- `backend/controllers/studentController.js`
- `backend/controllers/mentorshipController.js`
- `backend/models/MentorshipRequest.js`
- `backend/models/Message.js`
