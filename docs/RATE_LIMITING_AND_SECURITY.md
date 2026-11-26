# 🛡️ Rate Limiting & Authentication Security Architecture

ConnectAlum employs a **dual-tier defense strategy** combining **IP-based Network Rate Limiting** with **Account-Level Adaptive Brute-Force Lockout & Security OTP Verification**.

---

## 🎯 Visual Architecture Flowchart

```text
                                ┌─────────────────────────┐
                                │ Incoming Client Request │
                                └────────────┬────────────┘
                                             │
                                             ▼
                                  /─────────────────────\
                                 <  Tier 1: IP Limiter   >
                                  \─────────────────────/
                                     │               │
                 Exceeded (>10 reqs) │               │ Allowed
                                     ▼               ▼
                       ┌───────────────────┐   ┌───────────────────────────┐
                       │   HTTP 429 Error  │   │ Authentication Controller │
                       │ Too Many Requests │   └─────────────┬─────────────┘
                       └───────────────────┘                 │
                                                             ▼
                                                  /─────────────────────\
                                                 <  Find User in DB      >
                                                  \─────────────────────/
                                                     │               │
                                      User Not Found │               │ User Found
                                                     ▼               ▼
                                       ┌───────────────────┐   /─────────────────────\
                                       │   HTTP 404 Error  │  < Failed Attempts >= 5? >
                                       │   User Not Found  │   \─────────────────────/
                                       └───────────────────┘      │               │
                                                                  │ No (< 5)      │ Yes (Locked)
                                                                  ▼               ▼
                                                  /─────────────────────\   /─────────────────────\
                                                 <    Check Password     > <    OTP in Request?    >
                                                  \─────────────────────/   \─────────────────────/
                                                     │               │        │               │
                                             Correct │         Wrong │     No │           Yes │
                                                     │               │        ▼               ▼
                                                     │               │  ┌───────────┐   /───────────\
                                                     │               │  │ Send OTP  │  < Verify OTP  >
                                                     │               │  │  HTTP 200 │   \───────────/
                                                     │               │  └───────────┘     │       │
                                                     │               ▼             Valid  │       │ Invalid
                                                     │   ┌──────────────────────┐         │       ▼
                                                     │   │ failedLoginAttempts  │         │  ┌─────────┐
                                                     │   │        (+ 1)         │         │  │HTTP 400 │
                                                     │   └───────────┬──────────┘         │  │OTP Error│
                                                     │               ▼                    │  └─────────┘
                                                     │       Attempts >= 5?               │
                                                     │        │          │                │
                                                     │    Yes │       No │                │
                                                     │        ▼          ▼                │
                                                     │   ┌──────────┐ ┌──────────────┐    │
                                                     │   │ Send OTP │ │   HTTP 401   │    │
                                                     │   │  Email   │ │Invalid Passwd│    │
                                                     │   └──────────┘ └──────────────┘    │
                                                     │                                    │
                                                     ▼                                    ▼
                                     ┌────────────────────────────────────────────────────────┐
                                     │  Authentication Success: Reset failedLoginAttempts = 0  │
                                     │                Issue Signed JWT Token                  │
                                     └────────────────────────────────────────────────────────┘
```


---

## 🌐 Tier 1: IP & Network-Level Rate Limiting

Configured via `express-rate-limit` in [`middleware/rateLimiter.js`](file:///d:/Connect-Alum/middleware/rateLimiter.js):

| Limiter Middleware | Window Size | Max Allowed | Target Routes | Protection Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **`authLimiter`** | 15 minutes | **10 requests** | `/api/user/login`<br>`/api/user/send-signup-otp`<br>`/api/user/verify-signup-otp`<br>`/api/user/resend-otp` | Mitigates automated password spraying, credential stuffing, and email OTP bombing. |
| **`apiLimiter`** | 15 minutes | **100 requests** | All global `/api/*` endpoints | Prevents volumetric denial of service (DoS) and API scraping. |
| **`actionLimiter`** | 15 minutes | **20 requests** | `/api/referrals/request`<br>`/api/mock-sessions/book`<br>`/api/student/book-appointment` | Prevents spamming mentor inboxes and flooding database entries. |

### Standard Response on IP Limit Breach:
```json
{
  "success": false,
  "message": "Too many authentication attempts. Please try again after 15 minutes for security."
}
```
HTTP Status: `429 Too Many Requests`

---

## 🔒 Tier 2: Account-Level Adaptive Lockout & Security OTP (>5 Failed Attempts)

Implemented inside [`controllers/userController.js`](file:///d:/Connect-Alum/controllers/userController.js):

### 1. Failure Tracking
Every user record in MongoDB maintains a `failedLoginAttempts` counter (defaults to `0`).

### 2. Graduated Responses
- **Attempts 1 to 4**:
  - Increments `user.failedLoginAttempts` by 1.
  - Returns `401 Unauthorized` alerting the user of remaining attempts before lockout:
  ```json
  {
    "success": false,
    "message": "Invalid credentials. 3 attempts remaining before security lockout."
  }
  ```
- **Attempt 5+ (Threshold Breach)**:
  - System flags the account as high-risk.
  - Generates a cryptographically random 6-digit **Security OTP** stored in `otpModel` with 10-minute auto-expiry (`expires: 600`).
  - Dispatches an urgent Security OTP email to the registered email address.
  - Returns a lockout payload instructing the frontend to switch to **Dual-Factor Security Verification Mode**:
  ```json
  {
    "success": false,
    "requireOtp": true,
    "message": "Security alert: Multiple failed login attempts (>5). A 6-digit OTP has been sent to your email to verify your identity."
  }
  ```

### 3. Account Unlocking & Recovery
- The client prompts the user for `{ email, password, otp }`.
- Backend verifies both the password (via `bcrypt.compare`) and the OTP against `otpModel`.
- On successful validation:
  - `failedLoginAttempts` resets immediately to `0`.
  - The security OTP is deleted.
  - A signed JWT token is issued, granting access to the role dashboard.

---

## ⏱️ Anti-Spam Resend Cooldown

- **Frontend Timer**: Interactive 60-second countdown blocks rapid resend button spam.
- **Backend Protection**: `/api/user/resend-otp` checks for active OTPs and replaces older codes with a fresh 10-minute expiration window.

---

## 💻 Frontend Implementation Reference

- **Student Portal**: [`src/views/Login/StudentLogin.jsx`](file:///d:/Connect-Alum/src/views/Login/StudentLogin.jsx)
- **Alumni Portal**: [`src/views/Login/AlumniLogin.jsx`](file:///d:/Connect-Alum/src/views/Login/AlumniLogin.jsx)
- **Modal Popup**: [`src/components/LoginSignup/LoginSignup.jsx`](file:///d:/Connect-Alum/src/components/LoginSignup/LoginSignup.jsx)
