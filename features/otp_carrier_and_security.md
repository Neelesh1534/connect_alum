# 🔐 Email OTP Verification Carrier & Adaptive Login Security

ConnectAlum implements an enterprise-grade **Email OTP Carrier Service** and an **Adaptive Login Rate Limiting & Security Verification System**. This ensures verified user onboarding and prevents brute-force attacks while maintaining a seamless user experience.

---

## 🎯 Key Capabilities & Architecture

### 1. 📬 Email OTP Verification Carrier (Sign-Up Onboarding)
- **Zero Premature Account Creation**: Temporary user signup details (with pre-hashed passwords using `bcrypt`) are safely cached in MongoDB alongside a cryptographically secure 6-digit OTP.
- **Auto-Expiring OTP Records**: MongoDB TTL index (`expires: 600`) guarantees all unverified OTP records automatically self-destruct after 10 minutes.
- **Glassmorphic Email Template**: High-contrast, responsive HTML email dispatched via **Nodemailer** featuring a distinct 6-digit code badge, 10-minute expiry warning, and security advice.
- **Atomic Verification**: Once the student or alumnus submits the correct 6-digit OTP, the verified user account is created in `userModel`, the temporary OTP document is purged, and a signed JWT token is issued for immediate login.

---

### 2. 🛡️ Adaptive Login Rate Limiting & Security OTP (>5 Failed Attempts)
- **Per-Account Brute-Force Defense**: Tracks `failedLoginAttempts` on each user document.
- **Graduated Response**:
  - **Attempts 1 to 4**: Returns HTTP 401 with informative feedback and the remaining attempts warning.
  - **Attempt 5+ (Threshold Exceeded)**: The system locks password-only authentication for that account, flags `requireOtp: true`, and immediately dispatches a high-priority 6-digit Security OTP to the user's registered email address.
- **Multi-Factor Resolution**: Once in security mode, the user must provide `{ email, password, otp }`. Upon successful dual-verification, `failedLoginAttempts` resets to `0`, restoring standard single-step login.

---

### 3. ⏳ Anti-Spam Resend Cooldown
- **60-Second Cooldown**: Frontend UI enforces an interactive 60-second cooldown timer on the "Resend Code" action to prevent mail server flooding.
- **Dedicated Endpoint (`/api/user/resend-otp`)**: Validates cooldown eligibility, generates a fresh OTP, updates the TTL document, and delivers a new email.

---

## 🔄 Sequence Workflow

### 1. Sign-Up OTP Carrier Pipeline
```text
[User / Student] ──────────► (1. Enters Registration Form: Name, Email, Password)
        │
        ▼
[Frontend Client] ─────────► (2. POST /api/user/send-signup-otp)
        │
        ▼
[Express Server]  ─────────► (3. Saves payload in MongoDB otpModel with 10-min TTL)
        │
        ▼
[Email Carrier]   ─────────► (4. Sends 6-digit OTP code to user's inbox)
        │
        ▼
[User / Student]  ─────────► (5. Enters 6-digit OTP in verification screen)
        │
        ▼
[Frontend Client] ─────────► (6. POST /api/user/verify-signup-otp)
        │
        ▼
[MongoDB & Auth]  ─────────► (7. Validates code, creates user in userModel, issues JWT)
```

### 2. Login Security Rate Limiting Pipeline (>5 Failed Attempts)
```text
[Attacker / User] ─────────► (1. Enters incorrect password 5 consecutive times)
        │
        ▼
[Express Server]  ─────────► (2. failedLoginAttempts >= 5: Enforces High-Security Mode)
        │
        ▼
[Email Carrier]   ─────────► (3. Dispatches 6-digit Security OTP to registered inbox)
        │
        ▼
[Frontend Client] ─────────► (4. Receives requireOtp = true, renders Security Prompt)
        │
        ▼
[Legitimate User] ─────────► (5. Submits { email, password, otp })
        │
        ▼
[MongoDB & Auth]  ─────────► (6. Dual-verifies password & OTP, resets failed count = 0, issues JWT)
```


---

## 📡 API Endpoints

| Endpoint | Method | Payload | Description |
| :--- | :--- | :--- | :--- |
| `/api/user/send-signup-otp` | `POST` | `{ name, email, password, role, ... }` | Hashes credentials, creates temporary TTL OTP, sends email. |
| `/api/user/verify-signup-otp` | `POST` | `{ email, otp }` | Verifies code, persists user to MongoDB, issues JWT token. |
| `/api/user/resend-otp` | `POST` | `{ email, purpose }` | Regenerates OTP and dispatches fresh email carrier. |
| `/api/user/login` | `POST` | `{ email, password, otp? }` | Standard login or security dual-factor authentication if failed attempts >= 5. |

---

## 🎨 UI / UX Integration
- **Student Login & Register**: [`src/views/Login/StudentLogin.jsx`](file:///d:/Connect-Alum/src/views/Login/StudentLogin.jsx)
- **Alumni Login & Register**: [`src/views/Login/AlumniLogin.jsx`](file:///d:/Connect-Alum/src/views/Login/AlumniLogin.jsx)
- **Quick Access Modal**: [`src/components/LoginSignup/LoginSignup.jsx`](file:///d:/Connect-Alum/src/components/LoginSignup/LoginSignup.jsx)
- Interactive visual elements include live countdowns, auto-formatted digit inputs, role validation badges, and smooth Framer Motion transitions.
