# Feature Plan 03: Mock Interviews & 5-Star Scorecard System

## 🎯 Feature Overview
Provides structured mock interview sessions (Technical Coding, System Design, Behavioral, Resume Review) with a pre-call questionnaire and a comprehensive 5-star rubric evaluation scorecard that alumni complete after the session.

---

## 🏗️ Architectural Workflow
```mermaid
graph TD
    A[Student Books Mock Session] --> B[Fills Pre-Call Questionnaire: Role, Target Level, Topics]
    B --> C[Alumni Reviews Details & Approves Session]
    C --> D[Live Mock Interview via HD Video Room]
    D --> E[Alumni Submits 5-Star Rubric Evaluation]
    E --> F[Generate Visual Scorecard & Actionable Feedback]
    F --> G[Student Reviews Scorecard & Performance Metrics]
```

---

## 🗄️ Database Schema (`models/MockSession.js`)

```javascript
const mockSessionSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    alumniId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    sessionType: { 
        type: String, 
        enum: ["System Design", "Coding", "Behavioral", "Resume Review"], 
        required: true 
    },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    targetCompany: { type: String, required: true },
    targetRole: { type: String, required: true },
    status: { type: String, enum: ["pending", "scheduled", "completed", "cancelled"], default: "pending" },
    
    // Evaluation Scorecard (Completed by Mentor)
    evaluation: {
        technicalScore: { type: Number, min: 1, max: 5 },
        communicationScore: { type: Number, min: 1, max: 5 },
        problemSolvingScore: { type: Number, min: 1, max: 5 },
        overallVerdict: { 
            type: String, 
            enum: ["Strong Hire", "Hire", "Leaning Hire", "No Hire", "Needs Work"] 
        },
        strengths: { type: [String], default: [] },
        areasOfImprovement: { type: [String], default: [] },
        detailedNotes: { type: String, default: "" },
        submittedAt: { type: Date }
    }
}, { timestamps: true });
```

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/student/mock-sessions` | Student | Book a mock interview with questionnaire |
| `GET` | `/api/student/mock-sessions` | Student | View mock interview sessions & scorecards |
| `GET` | `/api/alumni/mock-sessions` | Alumni | View incoming interview requests |
| `POST` | `/api/alumni/mock-sessions/:id/evaluate` | Alumni | Submit 5-star rubric evaluation scorecard |

---

## 🖥️ Scorecard UI & Visual Rubrics

- **Performance Metrics:** Radar charts and star rating bars for Technical Accuracy, Communication Clarity, and Problem Solving.
- **Hiring Verdict Badge:** Color-coded chip (e.g. Emerald green for "Strong Hire", Amber for "Needs Work").
- **Actionable Takeaways:** Side-by-side display of Key Strengths vs. Areas of Improvement.
