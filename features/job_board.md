# 📑 Job & Internship Board

## Overview
A dual-source job portal combining direct alumni-posted opportunities with live web listings powered by SerpAPI Google Jobs.

## Features
- **Alumni Opportunities**: Alumni post exclusive job openings, internships, and internal referrals (`JobPost` model).
- **SerpAPI Integration**: Fetches live external listings with automatic query sanitization for remote roles.
- **Filtering**: Search by keyword, role type (Job vs Internship vs Referral), and location.

## Components & Files
- `backend/models/jobPostModel.js`
- `backend/routes/jobRoute.js`
- `frontend/src/pages/Jobs/Jobs.jsx`
- `frontend/src/pages/Student/Internships.jsx`
- `frontend/src/pages/Alumni/Opportunities.jsx`
