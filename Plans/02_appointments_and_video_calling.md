# Feature Plan 02: Appointment Booking & HD Video Calling

## 🎯 Feature Overview
Enables students to book structured 1-on-1 mentorship appointments with alumni. Features automated conflict detection, resume attachment handling, alumni approval workflows, and instant Jitsi Meet HD video rooms with host guarding.

---

## 🏗️ Architectural Flow
```mermaid
sequenceDiagram
    autonumber
    actor Student
    actor Alumni
    participant Server as Express/Next.js API
    participant DB as MongoDB Atlas
    participant Video as Jitsi Meet Service

    Student->>Server: POST /api/student/book-appointment (Topic, Time, Resume)
    Server->>DB: Check for schedule conflicts
    Server->>DB: Create Appointment (Status: Pending)
    Server->>Alumni: Dispatch In-App Alert & Email
    Alumni->>Server: PUT /api/alumni/appointments/:id/status (Approve)
    Server->>DB: Set Status = Approved, Generate Video Room Link
    Server->>Student: Dispatch Approval Notification with Meeting Link
    Student->>Video: Join Video Call Room (connectalum-[id])
    Alumni->>Video: Join Video Call Room (connectalum-[id])
```

---

## 🗄️ Database Schema (`models/Appointment.js`)

```javascript
const appointmentSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    alumniId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true }, // "14:30"
    topic: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["pending", "approved", "rejected", "completed"], default: "pending" },
    meetingLink: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    resumeName: { type: String, default: "" },
    reminderSent: { type: Boolean, default: false }
}, { timestamps: true });

// Compound Indexes for fast conflict checks & reminders
appointmentSchema.index({ alumniId: 1, date: 1, time: 1 });
appointmentSchema.index({ status: 1, reminderSent: 1, date: 1 });
```

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/student/book-appointment` | Student | Submit booking with conflict validation |
| `GET` | `/api/student/appointments` | Student | View all active & past student appointments |
| `GET` | `/api/alumni/appointments` | Alumni | View pending requests & schedule |
| `PUT` | `/api/alumni/appointments/:id/status` | Alumni | Approve/Reject request & generate Jitsi room |

---

## 📹 Video Call Integration

- **Technology:** Jitsi Meet React SDK (`@jitsi/react-sdk`)
- **Room Generation:** Cryptographically random hash room name: `connectalum-${appointmentId}-${randomSeed}`.
- **Host Guarding:** Student enters a waiting lobby until the mentor (host) joins or approves entry.
- **Controls:** Embedded HD video, screen sharing, audio mute, and live chat within the meeting room.
