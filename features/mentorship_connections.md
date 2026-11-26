# 🤝 Mentorship Network & Connection System

The Mentorship Network is the core connectivity layer of ConnectAlum. It manages connection requests between students and verified alumni, establishing formal mentorship relationships that unlock platform features like direct messaging and 1-on-1 coaching sessions.

---

## 🎯 Key Features & Functionality

1. **Structured Connection Requests**:
   - Students discover alumni via the Directory or AI Matchmaking Engine.
   - Send personalized connection requests with introductory notes.

2. **Connection Status Lifecycle**:
   - Requests transition through three status states: `pending` ➔ `accepted` or `rejected`.
   - Incoming request queues render on the Alumni Dashboard with student profile previews.

3. **Feature Access Gateway**:
   - Accepting a mentorship request unlocks:
     - Bi-directional Direct Messaging with file attachment capabilities.
     - 1-on-1 Coaching Appointment booking privileges.

4. **Notification Dispatch**:
   - Automatic real-time notification generated upon connection acceptance or rejection.

---

## 🔄 Mentorship Connection Flow

```text
[Student] ────────► (1. POST /api/student/connect-mentor with Note & Target Alumni ID)
    │
    ▼
[Express API] ────► (2. Checks for duplicate or existing pending requests)
    │
    ├─► [Already Exists] ──► Returns HTTP 400 Bad Request
    │
    └─► [New Request]    ──► (3. Saves MentorshipRequest record: status = 'pending')
            │
            ▼
        [MongoDB & Alert] ──► (4. Dispatches in-app notification & alert to Alumni)
            │
            ▼
        [Alumni Portal]   ──► (5. PATCH /api/alumni-role/student-requests/:id: status = 'accepted')
            │
            ▼
        [Student Client]  ──► (6. Connection unlocked: Direct Messaging & Booking Enabled)
```


---

## 🗄️ Database Model (`models/MentorshipRequest.js`)

```javascript
const mentorshipRequestSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    alumniId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status:    { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
    note:      { type: String, default: '' },
}, { timestamps: true });
```

---

## 📡 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/student/connect-mentor` | Student | Send a connection request to an alumni mentor. |
| `GET` | `/api/student/connections` | Student | Fetch list of all mentorship requests sent by student. |
| `GET` | `/api/alumni-role/student-requests` | Alumni | Fetch mentorship requests received by alumni. |
| `PATCH` | `/api/alumni-role/student-requests/:id` | Alumni | Accept or decline student connection request. |
