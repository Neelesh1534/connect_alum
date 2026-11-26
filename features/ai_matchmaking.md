# 🤖 AI-Powered Smart Mentor Matchmaking Engine

## Overview
Automates mentor discovery by calculating a similarity match percentage (65% to 99%) between a student and every alumni mentor.

## Similarity Formula
- **Skill Overlap (35%)**: Jaccard similarity across technical skill sets.
- **Target Role (25%)**: Matches career aspirations against alumni current positions.
- **Company Relevance (20%)**: Matches student target tech companies.
- **Academic Department (10%)**: Boosts shared major history.
- **Rating Boost (10%)**: Rewards active mentors with high scorecard ratings.

## Files
- `backend/utils/matchmakingService.js`
- `frontend/src/components/Matchmaking/MatchPreferencesModal.jsx`
- `frontend/src/pages/Student/MentorsBrowser.jsx`
