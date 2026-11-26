# 🔔 Real-Time Notifications & Polling Engine

## Overview
ConnectAlum features a notification delivery system that keeps students and alumni updated on important activities across the platform.

## Event Triggers
- New Mentorship Connection Requests
- Referral Request Status Updates (Submitted, Accepted, Rejected)
- Scheduled Mock Session Bookings & Scorecard Submissions
- Forum Replies & Incoming Direct Messages

## Architecture & Files
- **Model**: `backend/models/Notification.js`
- **Controller**: `backend/controllers/notificationController.js`
- **Frontend Dropdown**: Integrated in `frontend/src/components/Navbar/Navbars.jsx` with unread badge dots and popover card notifications.
