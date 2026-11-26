# 🤖 AI Matchmaking Engine Specification

ConnectAlum features a multi-factor weighted similarity matchmaking engine designed to compute live compatibility percentages ($65\% - 99\%$) between students and alumni mentors.

---

## 🧮 Mathematical Formulation

The overall Match Score $S(u, m)$ between a student $u$ and an alumni mentor $m$ is defined as:

$$S(u, m) = w_1 \cdot J_{\text{skills}}(u, m) + w_2 \cdot R(u, m) + w_3 \cdot C(u, m) + w_4 \cdot D(u, m) + w_5 \cdot A(m)$$

Where:

### 1. Skill Overlap ($w_1 = 35\%$) — Jaccard Similarity
Calculates technical skill overlap between student skills set $S_u$ and alumni skills set $S_m$:

$$J_{\text{skills}}(u, m) = \frac{|S_u \cap S_m|}{|S_u \cup S_m|}$$

### 2. Target Role Alignment ($w_2 = 25\%$)
Evaluates fuzzy string alignment between the student's target role $R_u$ (e.g., `Frontend Engineer`) and alumni current position $P_m$ (e.g., `Senior Frontend Engineer`).

### 3. Target Company & Industry ($w_3 = 20\%$)
Gives top score when alumni is currently employed at the student's target company $C_u$ (e.g., `Google`, `Amazon`).

### 4. Department & Academic History ($w_4 = 10\%$)
Grants an academic boost if student and alumni share the same department or major (e.g., `Computer Science`).

### 5. Activity & Scorecard Rating Boost ($w_5 = 10\%$)
Rewards mentors who maintain high scorecard ratings ($\ge 4.5\bigstar$) and respond promptly to referral requests.

---

## 📊 Score Normalization

Match scores are normalized into a human-readable percentage scale ($65\% - 99\%$) displayed directly on student search cards:

$$\text{Final Score \%} = \min(99, \max(65, \text{Math.round}(S(u, m) \times 100)))$$
