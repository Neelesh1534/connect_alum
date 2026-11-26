# 🤖 AI-Powered Smart Mentor Matchmaking Engine Architecture

ConnectAlum's recommendation engine matches students with alumni mentors using a 5-pillar weighted similarity algorithm.

---

## 🧮 5-Pillar Weighted Similarity Formula

```mermaid
graph TD
    StudentProfile["Student Profile - Skills, Target Role, Target Company, Major"]
    AlumniProfiles["Alumni Pool - Skills, Current Role, Company, Department, Rating"]

    StudentProfile --> Engine["AI Matchmaking Engine - utils matchmakingService"]
    AlumniProfiles --> Engine

    subgraph Pillars ["5-Pillar Weighted Scoring Pipeline"]
        P1["Skill Overlap - 35 Percent Weight - Jaccard Index across Technical Skills"]
        P2["Target Role Alignment - 25 Percent Weight - Fuzzy String Similarity"]
        P3["Company Match - 20 Percent Weight - Target Company String Match"]
        P4["Academic History - 10 Percent Weight - Shared Department Bonus"]
        P5["Activity Boost - 10 Percent Weight - Rating 4.5 Stars or Higher"]
    end

    Engine --> P1
    Engine --> P2
    Engine --> P3
    Engine --> P4
    Engine --> P5

    P1 --> WeightedSum["Weighted Score Calculation - S = 0.35P1 + 0.25P2 + 0.20P3 + 0.10P4 + 0.10P5"]
    P2 --> WeightedSum
    P3 --> WeightedSum
    P4 --> WeightedSum
    P5 --> WeightedSum

    WeightedSum --> Scale["Scale Score to Percentage Range 65 to 99 Percent"]
    Scale --> Rank["Rank Mentors Descending"]
    Rank --> Output["Output Recommended Alumni Cards with Live AI Match Badge"]
```

---

## 🔄 Real-time Match Preferences Recalculation Flow

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Modal as MatchPreferencesModal Component
    participant API as Express API
    participant Engine as Matchmaking Engine
    participant DB as MongoDB

    Student->>Modal: Open Adjust AI Match Goals Modal
    Student->>Modal: Update Target Roles and Technical Skills
    Modal->>API: POST Match Preferences Endpoint
    API->>DB: Update Student Profile Document
    API->>DB: Fetch All Alumni Documents
    API->>Engine: Calculate Scores for Student vs Alumni Pool
    Engine-->>API: Ranked Alumni Array and Compatibility Percentages
    API-->>Modal: Return Updated Recommendations
    Modal-->>Student: Render Updated Directory Cards with Live Match Badges
```
