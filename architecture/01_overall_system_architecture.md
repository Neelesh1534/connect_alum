# 🌐 ConnectAlum - Overall Production System Architecture

This document details the high-level system architecture, deployment topology, layer breakdown, and external service integrations for **ConnectAlum**, an enterprise-grade alumni engagement and AI mentorship platform.

---

## 📐 Production System Component Architecture

```mermaid
graph TD
    subgraph Client_Layer ["Client Layer - Frontend"]
        SPA["React 19 Vite Single Page Application"]
        Store["StoreContext - Global State and Auth"]
        UI_Components["Glassmorphism UI Components"]
        SPA --> Store
        SPA --> UI_Components
    end

    subgraph API_Gateway ["API Gateway and Security Layer"]
        CORS["CORS Filter Middleware"]
        JWT_Guard["JWT Auth Verification Guard"]
        Role_Guard["Role-Based Access Control Middleware"]
        Multer["Multer File Upload Middleware"]
        CORS --> JWT_Guard --> Role_Guard --> Multer
    end

    subgraph Application_Layer ["Backend Server - Express.js"]
        User_Ctrl["User Controller"]
        Ref_Ctrl["Referral Controller"]
        Mock_Ctrl["Mock Session Controller"]
        Appt_Ctrl["Appointment Controller"]
        Msg_Ctrl["Messaging Controller"]
        Match_Ctrl["AI Matchmaking Engine"]
        Event_Ctrl["Event Controller"]
        Forum_Ctrl["Forum Controller"]
    end

    subgraph Data_Layer ["Database Layer - MongoDB"]
        Users_Col["users collection"]
        Refs_Col["referralrequests collection"]
        Mocks_Col["mocksessions collection"]
        Appt_Col["appointments collection"]
        Msgs_Col["messages collection"]
        Conn_Col["mentorshiprequests collection"]
        Jobs_Col["jobposts collection"]
        Events_Col["events collection"]
        Notif_Col["notifications collection"]
    end

    subgraph External_Services ["External Services"]
        SerpAPI["SerpAPI - Google Jobs Integration"]
        SMTP["SMTP Nodemailer - Email Alerts"]
        Jitsi["Jitsi Meet - Embedded Video Calls"]
    end

    SPA --> CORS
    Multer --> User_Ctrl & Ref_Ctrl & Mock_Ctrl & Appt_Ctrl & Msg_Ctrl & Match_Ctrl & Event_Ctrl & Forum_Ctrl
    User_Ctrl --> Users_Col
    Ref_Ctrl --> Refs_Col
    Mock_Ctrl --> Mocks_Col
    Appt_Ctrl --> Appt_Col
    Msg_Ctrl --> Msgs_Col
    Match_Ctrl --> Conn_Col
    Event_Ctrl --> Events_Col
    Forum_Ctrl --> Notif_Col
    Ref_Ctrl --> Jobs_Col
    Job_Ctrl --> SerpAPI
    Appt_Ctrl --> SMTP
    UI_Components --> Jitsi
```

---

## 🏗️ System Layer Responsibilities

| Layer | Technologies | Responsibilities |
| :--- | :--- | :--- |
| **Client Layer** | React 19, Vite, Vanilla CSS, FontAwesome 6 | Renders glassmorphic student and alumni dashboards, handles client routing, manages auth tokens in localStorage, and maintains StoreContext global state. |
| **Security Layer** | Express Middleware, JWT, bcrypt | Intercepts HTTP requests, verifies Bearer authorization tokens, enforces role rules (`student`, `alumni`, `admin`), and processes file uploads. |
| **Application Layer** | Node.js, Express.js (ES Modules) | Implements business logic controllers for AI matchmaking algorithms, job referral workflows, mock scorecards, appointment scheduling, and forums. |
| **Database Layer** | MongoDB Cloud / Mongoose ORM | Provides schema validation, relational refs, indexing, and persistent data storage across 9 core collections. |
| **External Integrations** | SerpAPI, Nodemailer, Jitsi | Enables external job searches, transactional HTML emails, and browser-embedded WebRTC video calls. |
