# 💬 Direct Messaging & Chat System

ConnectAlum features a full 1-to-1 real-time messaging engine that enables connected students and alumni to chat, exchange career advice, share interview resources, and upload file attachments directly within the platform interface.

---

## 🎯 Key Features & Functionality

1. **Security & Access Control**:
   - Direct messaging is restricted exclusively to students and alumni who have an active, accepted mentorship connection (`mentorshipRequestModel` status: `accepted`).
   - Unauthorized messaging attempts return a `403 Forbidden` response.

2. **Conversation Threading**:
   - Automatically aggregates messages into active contact threads ordered by the most recent timestamp.
   - Alumni dashboard lists all students with whom they have an accepted connection or active conversation history.

3. **File Attachments**:
   - Supports uploading PDF documents, resume files, image screenshots, and code snippets.
   - Attachments can be passed as Base64 strings or static file paths. The backend utility `saveBase64File()` extracts Base64 payloads and saves them to the static `/uploads` server directory, returning a sanitized relative URL (`/uploads/file-xyz.pdf`).

4. **Bi-directional Sync**:
   - Integrated with Socket.io / REST polling to deliver incoming messages instantly.

---

## 🔄 Messaging Workflow

```text
[Student] ────────► (1. POST /api/student/message with Receiver ID, Content & Attachment)
    │
    ▼
[Express API] ────► (2. Verifies active mentorship connection status in MongoDB)
    │
    ├─► [No Connection] ──► Returns HTTP 403 Forbidden
    │
    └─► [Connection OK] ──► (3. Processes attachment via saveBase64File() helper)
            │
            ▼
        [Disk & DB]   ────► (4. Saves attachment in /uploads/ & stores Message in MongoDB)
            │
            ▼
        [Alumni Client]───► (5. Real-time message delivery & badge alert update)
```


---

## 🗄️ Database Model (`models/Message.js`)

```javascript
const messageSchema = new mongoose.Schema({
    sender:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content:  { type: String, default: '' },
    fileUrl:  { type: String, default: '' },
    fileName: { type: String, default: '' },
    fileType: { type: String, default: '' },
    timestamp:{ type: Date, default: Date.now }
});
```

---

## 📡 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/student/message` | Student | Send a direct message or attachment to a connected alumni. |
| `GET` | `/api/student/messages/:alumniId` | Student | Fetch full chat transcript between student and specified alumni. |
| `GET` | `/api/alumni-role/conversations` | Alumni | List all active conversation threads and connected students. |
| `GET` | `/api/alumni-role/messages/:studentId` | Alumni | Fetch full chat transcript between alumni and specified student. |
| `POST` | `/api/alumni-role/message` | Alumni | Alumni sends a message or attachment to a connected student. |

---

## 💡 Tech & Architecture Highlights

- **Static File Saving**: Attachments are checked by `saveBase64File()` in `utils/fileHandler.js`. If a Base64 string is received, it decodes and saves the file directly to `/uploads/` to prevent database bloat.
- **Access Guard**: Strictly verifies `mentorshipRequestModel` status before storing any message.
