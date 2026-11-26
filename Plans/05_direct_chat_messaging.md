# Feature Plan 05: Real-time Direct Chat & Document Sharing

## 🎯 Feature Overview
Enables threaded 1-on-1 messaging between connected students and alumni mentors. Supports document attachments (PDFs, code snippets, images), unread badge counts, message search, and typing indicators.

---

## 🏗️ Architectural Flow
```mermaid
sequenceDiagram
    autonumber
    actor UserA as Sender
    actor UserB as Receiver
    participant API as Messages API
    participant DB as MongoDB Atlas

    UserA->>API: POST /api/student/messages/send (receiverId, content, attachment)
    API->>DB: Save Message Document
    API->>DB: Update Unread Count for Receiver
    API->>UserA: Return 200 OK with Message Object
    UserB->>API: GET /api/student/messages/conversation/:userId
    API->>DB: Fetch thread sorted by timestamp
    API->>DB: Mark unread messages as read
    API->>UserB: Render Thread
```

---

## 🗄️ Database Schema (`models/Message.js`)

```javascript
const messageSchema = new mongoose.Schema({
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    content: { type: String, default: "" },
    fileUrl: { type: String, default: "" },
    fileName: { type: String, default: "" },
    fileType: { type: String, default: "" }, // "application/pdf", "image/png"
    read: { type: Boolean, default: false },
    timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

// Compound Indexes for fast chat rendering
messageSchema.index({ sender: 1, receiver: 1, timestamp: 1 });
messageSchema.index({ receiver: 1, sender: 1, timestamp: 1 });
```

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/student/messages/conversations` | JWT | Get recent chat threads list with last message & unread badge |
| `GET` | `/api/student/messages/conversation/:userId` | JWT | Fetch message history between two users |
| `POST` | `/api/student/messages/send` | JWT | Send text or file attachment message |

---

## 🖥️ UI & Interaction Design

- **Split View Layout:** Left sidebar for active conversations, right pane for full-height chat thread.
- **Attachment Preview:** In-line thumbnail for images, icon + download link for PDFs/DOCX.
- **Auto-scroll:** Automatically scrolls to the newest message on incoming/sent message.
