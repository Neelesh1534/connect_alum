# 💬 Direct 1-to-1 Chat Messaging & File Attachment Architecture

This document describes the direct messaging pipeline between students and alumni, including mentorship connection security verification, Base64 attachment disk processing, and thread aggregation logic.

---

## 📐 Chat Messaging & Connection Security Verification

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Chat as Messaging UI Component
    participant API as Express API Message Router
    participant Guard as Connection Security Guard
    participant Disk as File Handler Utility
    participant DB as MongoDB Messages Collection
    actor Alumni

    Student->>Chat: Type Message and Optional File Attachment
    Chat->>API: POST Student Message Endpoint
    API->>Guard: Verify Mentorship Request Status
    
    alt Connection Not Accepted
        Guard-->>API: Connection Pending or Missing
        API-->>Chat: Return 403 Forbidden - Must have an accepted connection
    else Connection Accepted
        Guard-->>API: Authorized
        alt Base64 Attachment Present
            API->>Disk: Convert Base64 and Save to Uploads Directory
            Disk-->>API: Return Relative File URL
        end
        API->>DB: Save Message Document with Sender and Receiver IDs
        API-->>Chat: Return 201 Created and Message Payload
        API-->>Alumni: Deliver Message via Polling or Socket
    end
```

---

## 🧵 Conversation Aggregation Query Flow

```mermaid
flowchart TD
    Req["GET Alumni Conversations Endpoint"] --> Query["Find All Messages Matching Alumni ID"]
    Query --> Sort["Sort Messages by Timestamp Descending"]
    Sort --> Map["Group Messages by Unique Student ID"]
    Map --> Merge["Merge Accepted Connections without Messages"]
    Merge --> Output["Return Sorted Active Conversation Threads Array"]
```
