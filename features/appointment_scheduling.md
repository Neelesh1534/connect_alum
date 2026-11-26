# 📅 Appointment Scheduling & Jitsi Video Call System

ConnectAlum provides a complete 1-on-1 coaching appointment booking system paired with real-time **Jitsi Meet** video call integration. This feature allows students to schedule dedicated coaching sessions with verified alumni mentors and launch browser-embedded video calls seamlessly.

---

## 🎯 Key Features & Functionality

1. **Structured Booking Modal**:
   - Students select a target date, time slot, coaching topic, and detailed agenda.
   - Attachments: Upload resume and passport/profile photos (supports base64 conversion or static multipart upload via `Multer`).

2. **Alumni Appointment Dashboard**:
   - Alumni view incoming pending appointment requests.
   - Approve or decline requests with custom notes.

3. **Auto-Generated Jitsi Video Call Link**:
   - Upon approval, the backend automatically generates a unique meeting URL (`https://meet.jit.si/connectalum-[appointment_id]`).
   - Both student and alumni dashboards render an interactive **Join Video Call** button that launches the meeting within a modal or dedicated tab.

4. **Real-time Event Notifications**:
   - Automated in-app notifications and email dispatch (`sendAppointmentEmail`) alert mentors upon new requests and notify students upon approval/rejection or call join events.

---

## 🔄 Appointment & Video Call Workflow

```text
[Student] ────────► (1. POST /api/student/book-appointment: Topic, Date, Time)
    │
    ▼
[Express API] ────► (2. Saves Appointment in MongoDB: status = 'pending')
    │
    ▼
[Email Engine] ───► (3. Dispatches HTML booking request alert to Alumni)
    │
    ▼
[Alumni Portal] ──► (4. Alumni reviews request & clicks Approve)
    │
    ▼
[Express API] ────► (5. PATCH /api/alumni-role/appointments/:id: status = 'approved')
    │
    ▼
[Jitsi & DB] ─────► (6. Generates unique Jitsi room URL: https://meet.jit.si/connectalum-[id])
    │
    ▼
[Live Meeting] ───► (7. Student & Alumni join embedded HD Video Call)
```


---

## 🗄️ Database Model (`models/Appointment.js`)

```javascript
const appointmentSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    alumniId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date:      { type: String, required: true },
    time:      { type: String, required: true },
    topic:     { type: String, required: true },
    description:{ type: String, required: true },
    status:    { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    meetingLink: { type: String, default: '' },
    resume:    { type: String, default: '' },
    photo:     { type: String, default: '' }
}, { timestamps: true });
```

---

## 📡 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/student/book-appointment` | Student | Submit a new appointment request with optional file attachment. |
| `GET` | `/api/student/appointments` | Student | Fetch all appointments submitted by student. |
| `POST` | `/api/student/appointments/:id/join` | Student | Notify mentor that student joined the video room. |
| `GET` | `/api/alumni-role/appointments` | Alumni | Fetch incoming appointment queue for logged-in alumni. |
| `PATCH` | `/api/alumni-role/appointments/:id` | Alumni | Approve or decline appointment; generates Jitsi room URL on approval. |
| `POST` | `/api/alumni-role/appointments/:id/join` | Alumni | Notify student that mentor has joined the video call. |

---

## 💡 Tech & Architecture Highlights

- **Jitsi Meet Embed**: Uses `https://meet.jit.si/` dynamic room IDs tied to appointment Mongo IDs to eliminate meeting code overlap.
- **Base64 to Static Disk Helper**: Optional utility `saveBase64File()` saves heavy file uploads safely to `/uploads/` to prevent MongoDB 16MB document size bloat.
- **Email Transporter Backup**: Integrated with `nodemailer` transporter to dispatch automated HTML appointment invitations.
