# 🛡️ Dual-Tier Rate Limiting & Brute-Force Protection

ConnectAlum integrates a multi-layered security infrastructure designed to stop automated bot attacks, credential abuse, and brute-force logins.

---

## 🎯 Architecture Pillars

### 1. Network / IP Limiting (`middleware/rateLimiter.js`)
- **`authLimiter`**: Caps registration and login calls to **10 requests per 15 minutes** per IP.
- **`apiLimiter`**: Caps global API queries to **100 requests per 15 minutes**.
- **`actionLimiter`**: Caps resource-heavy actions (referral submissions, mock bookings) to **20 requests per 15 minutes**.

### 2. Adaptive Account Lockout & Security OTP (>5 Failed Attempts)
- Counts consecutive failed login attempts on `userModel.failedLoginAttempts`.
- Upon reaching 5 consecutive failures, blocks standard single-factor password login.
- Generates and dispatches a high-priority 6-digit **Security OTP** via email.
- Requires `{ email, password, otp }` to verify identity and unlock the account.
- Resets failed attempt counter to `0` upon successful dual-factor authentication.

### 3. OTP Carrier Cooldown
- Enforces an interactive 60-second cooldown timer on all OTP resend triggers.

---

## 📖 Related Documentation
- Full specification: [`docs/RATE_LIMITING_AND_SECURITY.md`](file:///d:/Connect-Alum/docs/RATE_LIMITING_AND_SECURITY.md)
- OTP Carrier overview: [`features/otp_carrier_and_security.md`](file:///d:/Connect-Alum/features/otp_carrier_and_security.md)
