# 16. Automated 5-Minute Pre-Call Reminder Cron Service

## 1. Overview
To ensure seamless punctuality and zero missed mentorship sessions or mock interviews, ConnectAlum features an automated background cron daemon (`utils/reminderCron.js`). The daemon runs on a lightweight 60-second polling cadence, scanning for approved appointments and scheduled mock interviews approaching their start time, and simultaneously dispatching rich HTML reminder emails and in-app alerts to both parties.

---

## 2. Core Operational Workflow

```mermaid
flowchart TD
    A[Cron Daemon Interval (Every 60s)] --> B[Fetch Current Timestamp: now]
    B --> C[Query Appointments: status='approved' & reminderSent!=true]
    B --> D[Query MockSessions: status='scheduled' & reminderSent!=true]
    
    C --> E{Session Starts in ~5 Mins?}
    D --> F{Session Starts in ~5 Mins?}

    E -- Yes --> G[Dispatch Rich HTML Email to Student]
    G --> H[Dispatch Rich HTML Email to Alumni]
    H --> I[Create In-App Notifications for Both]
    I --> J[Set reminderSent = true & Save DB]

    F -- Yes --> K[Dispatch Mock Session HTML Email to Student]
    K --> L[Dispatch Mock Session HTML Email to Alumni]
    L --> M[Create In-App Notifications for Both]
    M --> N[Set reminderSent = true & Save DB]

    E -- No --> O[Skip / Wait Next Cycle]
    F -- No --> O
```

---

## 3. Key Technical Specifications

### 3.1 Idempotency & Database Indexing
- To prevent duplicate emails, schemas for `Appointment` and `MockSession` include a boolean flag:
  ```js
  reminderSent: { type: Boolean, default: false }
  ```
- Fast compound indexes ensure sub-millisecond query execution on MongoDB Atlas:
  ```js
  appointmentSchema.index({ status: 1, reminderSent: 1, date: 1 });
  mockSessionSchema.index({ status: 1, reminderSent: 1, date: 1 });
  ```

### 3.2 Time Parsing Logic
Dates stored as ISO dates and times stored as 24-hour string formats (`"09:00"`, `"14:30"`) are parsed dynamically via:
```js
export const parseSessionDateTime = (dateVal, timeStr) => {
    const baseDate = new Date(dateVal);
    const [hours, minutes] = timeStr.trim().split(':').map(Number);
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours, minutes, 0, 0);
};
```

### 3.3 Delivery Window
- Sessions starting within `diffMinutes <= 5.5 && diffMinutes >= -2.0` trigger reminders.
- This accounts for slight network delays or clock skew while ensuring reminders arrive exactly ~5 minutes before session kickoff.

---

## 4. Multi-Channel Output
1. **Student Email**: Formatted with countdown card, mentor profile, prep checklist, and 1-click video join button.
2. **Alumni Email**: Formatted with countdown card, candidate agenda/questionnaire, and 1-click video join button.
3. **In-App Notification**: Stored in MongoDB `Notification` collection with real-time route links `/student/appointments` and `/alumni/appointments`.
