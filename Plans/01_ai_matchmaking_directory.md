# Feature Plan 01: AI Matchmaking & Smart Mentor Directory

## 🎯 Feature Overview
The **AI Matchmaking & Smart Mentor Directory** dynamically calculates personalized compatibility match scores between students and graduated alumni mentors based on a 5-Pillar Weighted Similarity Formula. It allows students to customize their target roles, skills, and departments to recalculate rankings in real time.

---

## 🏗️ Architectural Flow
```mermaid
graph TD
    A[Student navigates to Mentor Directory] --> B[API Request: GET /api/student/mentors]
    B --> C[Fetch Student Profile & Preferences]
    B --> D[Fetch Alumni Mentors from MongoDB]
    C --> E[Execute Matchmaking Engine: calculateMentorMatches]
    D --> E
    E --> F[Calculate 5 Weighted Similarity Pillars]
    F --> G[Sort Mentors Descending by MatchScore]
    G --> H[Return Array with matchPercentage & matchReasons]
    H --> I[Frontend Renders Cards with Dynamic Match Badges]
```

---

## 🗄️ Database Schema & Models

### `userModel.js` (User Profile & Match Attributes)
```javascript
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ["alumni", "student", "admin"], required: true },
    company: { type: String, default: "" },
    currentRole: { type: String, default: "" },
    department: { type: String, default: "" },
    skills: { type: [String], default: [] },
    headline: { type: String, default: "" },
    bio: { type: String, default: "" },
    averageRating: { type: Number, default: 5.0 },
    availability: { type: String, default: "Open for Mentorship" }
}, { timestamps: true });

// Required Indexes for Scale
userSchema.index({ role: 1, department: 1 });
userSchema.index({ role: 1, averageRating: -1 });
```

---

## ⚙️ Backend Logic & 5-Pillar Weighted Formula

Location: `utils/matchmakingService.js`

### Formula Breakdown
$$\text{Score} = \text{Skills} (35) + \text{Role} (25) + \text{Company} (20) + \text{Dept} (10) + \text{Rating} (10)$$
Normalized to: $\text{MatchPercentage} \in [65\%, 99\%]$

1. **Skill Overlap (35 pts):** Calculates Jaccard intersection of normalized skills.
2. **Target Role Alignment (25 pts):** Bio & headline keyword matching against `currentRole`.
3. **Company & Industry Alignment (20 pts):** Matches student target companies against alumni employer.
4. **Academic Department (10 pts):** Exact match of collegiate major/department.
5. **Mentor Quality (10 pts):** Community reviews $\ge 4.5\text{★}$ receive full score.

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/student/mentors` | JWT | Fetch mentors sorted by match score with connection status |
| `GET` | `/api/student/smart-matches` | JWT | Fetch top 5 curated matches for student dashboard |
| `PUT` | `/api/student/match-preferences` | JWT | Update target skills/headline to recalculate scores |

---

## 🖥️ Frontend Implementation

- **Page Route:** `src/app/student/mentors/page.jsx` or `src/app/alumni-discovery/page.jsx`
- **UI Elements:**
  - Search bar with instant debounced keyword filtering.
  - Department and company dropdown filters.
  - Interactive `⚡ XX% AI Match` glowing badge.
  - Detailed tooltip displaying `matchReasons` (e.g., "3 Overlapping Skills (React, Node, AWS)").
  - "Connect", "Book 1-on-1", or "Request Referral" CTAs.
