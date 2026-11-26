# Feature Plan 09: Community Discussion Forum & Knowledge Base

## 🎯 Feature Overview
A collaborative knowledge exchange platform where students can ask career questions, get advice from alumni across multiple companies, and discuss interview experiences, salary negotiation, and graduate school admissions.

---

## 🗄️ Database Schema (`models/ForumPost.js`)

```javascript
const forumPostSchema = new mongoose.Schema({
    author: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    title: { type: String, required: true },
    content: { type: String, required: true },
    tags: { type: [String], default: [] },
    category: { 
        type: String, 
        enum: ["Career Advice", "Interview Prep", "Higher Studies", "Referrals", "General"], 
        default: "General" 
    },
    upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
    replies: [{
        author: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
        upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }]
    }],
    isResolved: { type: Boolean, default: false }
}, { timestamps: true });

// Compound Indexes for fast topic filtering & trending sort
forumPostSchema.index({ category: 1, createdAt: -1 });
forumPostSchema.index({ tags: 1 });
```

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/forum/posts` | JWT | Fetch discussions with search & tag filtering |
| `POST` | `/api/forum/posts` | JWT | Create a new discussion thread |
| `POST` | `/api/forum/posts/:id/reply` | JWT | Add reply to a discussion |
| `PUT` | `/api/forum/posts/:id/upvote` | JWT | Toggle upvote on post |

---

## 🖥️ UI & Interaction Design

- **Thread List:** Filterable by "Trending", "Latest", "Unanswered", and Topics.
- **Rich Editor:** Markdown formatting support with code blocks and list formatting.
- **Verified Mentor Badge:** Alumni responses display an official "Alumni Verified" ribbon.
