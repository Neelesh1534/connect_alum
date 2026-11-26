# Feature Plan 06: Authentication, OTP Verification & RBAC

## 🎯 Feature Overview
Implements secure user onboarding, role-based authentication (`student`, `alumni`, `admin`), email OTP account verification, password encryption with Bcrypt, and stateless JWT token issuance.

---

## 🏗️ Authentication & Registration Flow
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Frontend as Next.js Client
    participant AuthAPI as Auth Express Controller
    participant Email as Nodemailer / SMTP
    participant DB as MongoDB Atlas

    User->>Frontend: Enter Registration Details & Click "Send OTP"
    Frontend->>AuthAPI: POST /api/user/send-signup-otp (Email)
    AuthAPI->>DB: Check for duplicate email
    AuthAPI->>DB: Store 6-digit OTP with 10-min expiration in Otp collection
    AuthAPI->>Email: Send HTML OTP verification email
    Email-->>User: Delivers OTP to Inbox
    User->>Frontend: Enter OTP & Complete Profile Details
    Frontend->>AuthAPI: POST /api/user/register (Details + OTP)
    AuthAPI->>DB: Verify OTP matching & not expired
    AuthAPI->>DB: Hash password with bcrypt.hash(password, 10)
    AuthAPI->>DB: Create User document (role: student/alumni)
    AuthAPI->>Frontend: Return JWT Auth Token & User Object
    Frontend->>Frontend: Store token in localStorage / Cookie & Redirect to Dashboard
```

---

## 🗄️ Database Schemas

### 1. `models/userModel.js`
- Stores user credentials, hashed passwords, verified status, and role.

### 2. `models/otpModel.js`
```javascript
const otpSchema = new mongoose.Schema({
    email: { type: String, required: true },
    otp: { type: String, required: true },
    createdAt: { type: Date, default: Date.now, expires: 600 } // TTL 10 Minutes
});
```

---

## 📡 REST API Specifications

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/user/send-signup-otp` | Public | Generate and send 6-digit verification code |
| `POST` | `/api/user/register` | Public | Validate OTP and create new student/alumni account |
| `POST` | `/api/user/login` | Public | Authenticate credentials and return JWT token |
| `GET` | `/api/user/profile` | JWT | Get current authenticated user profile |
| `PUT` | `/api/user/update-profile` | JWT | Update bio, skills, company, and avatar |

---

## 🛡️ Security & Role-Based Access Control (RBAC)

- **JWT Token Verification:** Validated via `middleware/auth.js` extracting `Bearer <token>` header.
- **Route Guards:**
  - `/student/*` routes require `req.user.role === 'student'`.
  - `/alumni/*` routes require `req.user.role === 'alumni'`.
- **Password Security:** Salted hashing with `bcrypt` (10 rounds).
