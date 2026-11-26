# 🗄️ Master Database Entity-Relationship (ER) & Schema Architecture

This document presents the complete master database Entity-Relationship (ER) diagram mapping all 9 Mongoose schemas, primary keys, foreign keys (`ObjectId` references), enums, and data models across **ConnectAlum**.

---

## 📐 Master Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    User ||--o{ ReferralRequest : "creates or receives"
    User ||--o{ MockSession : "participates in"
    User ||--o{ Appointment : "schedules with"
    User ||--o{ Message : "sends or receives"
    User ||--o{ MentorshipRequest : "requests or accepts"
    User ||--o{ JobPost : "posts"
    User ||--o{ Event : "hosts"
    User ||--o{ Notification : "receives"

    User {
        ObjectId _id PK
        string name
        string email
        string password
        string role
        string department
        string company
        string currentRole
        array skills
        string resumeUrl
        string voiceIntroUrl
        number averageRating
    }

    ReferralRequest {
        ObjectId _id PK
        ObjectId studentId FK
        ObjectId alumniId FK
        string company
        string jobTitle
        string jobUrl
        string pitch
        string resumeUrl
        string status
        string feedback
    }

    MockSession {
        ObjectId _id PK
        ObjectId studentId FK
        ObjectId alumniId FK
        string sessionCategory
        object preCallQuestionnaire
        string status
        string meetingLink
        object scorecard
    }

    Appointment {
        ObjectId _id PK
        ObjectId studentId FK
        ObjectId alumniId FK
        string date
        string time
        string topic
        string description
        string status
        string meetingLink
        string resume
        string photo
    }

    Message {
        ObjectId _id PK
        ObjectId sender FK
        ObjectId receiver FK
        string content
        string fileUrl
        string fileName
        string fileType
        date timestamp
    }

    MentorshipRequest {
        ObjectId _id PK
        ObjectId studentId FK
        ObjectId alumniId FK
        string status
        string note
    }

    JobPost {
        ObjectId _id PK
        string title
        string company
        string role
        number salary
        array skillsRequired
        ObjectId postedBy FK
        string type
    }

    Event {
        ObjectId _id PK
        string title
        string type
        string date
        string time
        string registerLink
        number attendees
        ObjectId postedBy FK
    }

    Notification {
        ObjectId _id PK
        ObjectId userId FK
        string type
        string message
        string link
        boolean isRead
    }
```

---

## 🗂️ Summary of Mongoose Models & Collections

| Collection | Model File | Purpose | Key Foreign Keys |
| :--- | :--- | :--- | :--- |
| **users** | `models/userModel.js` | Core user accounts store for Students, Alumni & Admins. | N/A |
| **referralrequests** | `models/ReferralRequest.js` | Job referral tracking portal. | `studentId` ➔ User, `alumniId` ➔ User |
| **mocksessions** | `models/MockSession.js` | 1-on-1 mock interviews & performance scorecards. | `studentId` ➔ User, `alumniId` ➔ User |
| **appointments** | `models/Appointment.js` | Coaching sessions & Jitsi Meet video call links. | `studentId` ➔ User, `alumniId` ➔ User |
| **messages** | `models/Message.js` | Direct 1-to-1 chat messaging store. | `sender` ➔ User, `receiver` ➔ User |
| **mentorshiprequests** | `models/MentorshipRequest.js` | Connection request lifecycle store. | `studentId` ➔ User, `alumniId` ➔ User |
| **jobposts** | `models/jobPostModel.js` | Internal alumni job postings. | `postedBy` ➔ User |
| **events** | `models/eventModel.js` | Career webinars & AMAs store. | `postedBy` ➔ User |
| **notifications** | `models/Notification.js` | Real-time in-app user notifications. | `userId` ➔ User |
