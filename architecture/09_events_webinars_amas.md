# 🌐 Events, Webinars & Tech AMAs System Architecture

This document describes the events hosting architecture, category taxonomy, scheduling pipeline, attendee registration tracking, and direct meeting link delivery.

---

## 📐 Events Hosting & Registration Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Host as Alumni or Admin Host
    participant Frontend as Events Dashboard Component
    participant API as Express API Events Router
    participant Auth as Role Guard Middleware
    participant DB as MongoDB Events Collection
    actor Student as Student Attendee

    Host->>Frontend: Fill Event Details - Title Type Date Time Description and Link
    Frontend->>API: POST Alumni Event Post Endpoint
    API->>Auth: Verify Role Middleware for Alumni or Admin
    Auth-->>API: Authorized
    API->>DB: Save Event Document with Category Type and Host ID
    API-->>Frontend: Return 201 Created and Event Object

    Student->>API: GET All Events Endpoint
    API->>DB: Fetch All Upcoming Events Sorted by Date Ascending
    DB-->>Student: Return Events List Array

    Student->>Frontend: Click Register for Webinar Button
    Frontend->>API: POST Register Event Endpoint
    API->>DB: Increment Registered Users Counter and Append Student ID
    API-->>Student: Return Meeting Link and Registration Confirmation
```

---

## 🏷️ Event Categories & Data Fields

```mermaid
graph LR
    Event["Event Category Taxonomy"] --> Cat1["webinar - Career or Technical Webinar"]
    Event --> Cat2["ama - Ask Me Anything Session"]
    Event --> Cat3["workshop - Hands-on Tech Workshop"]
    Event --> Cat4["panel - Industry Panel Discussion"]
```
