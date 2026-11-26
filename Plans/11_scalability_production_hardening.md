# Feature Plan 11: Scalability & Production Hardening (1.5 Lakh Users)

## 🎯 Plan Overview
Step-by-step engineering roadmap to scale ConnectAlum to handle **100,000 students and 50,000 alumni** with sub-50ms response times, zero server crashes, and high availability.

---

## 🏗️ Target Scale Architecture
```mermaid
graph TD
    User([1.5 Lakh Students & Alumni]) --> CDN[Cloudflare CDN / Edge Cache]
    CDN --> LB[Application Load Balancer / Nginx]
    LB --> Node1[Node.js / Next.js Cluster Instance 1]
    LB --> Node2[Node.js / Next.js Cluster Instance 2]
    LB --> Node3[Node.js / Next.js Cluster Instance N]
    
    Node1 & Node2 & Node3 --> Redis[(Redis Cache Cluster: Mentor Directory & Sessions)]
    Node1 & Node2 & Node3 --> DB[(MongoDB Atlas M20/M30 Multi-AZ Sharded Replica)]
    Node1 & Node2 & Node3 --> S3[(AWS S3 / Cloudflare R2: Resumes & Avatars)]
    Node1 & Node2 & Node3 --> SES[AWS SES / Resend: High-Throughput Email Queue]
```

---

## 🛠️ Implementation Steps

### 1. Database Cursor-Based Pagination
- Refactor `browseMentors` in `controllers/studentController.js` from `find({ role: "alumni" })` to:
  ```javascript
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const alumni = await userModel.find({ role: "alumni" })
    .select("-password")
    .skip((page - 1) * limit)
    .limit(limit)
    .lean();
  ```

### 2. Redis Caching Layer
- Cache mentor lists with 10-minute TTL:
  ```javascript
  const cachedMentors = await redis.get(`mentors:page:${page}`);
  if (cachedMentors) return res.json(JSON.parse(cachedMentors));
  ```

### 3. Object Storage for Resumes & Avatars
- Switch local disk `/uploads/` saving to direct presigned S3 / Cloudinary upload URLs.

### 4. High-Throughput Transactional Email (AWS SES / Resend)
- Replace standard Gmail SMTP transport with AWS SES SDK (`@aws-sdk/client-ses`) or Resend (`resend`).

### 5. Multi-Core Process Clustering
- Configure `ecosystem.config.cjs` for PM2:
  ```javascript
  module.exports = {
    apps: [{
      name: 'connect-alum',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      instances: 'max',
      exec_mode: 'cluster'
    }]
  };
  ```
