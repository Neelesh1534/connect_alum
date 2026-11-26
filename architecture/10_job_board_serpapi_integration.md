# 📑 Job Board & SerpAPI Integration Architecture

This document describes internal alumni job opportunity postings, live Google Jobs search via SerpAPI, and location query sanitization logic.

---

## 📐 Job Board Search & SerpAPI Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor User as Student or Alumni User
    participant UI as Jobs Page UI
    participant API as Express API Jobs Router
    participant LocalDB as MongoDB JobPosts Collection
    participant SerpAPI as External SerpAPI Service

    User->>UI: Search Jobs with Keyword and Location Filters
    
    rect rgb(240, 255, 240)
    note right of API: Step 1 - Internal Alumni Job Postings
    UI->>API: GET Internal Jobs Endpoint
    API->>LocalDB: Fetch Internal Job Postings Posted by Alumni
    LocalDB-->>API: Return Internal Jobs Array
    end

    rect rgb(255, 245, 235)
    note right of API: Step 2 - External SerpAPI Google Jobs Search
    UI->>API: GET External Jobs Search Endpoint
    API->>API: Sanitize Query Parameters
    note right of API: SerpAPI rejects location Remote. Sanitizer moves Remote to query keyword string.
    API->>SerpAPI: HTTP GET Request to SerpAPI Google Jobs Engine
    SerpAPI-->>API: Return External Jobs JSON Array
    end

    API->>API: Merge Internal Alumni Jobs and External SerpAPI Jobs
    API-->>UI: Return Combined Job Board List
```

---

## 🛠️ Query Sanitization Flowchart

```mermaid
flowchart TD
    RawReq["Incoming Request with Location Filter"] --> Check["Is Location set to Remote"]
    Check -- Yes --> Move["Remove Location Param and Append Remote to Keyword Query String"]
    Check -- No --> Keep["Keep Location Param Intact for Specific City Search"]
    Move --> Dispatch["Dispatch Sanitized HTTP GET Request to SerpAPI"]
    Keep --> Dispatch
    Dispatch --> Parse["Parse Jobs Array and Return Clean Response to Frontend"]
```
