# 🎙️ Voice & Audio Introduction Clips

## Overview
The **Voice & Audio Introduction Clips** feature enables alumni mentors to record or paste a 30-second audio clip introducing their mentorship focus, career journey, and technical expertise. Current students can play these voice introductions directly on mentor cards in the Alumni Directory.

---

## Key Capabilities

1. **Alumni Profile Management**:
   - Audio Intro URL input field inside [Profile.jsx](file:///d:/Connect-Alum/frontend/src/pages/Profile/Profile.jsx) and [ProfileSection.jsx](file:///d:/Connect-Alum/frontend/src/pages/Alumni/ProfileSection.jsx).
   - Supports MP3, WAV, WebM audio file links and voice note URLs.

2. **Glassmorphic Audio Player Widget**:
   - Interactive player component [AudioPlayerCard.jsx](file:///d:/Connect-Alum/frontend/src/components/Audio/AudioPlayerCard.jsx).
   - Play/Pause toggle control with hover animations.
   - Pulsing soundwave equalizer animation during playback.
   - Real-time timestamp counter (`0:00 / 0:30`).

3. **Alumni Directory Integration**:
   - Rendered directly on mentor cards in [MentorsBrowser.jsx](file:///d:/Connect-Alum/frontend/src/pages/Student/MentorsBrowser.jsx).

---

## Technical Stack & Schemas

### Backend Schema (`userModel.js`)
```javascript
const userSchema = new mongoose.Schema({
    // ...
    audioIntroUrl: { type: String, default: "" },
});
```

### Endpoints
- `POST /api/user/upload-audio-intro` — Updates logged-in user's `audioIntroUrl`.
- `POST /api/user/update-profile` — Saves `audioIntroUrl` alongside user profile details.
