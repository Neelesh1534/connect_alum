# 🔑 Authentication, Password Security & RBAC Architecture

ConnectAlum employs JSON Web Token (JWT) authentication, `bcrypt` password hashing, and Role-Based Access Control (RBAC) middleware to secure student, alumni, and admin data pipelines.

---

## 🔄 Auth & Role-Based Authorization Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Student or Alumni User
    participant React as React Frontend
    participant API as Express API Server
    participant Auth as Auth Middleware
    participant DB as MongoDB Cluster

    rect rgb(240, 248, 255)
    note right of User: Phase 1 - Authentication and Token Issuance
    User->>React: Enter Credentials - Email and Password
    React->>API: POST Login Request with Email and Password
    API->>DB: Query User Document by Email
    DB-->>API: Return User Record and Hashed Password
    API->>API: Verify Password with bcrypt compare
    alt Credentials Valid
        API->>API: Sign JWT Token with User ID and Role
        API-->>React: Return Success JSON with JWT Token and User Profile
        React->>React: Store Token in LocalStorage and Sync StoreContext
    else Credentials Invalid
        API-->>React: Return 400 Bad Request - Invalid Credentials
    end
    end

    rect rgb(250, 240, 245)
    note right of User: Phase 2 - Protected Request Verification
    User->>React: Navigate to Protected Route
    React->>API: GET Protected Endpoint with Bearer Token Header
    API->>Auth: Pass Request to authMiddleware
    Auth->>Auth: Verify Token Signature using JWT Secret
    alt Token Valid
        Auth->>Auth: Attach req userId and req user
        Auth->>Auth: Check User Role against Required Roles
        alt Role Matches Allowed Roles
            Auth->>API: Execute Route Controller
            API->>DB: Execute Query
            DB-->>API: Query Results
            API-->>React: Return 200 OK JSON Data
        else Role Mismatch
            Auth-->>React: Return 403 Forbidden - Insufficient Permissions
        end
    else Token Expired or Tampered
        Auth-->>React: Return 401 Unauthorized - Token Invalid
    end
    end
```

---

## 🔒 Security Configuration Details

- **Password Hashing**: `bcrypt.hash(password, 10)` generates a 10-round salted hash prior to saving user documents.
- **Token Claims**: Contains user Mongo `_id` and assigned `role` (`student`, `alumni`, `admin`).
- **Authorization Header**: Client passes header `Authorization: Bearer <jwt_token>`.
