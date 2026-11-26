# Feature Plan 08: Events & Workshop Management System

## 🎯 Feature Overview
Enables alumni and institution coordinators to host virtual career workshops, webinars, AMA (Ask-Me-Anything) sessions, and campus meetups. Students can browse upcoming events, RSVP with one click, and access calendar invites and live session links.

---

## 🗄️ Database Schema (`models/eventModel.js`)

```javascript
const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { 
        type: String, 
        enum: ["Webinar", "Workshop", "AMA", "Networking", "Career Fair"], 
        required: true 
    },
    speaker: {
        name: { type: String, required: true },
        role: { type: String, required: true },
        company: { type: String, required: true },
        avatar: { type: String, default: "" }
    },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    durationMinutes: { type: Number, default: 60 },
    meetingUrl: { type: String, default: "" },
    capacity: { type: Number, default: 100 },
    attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
    bannerImage: { type: String, default: "" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }
}, { timestamps: true });
```

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/events` | Public / JWT | List upcoming events with RSVP counts |
| `POST` | `/api/events` | Alumni / Admin | Create a new event or workshop |
| `POST` | `/api/events/:id/rsvp` | Student | RSVP or un-RSVP to an event |
| `GET` | `/api/events/:id` | JWT | Get single event details and attendee roster |

---

## 🖥️ Frontend UI

- **Routes:** `src/app/student/events/page.jsx` & `src/app/alumni/events/page.jsx`
- **Features:**
  - Dynamic event category filtering (Webinars, Tech Workshops, AMAs).
  - Countdown timer to event start.
  - "Add to Google Calendar / Outlook" (`.ics`) download link.
  - One-click RSVP status toggle.
