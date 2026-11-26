# ✉️ Automated Email Notification & Reminder Service

ConnectAlum includes an automated transactional email service built with **Nodemailer**, Express, and background cron schedules. It ensures alumni mentors and students receive real-time, beautifully designed HTML emails for platform events, coaching bookings, live video call requests, and automated 5-minute pre-call countdowns.

---

## 🎯 Key Features & Functionality

1. **Modern Dark-Mode HTML Templates**:
   - Formatted inline HTML templates featuring platform branding, status badges, dynamic meeting metadata, agenda, candidate questionnaire, and direct 1-click CTA buttons.

2. **Automated 5-Minute Pre-Call Reminder Daemon**:
   - Sweeps MongoDB every 60 seconds for sessions starting in ~5 minutes.
   - Dispatches dual HTML reminder emails to both Student and Alumni with countdown alerts and meeting room access links.

3. **Instant Live Video Call Alerts**:
   - When a student enters the call room or requests the mentor to start, an urgent HTML email is dispatched immediately to the Alumni's inbox (`🎥 URGENT: [Student Name] is waiting in the video call room`).

4. **Nodemailer SMTP Transporter**:
   - Uses Nodemailer configured for standard SMTP email providers (e.g., Gmail, SendGrid, Amazon SES).
   - Environment variable configuration via `EMAIL_USER` and `EMAIL_PASS`.

5. **Simulated Sandbox Fallback**:
   - Built-in fail-safe protection: If `EMAIL_USER` is unconfigured or set to placeholder value, the service automatically logs a warning without throwing runtime errors or crashing API calls.

---

## 🔔 Supported Notification Types

| Event Trigger | Recipient | Email Subject / Content |
| :--- | :--- | :--- |
| **New Appointment Request** | Alumni Mentor | Alerts mentor of student coaching request, agenda details, and proposed date/time. |
| **Appointment Approval** | Student | Notifies student when mentor accepts appointment and provides direct meeting room link. |
| **Live Call Join Request** | Alumni Mentor | Urgent alert sent when student joins the room, prompting mentor to join immediately. |
| **5-Minute Pre-Call Reminder** | Student & Alumni | Automated countdown reminder with prep checklist and 1-click join button. |
| **Mock Interview Booking** | Alumni Mentor | Alerts mentor of booked mock interview with target role, company, and focus areas. |
| **Mock Interview Confirmed** | Student | Confirms mock interview schedule with date, time, and video room link. |

---

## ⚙️ Environment Configuration

```env
EMAIL_USER=your_official_email@gmail.com
EMAIL_PASS=your_app_specific_password
FRONTEND_URL=https://connectalum.edu
```
