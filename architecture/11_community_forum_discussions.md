# 💬 Community Forum & Threaded Discussion Architecture

This document describes the knowledge-sharing community forum architecture, taxonomy classification, upvoting engine, and nested comment trees.

---

## 📐 Community Forum Data Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor User as Student or Alumni User
    participant UI as Forum Page Component
    participant API as Express API Forum Router
    participant Auth as Auth Middleware Guard
    participant DB as MongoDB Forum Collection

    User->>UI: Create New Discussion Thread - Title Category and Body
    UI->>API: POST Create Forum Thread Endpoint
    API->>Auth: Verify JWT Token Signature
    Auth-->>API: Authorized User Attached
    API->>DB: Save ForumPost Document with Title Category and Initial Zero Upvotes
    API-->>UI: Return 201 Created and New Post Object

    User->>UI: Click Upvote Post Button
    UI->>API: POST Upvote Forum Post Endpoint
    API->>DB: Atomic Increment Upvotes Counter Field
    DB-->>API: Return Updated Upvote Count
    API-->>UI: Update Upvote Counter Button UI State

    User->>UI: Submit Comment on Thread
    UI->>API: POST Comment Endpoint
    API->>DB: Push Comment Object to Post Comments Array
    DB-->>API: Return Updated Post Document
    API-->>UI: Render New Comment in Thread Tree View
```

---

## 🗂️ Category Taxonomies & Schema Representation

```mermaid
graph TD
    Post["Forum Post Taxonomy"] --> Gen["General Discussion Category"]
    Post --> Adv["Career Advice Category"]
    Post --> Prep["Interview Prep Category"]
    Post --> Tech["Tech Trends Category"]
    Post --> Ref["Referral Requests Category"]
```
