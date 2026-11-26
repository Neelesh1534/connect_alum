# 🎥 Video Conferencing & Live Call Integration

## Overview
ConnectAlum integrates an unlimited-time, zero-configuration WebRTC video calling engine powered by embedded Jitsi Meet. The video conferencing suite is tightly coupled with appointment scheduling, mock interview sessions, host-approval security guards, live email alerts, and automated 5-minute pre-call countdown reminders.

---

## Key Capabilities

1. **Unlimited Call Duration:**
   - No 40-minute free-tier timeouts.
   - Built on open-source WebRTC high-definition video pipelines.

2. **Strict Host Approval & Access Guarding:**
   - Students cannot join call rooms unless the session is in an `approved` or `scheduled` status.
   - Prevents uncoordinated calls and protects mentor privacy.

3. **Instant Live Call Alerts:**
   - When a student initiates or enters a video room, an instant in-app notification and an urgent HTML alert email are dispatched to the Alumni with a 1-click Join CTA.

4. **Automated 5-Minute Pre-Call Reminders:**
   - Background cron sweeps MongoDB every 60 seconds.
   - Dispatches rich HTML reminder emails to both Student and Alumni exactly 5 minutes before scheduled session time.

5. **In-App Modal & Popout Flexibility:**
   - Users can participate in calls directly within an embedded modal or open in a focused browser tab.
