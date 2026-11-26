"""
Chapter 4: Project Work - ConnectAlum Platform
Comprehensive Core Chapter for Neelesh Pathak's Industrial Training Report.
"""

from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from report_helpers import (
    add_p, add_bullet, add_h1, add_h2, add_h3,
    add_callout, add_code_block, create_styled_table
)

def add_chapter_4(doc):
    add_h1(doc, "CHAPTER 4: PROJECT WORK: CONNECTALUM PLATFORM")
    
    add_h2(doc, "4.1 Problem Statement & Industry Context")
    add_p(doc, 
        "Alumni networks represent the most valuable, yet chronically underutilized, strategic asset of modern higher education institutions. When graduates transition into industry, they accumulate substantial domain expertise, professional networks, recruitment influence, and financial capacity. Conversely, undergraduate students navigate intense career ambiguity, seeking authentic industry guidance, internship referrals, technical mentorship, and domain-specific advice. In the prevailing institutional status quo, communication between these two vital demographics is fractured across disparate, unverified channels: fragmented WhatsApp groups that become inactive after graduation, informal LinkedIn cold-messaging with abysmal response rates, and sporadic annual alumni reunion dinners that lack continuous engagement."
    )
    add_p(doc, 
        "Commercial professional networks such as LinkedIn fail to address this institutional problem because they are designed for open, global, generic commercial networking. Students reaching out to senior corporate executives on LinkedIn frequently encounter low response rates, commercial paywalls (LinkedIn InMail fees), and a complete lack of institutional affinity. Furthermore, university administrations have virtually zero visibility into alumni career progressions, cannot coordinate verified job and internship referrals internally, lack structured mechanisms to arrange virtual 1-on-1 mentorship, and struggle to manage transparent alumni fundraising campaigns."
    )
    add_p(doc, 
        "Consequently, there exists an urgent requirement for ConnectAlum: an enterprise-grade, closed-loop, full-stack alumni-student engagement portal engineered exclusively for academic institutions. ConnectAlum centralizes verified student and alumni profiles, automates 1-on-1 mentorship scheduling with integrated peer-to-peer WebRTC video calling, hosts an internal job and referral board with resume submission pipelines, powers interactive community discussions with live polling, manages campus event RSVPs, and provides administrative governance with institutional data analytics."
    )
    
    add_h2(doc, "4.2 Objectives of the Project")
    add_p(doc, 
        "The ConnectAlum platform was architected and developed with clear, measurable technical and functional objectives:"
    )
    add_bullet(doc, "To construct a high-performance web platform combining Next.js 15, React 19, Express.js, and MongoDB Atlas into an unified serverless hybrid architecture.", bold_prefix="Full-Stack Engineering Excellence: ")
    add_bullet(doc, "To implement role-based access control (RBAC) supporting Student, Alumni, and Admin personas, securing authentication via cryptographically salted passwords (Bcrypt) and stateless JWTs delivered in HTTP-only secure cookies.", bold_prefix="Institutional Identity & Security: ")
    add_bullet(doc, "To build an automated 1-on-1 mentorship scheduling engine complete with state-machine workflow (Pending -> Accepted/Rejected -> Completed) and embedded Jitsi Meet WebRTC peer video rooms.", bold_prefix="Mentorship & Video Teleconferencing: ")
    add_bullet(doc, "To establish an internal career referral marketplace where alumni post verified vacancies and students apply directly by streaming PDF resumes to Cloudinary cloud CDN storage.", bold_prefix="Job & Referral Pipeline: ")
    add_bullet(doc, "To provide an interactive social feed featuring community discussions, category filtering, threaded comments, upvoting, and live single-choice student polling.", bold_prefix="Community Engagement & Polling: ")
    add_bullet(doc, "To facilitate institutional philanthropy through transparent alumni donation campaign tracking with goal progress bars and donor recognition walls.", bold_prefix="Alumni Giving & Fundraising: ")
    add_bullet(doc, "To equip university administrators with a centralized control plane featuring comprehensive analytics on user distributions, mentorship hours, job placement metrics, and moderation tools.", bold_prefix="Administrative Governance: ")
    
    add_h2(doc, "4.3 Comprehensive Requirement Analysis")
    
    add_h3(doc, "4.3.1 Functional Requirements Specification")
    add_p(doc, 
        "Functional requirements define the core operational behaviors and features the software system must deliver. Table 4.1 outlines the functional requirement specifications across all primary subsystems of ConnectAlum."
    )
    
    fr_headers = ["Module ID", "Functional Subsystem", "Detailed Functional Requirement Specification"]
    fr_data = [
        ["FR-01", "Authentication & RBAC", "System shall allow registration with email, password, and role selection (Student/Alumni). Passwords must be hashed with Bcrypt (cost 10). Issue signed JWT tokens on login in httpOnly cookies. Provide role-based authorization guards on protected routes."],
        ["FR-02", "Profile Management", "Users shall maintain dynamic profiles including avatars, bio, department, graduation year, current company, designation, social links (LinkedIn, GitHub), and skill tags. Support avatar image uploads via Multer and Cloudinary."],
        ["FR-03", "Alumni Directory", "System shall provide a searchable, filterable directory of verified alumni. Users can filter by graduation year, engineering department, domain expertise, and company name, with instant client-side debounced search."],
        ["FR-04", "Mentorship Booking", "Students shall book mentorship sessions with alumni by selecting topic, preferred date, time slot, and session agenda. Alumni can accept, reject, or mark sessions complete. System shall generate unique Jitsi WebRTC video meeting rooms upon acceptance."],
        ["FR-05", "Job & Referral Portal", "Alumni and Admins can post job and internship openings specifying title, company, location, employment type (Full-time, Part-time, Internship), salary range, and requirements. Students can apply directly by uploading PDF resumes to Cloudinary."],
        ["FR-06", "Community Discussions", "Users can publish discussion posts categorized by Career Advice, Interview Prep, Technology, or General. Support threaded comments, author badges, and upvoting with duplicate vote prevention."],
        ["FR-07", "Live Polling Engine", "Admins and authorized users can create time-bounded single-choice polls with multiple options. Students and alumni can vote once per poll, viewing instant real-time percentage distributions upon voting."],
        ["FR-08", "Events & RSVPs", "System shall list campus hackathons, webinars, and alumni reunions with dates, venues, speaker profiles, and attendee caps. Users can register/RSVP with automatic seat counter decrements."],
        ["FR-09", "Alumni Donations", "Platform shall showcase institutional fundraising campaigns (e.g., Student Scholarship Fund, Lab Modernization). Track total raised, target amounts, percentage progress, and donor recognition lists."],
        ["FR-10", "Admin Dashboard", "Administrators shall have complete visibility into platform analytics: total active users, mentorship completion rates, job applications submitted, active polls, and tools to verify or suspend accounts."]
    ]
    create_styled_table(doc, fr_headers, fr_data, col_widths=[1.2, 1.8, 3.8], caption="Table 4.1: ConnectAlum Functional Requirements Specification Matrix")
    
    add_h3(doc, "4.3.2 Non-Functional System Requirements (Security, Latency, Scalability)")
    add_p(doc, 
        "Non-functional requirements specify the operational criteria, performance constraints, and quality attributes that govern system execution. Table 4.2 presents the non-functional benchmarks enforced in ConnectAlum."
    )
    
    nfr_headers = ["Quality Attribute", "Specification & Architectural Benchmark Enforced"]
    nfr_data = [
        ["Performance & Latency", "API endpoints must respond within 200 milliseconds under normal server load. Client page transitions must render under 500ms leveraging Next.js App Router client caching and dynamic streaming skeletons."],
        ["Security & Data Privacy", "Zero plain-text password persistence; Bcrypt salt cost 10. JWT tokens signed with SHA-256 and stored exclusively in httpOnly, SameSite=Lax cookies. All external file uploads sanitized against MIME-type tampering."],
        ["Scalability & Concurrency", "Database interactions powered by MongoDB Atlas replica sets with automated connection pooling. Backend route handlers engineered to run within serverless container runtimes with horizontal auto-scaling."],
        ["Availability & Uptime", "Target system availability of 99.9% uptime, leveraging cloud-managed database services (MongoDB Atlas) and global asset distribution via Cloudinary Content Delivery Network."],
        ["Usability & Accessibility", "100% responsive fluid user interface built with Tailwind CSS, supporting mobile (375px+), tablet (768px+), and desktop (1080px+) screens. Fully compliant with WCAG 2.1 Level AA color contrast standards."],
        ["Maintainability", "Strict separation of concerns adhering to Model-View-Controller (MVC) architectural patterns; modular React component hierarchies; centralized configuration for database, cloud, and mail transports."]
    ]
    create_styled_table(doc, nfr_headers, nfr_data, col_widths=[2.2, 4.6], caption="Table 4.2: Non-Functional System Requirements & Quality Constraints")
    
    add_h3(doc, "4.3.3 Hardware Requirements (Development & Production Environments)")
    add_p(doc, 
        "Table 4.3 outlines the minimum and recommended hardware specifications for both the local development workstation and the cloud deployment target."
    )
    
    hw_headers = ["Parameter", "Development Workstation Specs", "Cloud Production Server Specs (Vercel / Atlas)"]
    hw_data = [
        ["Processor (CPU)", "Intel Core i5 / AMD Ryzen 5 (4+ Cores, 2.5 GHz+)", "Serverless Multi-core Cloud Execution Nodes (AWS Lambda)"],
        ["System Memory (RAM)", "Minimum 8 GB DDR4 (16 GB Recommended)", "Dynamically allocated 1024 MB - 2048 MB per serverless invocation"],
        ["Storage Space", "256 GB NVMe SSD (Minimum 10 GB free space)", "MongoDB Atlas 512 MB - 5 GB cloud storage tier + Cloudinary CDN"],
        ["Network Bandwidth", "High-speed broadband (Minimum 10 Mbps)", "Tier-1 Cloud Bandwidth with DDoS protection and TLS termination"],
        ["Peripherals / Video", "Standard webcam & microphone for WebRTC testing", "Headless cloud infrastructure; WebRTC mediated peer-to-peer"]
    ]
    create_styled_table(doc, hw_headers, hw_data, col_widths=[1.8, 2.5, 2.5], caption="Table 4.3: Hardware Specifications for Development & Cloud Deployment")
    
    add_h3(doc, "4.3.4 Software Requirements & Environment Configuration")
    add_p(doc, 
        "Table 4.4 details the complete software operating environment, runtime versions, frameworks, database drivers, and developer tooling employed."
    )
    
    sw_headers = ["Layer / Subsystem", "Software / Package Name", "Version", "Role / Functionality"]
    sw_data = [
        ["Operating System", "Microsoft Windows 11 / Linux Ubuntu 22.04 LTS", "64-bit", "Host Development & Server Environment"],
        ["Runtime Environment", "Node.js", "v20.12.0 LTS", "Asynchronous JavaScript Server Engine"],
        ["Full-Stack Framework", "Next.js", "v15.0.0", "App Router, Server Components & Route Bridge"],
        ["Frontend UI Library", "React / React DOM", "v19.0.0", "Declarative Component Rendering & Hooks"],
        ["CSS Framework", "Tailwind CSS & PostCSS", "v3.4.1", "Utility-First CSS & JIT Compilation"],
        ["Database Engine", "MongoDB Atlas (Community / Cloud)", "v7.0+", "Distributed NoSQL Document Store"],
        ["ODM Driver", "Mongoose", "v8.3.2", "Data Modeling, Schema Validation & Population"],
        ["Security / Crypto", "Bcrypt.js & JSONWebToken (JWT)", "v2.4.3 / v9.0.2", "Password Hashing & Token Signature"],
        ["Media CDN & Upload", "Cloudinary SDK & Multer", "v2.2.0 / v1.4.5", "Multipart Parsing & Cloud Asset Delivery"],
        ["Real-Time Video", "Jitsi Meet External API", "v2.0 WebRTC", "Embedded P2P Video Teleconferencing"],
        ["Email Dispatcher", "Nodemailer", "v6.9.13", "SMTP Transactional Email Automation"],
        ["Development Tools", "VS Code, Git, GitHub, Postman", "Latest", "Code Authoring, Version Control & API Testing"]
    ]
    create_styled_table(doc, sw_headers, sw_data, col_widths=[1.5, 2.0, 1.2, 2.1], caption="Table 4.4: Software Stack, Runtime & Tooling Specifications")
    
    add_h2(doc, "4.4 System Design & Architectural Modeling")
    
    add_h3(doc, "4.4.1 High-Level Three-Tier Hybrid Architecture (Next.js & Express Bridge)")
    add_p(doc, 
        "ConnectAlum utilizes a modern Three-Tier Hybrid Architecture. Rather than maintaining separate, disconnected repositories for the frontend client and the backend REST API, ConnectAlum implements an Express-in-Next.js Serverless Route Bridge. The presentation tier consists of Next.js 15 App Router pages and React 19 interactive components styled with Tailwind CSS. The business logic tier is orchestrated by Express.js controllers encapsulated inside a Next.js catch-all route handler (`app/api/[[...routes]]/route.js`). The data persistence tier is managed by MongoDB Atlas via Mongoose ODM schemas."
    )
    
    add_callout(doc,
        "┌────────────────────────────────────────────────────────────────────────┐\n"
        "│                      TIER 1: PRESENTATION TIER                         │\n"
        "│  Next.js 15 App Router | React 19 Components | Tailwind CSS Layouts   │\n"
        "│  [Dashboard] [Alumni Directory] [Mentorship Scheduler] [Job Board]     │\n"
        "└──────────────────────────────────┬─────────────────────────────────────┘\n"
        "                                   │ HTTPS / JSON / httpOnly Cookies\n"
        "                                   ▼\n"
        "┌────────────────────────────────────────────────────────────────────────┐\n"
        "│             TIER 2: APPLICATION & BUSINESS LOGIC TIER                  │\n"
        "│  Next.js Catch-All Route Bridge: app/api/[[...routes]]/route.js        │\n"
        "│  Express.js Router Pipeline: server/app.js                             │\n"
        "│  ┌──────────────────┐ ┌──────────────────┐ ┌────────────────────────┐  │\n"
        "│  │ authController   │ │ mentorshipCtrl   │ │ jobController          │  │\n"
        "│  ├──────────────────┤ ├──────────────────┤ ├────────────────────────┤  │\n"
        "│  │ userController   │ │ discussionCtrl   │ │ event & donationCtrl   │  │\n"
        "│  └──────────────────┘ └──────────────────┘ └────────────────────────┘  │\n"
        "│  Security & Middleware: JWT Auth Guard | Multer Multipart | Nodemailer  │\n"
        "└─────────────────┬────────────────────────────────┬─────────────────────┘\n"
        "                  │ Mongoose ODM Driver            │ Cloudinary API / WebRTC\n"
        "                  ▼                                ▼\n"
        "┌──────────────────────────────────┐ ┌──────────────────────────────────┐\n"
        "│  TIER 3: DATA PERSISTENCE TIER   │ │    THIRD-PARTY CLOUD SERVICES    │\n"
        "│  MongoDB Atlas Cloud Cluster     │ │  Cloudinary Media Storage (CDN)  │\n"
        "│  - Users, Jobs, Mentorships      │ │  Jitsi Meet 8x8 Video Bridge     │\n"
        "│  - Discussions, Events, Polls    │ │  Gmail / SendGrid SMTP Mailer    │\n"
        "└──────────────────────────────────┘ └──────────────────────────────────┘",
        title="Figure 4.1: ConnectAlum High-Level System Architecture"
    )
    
    add_h3(doc, "4.4.2 Use Case Modeling & Multi-Persona Interaction Analysis")
    add_p(doc, 
        "ConnectAlum accommodates three distinct system actors: Student, Alumni, and Administrator. Each persona possesses customized privileges, accessible navigation routes, and operational capabilities within the system boundary."
    )
    
    add_callout(doc,
        "                         CONNECTALUM SYSTEM BOUNDARY\n"
        "     STUDENT                   ┌──────────────────────────────────┐        ALUMNI\n"
        "       옷                      │ (UC-01) Register & Verify Profile │          옷\n"
        "      /│\\ ────────────────────►│ (UC-02) Login & Manage Session   │◄─────────/│\\\n"
        "      / \\                      │ (UC-03) Search Alumni Directory   │          / \\\n"
        "                               │ (UC-04) Request Mentorship Session│\n"
        "       ───────────────────────►│ (UC-05) Attend WebRTC Video Call  │◄────────\n"
        "                               │ (UC-06) Accept/Reject Mentorship │◄──────── [Alumni Only]\n"
        "       ───────────────────────►│ (UC-07) Apply for Jobs (PDF CV)   │\n"
        "                               │ (UC-08) Post Job / Referral Openings│◄──────── [Alumni/Admin]\n"
        "       ───────────────────────►│ (UC-09) Participate in Discussions│◄────────\n"
        "       ───────────────────────►│ (UC-10) Vote in Live Polls        │◄────────\n"
        "       ───────────────────────►│ (UC-11) RSVP for Campus Events    │◄────────\n"
        "                               │ (UC-12) Donate to Alumni Campaigns│◄──────── [Alumni Focus]\n"
        "                               │ (UC-13) Manage System & Analytics │◄──────── 옷 [ADMIN]\n"
        "                               └──────────────────────────────────┘",
        title="Figure 4.2: Complete System Use Case Diagram"
    )
    
    add_h3(doc, "4.4.3 Data Flow Diagrams: Level 0 (Context) and Level 1 (Decomposition)")
    add_p(doc, 
        "Data Flow Diagrams (DFDs) trace the movement of data between external entities, processing modules, and persistent data stores. Figure 4.3 depicts the Context Level (Level 0) DFD representing ConnectAlum as a singular transformational entity."
    )
    
    add_callout(doc,
        "┌─────────┐      Registration / Credentials / Requests      ┌─────────────────┐\n"
        "│         ├────────────────────────────────────────────────►│                 │\n"
        "│ STUDENT │                                                 │                 │\n"
        "│  USER   │◄────────────────────────────────────────────────┤                 │\n"
        "└─────────┘      Auth Tokens / Profiles / Jobs / Video      │                 │\n"
        "                                                            │   CONNECTALUM   │\n"
        "┌─────────┐      Mentorship Approvals / Job Posts / Advice  │   CORE SYSTEM   │\n"
        "│         ├────────────────────────────────────────────────►│    (PROCESS 0)  │\n"
        "│ ALUMNI  │                                                 │                 │\n"
        "│  USER   │◄────────────────────────────────────────────────┤                 │\n"
        "└─────────┘      Student Inquiries / Meeting Rooms / Events │                 │\n"
        "                                                            │                 │\n"
        "┌─────────┐      Platform Moderation / Event Creation       │                 │\n"
        "│         ├────────────────────────────────────────────────►│                 │\n"
        "│  ADMIN  │                                                 │                 │\n"
        "│  USER   │◄────────────────────────────────────────────────┤                 │\n"
        "└─────────┘      Institutional Metrics & Activity Audits    └─────────────────┘",
        title="Figure 4.3: Data Flow Diagram Level 0 (Context Diagram)"
    )
    
    add_p(doc, 
        "Figure 4.4 illustrates the Level 1 DFD, decomposing the primary system process into six dedicated operational subprocesses interacting with the centralized Mongoose database store."
    )
    
    add_callout(doc,
        " [User Credentials] ──► [1.0 AUTHENTICATION & RBAC] ──► (D1: Users Collection)\n"
        "                                 │ (Auth Token)\n"
        "                                 ▼\n"
        " [Profile Updates]  ──► [2.0 PROFILE ENGINE]        ──► (D1: Users Collection)\n"
        "                                 │\n"
        " [Booking Request]  ──► [3.0 MENTORSHIP ENGINE]     ──► (D2: Mentorships Collection)\n"
        "                                 │ ──► [Jitsi Meet Video Bridge API]\n"
        "                                 ▼\n"
        " [Job Post / CV]    ──► [4.0 CAREER & REFERRALS]    ──► (D3: Jobs Collection)\n"
        "                                 │ ──► [Cloudinary PDF Resume CDN]\n"
        "                                 ▼\n"
        " [Post / Vote]      ──► [5.0 COMMUNITY FEED & POLLS]──► (D4: Discussions & Polls)\n"
        "                                 │\n"
        " [Admin Commands]   ──► [6.0 ANALYTICS & GOVERNANCE]──► (Aggregate Reports)",
        title="Figure 4.4: Data Flow Diagram Level 1 (Subsystem Functional Decomposition)"
    )
    
    add_h3(doc, "4.4.4 Entity-Relationship (ER) Modeling & Database Schema Specifications")
    add_p(doc, 
        "ConnectAlum manages 10 core collections in MongoDB Atlas. Even though MongoDB is an unconstrained document store, strict referential integrity is established through Mongoose ObjectIds. Table 4.5 specifies the primary collections, schema attributes, relational references, and indexing strategies utilized."
    )
    
    er_headers = ["Collection Name", "Primary Attributes", "Relational References (FK)", "Indexing Strategy"]
    er_data = [
        ["users", "name, email, password, role, avatar, bio, graduationYear, department, company, designation, skills, isVerified", "Self-referencing connections array", "Unique Index on email; Compound Index on role + department"],
        ["mentorships", "mentor, mentee, topic, description, status, date, timeSlot, meetingLink, notes, rating", "mentor -> users._id, mentee -> users._id", "Compound Index on mentor + status; Index on date"],
        ["jobs", "title, company, location, type, salary, description, requirements, postedBy, applicants [{student, resumeUrl, status}]", "postedBy -> users._id, applicants.student -> users._id", "Index on createdAt (descending); Text Index on title + company"],
        ["discussions", "author, title, content, category, tags, upvotes, comments [{author, content, createdAt}]", "author -> users._id, comments.author -> users._id", "Index on category; Index on createdAt (descending)"],
        ["polls", "question, options [{text, votes, voters}], createdBy, expiresAt, isActive", "createdBy -> users._id, options.voters -> users._id", "Index on isActive + expiresAt"],
        ["events", "title, description, date, time, venue, organizer, category, attendees [{user, registeredAt}], capacity", "organizer -> users._id, attendees.user -> users._id", "Index on date (ascending); Index on category"],
        ["donations", "title, description, targetAmount, raisedAmount, category, donors [{user, amount, transactionId, date}]", "donors.user -> users._id", "Index on category; Index on createdAt"],
        ["notifications", "recipient, sender, type, title, message, link, read, createdAt", "recipient -> users._id, sender -> users._id", "Compound Index on recipient + read + createdAt (descending)"]
    ]
    create_styled_table(doc, er_headers, er_data, col_widths=[1.3, 2.5, 1.8, 1.4], caption="Table 4.5: MongoDB Collections, Schema Attributes, Data Types & Indexing Strategy")
    
    add_h3(doc, "4.4.5 Sequence Diagrams: Authentication, Mentorship & Job Application Flows")
    add_p(doc, 
        "Sequence diagrams illustrate how system objects collaborate over time to satisfy a functional use case. Figure 4.6 details the sequence flow for user authentication, token generation, and role-guarded session initiation."
    )
    
    add_callout(doc,
        "STUDENT BROWSER          NEXT.JS API BRIDGE           EXPRESS AUTH CTRL         MONGODB ATLAS\n"
        "      │                          │                           │                        │\n"
        "      │── 1. POST /login ───────►│                           │                        │\n"
        "      │   {email, password}      │── 2. Route to App ───────►│                        │\n"
        "      │                          │                           │── 3. findOne(email) ──►│\n"
        "      │                          │                           │◄─ 4. Return User BSON ─│\n"
        "      │                          │                           │                        │\n"
        "      │                          │                           │── 5. Bcrypt.compare()  │\n"
        "      │                          │                           │   (Verify password)    │\n"
        "      │                          │                           │── 6. jwt.sign(payload) │\n"
        "      │                          │                           │   (Sign with Secret)   │\n"
        "      │                          │◄─ 7. Set-Cookie: token ───│                        │\n"
        "      │◄─ 8. 200 OK (Auth User) ─│   (httpOnly, secure)      │                        │\n"
        "      │   Redirect to Dashboard  │                           │                        │",
        title="Figure 4.6: UML Sequence Diagram for Authentication & Cookie-Based Session Lifecycle"
    )
    
    add_p(doc, 
        "Figure 4.7 illustrates the multi-actor sequence diagram for 1-on-1 mentorship session booking, acceptance notification, and dynamic WebRTC meeting room launch."
    )
    
    add_callout(doc,
        "STUDENT USER           BACKEND CONTROLLER          ALUMNI MENTOR           JITSI WEBRTC BRIDGE\n"
        "      │                        │                         │                          │\n"
        "      │── 1. Book Mentorship ─►│                         │                          │\n"
        "      │   (Date, Topic, Slot)  │── 2. Create Mentorship ─│                          │\n"
        "      │                        │   (Status: Pending)     │                          │\n"
        "      │                        │── 3. Push Notification ─►                          │\n"
        "      │                        │                         │                          │\n"
        "      │                        │◄─ 4. Accept Session ────│                          │\n"
        "      │                        │                         │                          │\n"
        "      │                        │── 5. Generate Room Hash ──────────────────────────►│\n"
        "      │                        │   `connectalum-uuid`    │                          │\n"
        "      │◄─ 6. Notify Accepted ──│── 7. Send Room URL ────►│                          │\n"
        "      │                        │                         │                          │\n"
        "      │── 8. Join Video Call ──────────────────────────────────────────────────────►│\n"
        "      │                        │                         │── 9. Join Video Call ───►│\n"
        "      │◄═══════════════════════ P2P Encrypted Audio/Video Stream ══════════════════►│",
        title="Figure 4.7: UML Sequence Diagram for Mentorship Booking & WebRTC Meeting Handshake"
    )
    
    add_h2(doc, "4.5 Mathematical Formulation of AI Career Matchmaking Algorithm")
    add_p(doc, 
        "To maximize mentorship efficacy and streamline alumni discovery, ConnectAlum incorporates an algorithmic matchmaking scoring formulation. Rather than displaying an arbitrary directory list, the system ranks prospective alumni mentors for a requesting student using a Multi-Criteria Decision Analysis (MCDA) composite score. The mathematical model evaluates four distinct dimensions: technical skill similarity, domain/department affinity, professional experience seniority, and geographical co-location."
    )
    add_p(doc, 
        "Let S represent the student profile and A represent an alumnus profile. The composite matchmaking score MatchScore(S, A) is formulated as:"
    )
    
    add_callout(doc,
        "                      COMPOSITE MATCHMAKING EQUATION\n\n"
        "   MatchScore(S, A) = w1 * J(Skills_S, Skills_A) + w2 * δ(Dept_S, Dept_A) \n"
        "                      + w3 * f(Exp_A, Exp_Target) + w4 * Geo(Loc_S, Loc_A)\n\n"
        "Where the normalized weights satisfy the convex constraint:\n"
        "   w1 + w2 + w3 + w4 = 1.0    (Specifically: w1 = 0.40, w2 = 0.25, w3 = 0.20, w4 = 0.15)",
        title="Mathematical Formulation: Composite Career Matchmaking Score"
    )
    
    add_p(doc, 
        "The mathematical formulation of each constitutive metric is defined as follows:"
    )
    add_bullet(doc, "Quantified using the Jaccard Similarity Coefficient over the student's desired learning tags and the alumnus's verified skill inventory: J(Skills_S, Skills_A) = |Skills_S ∩ Skills_A| / |Skills_S ∪ Skills_A|. This yields a normalized real value in the closed interval [0.0, 1.0].", bold_prefix="1. Technical Skill Overlap J(Skills_S, Skills_A): ")
    add_bullet(doc, "Modeled via the Kronecker Delta function: δ(Dept_S, Dept_A) = 1 if Dept_S == Dept_A, else 0. This gives priority to alumni who graduated from the exact same institutional department.", bold_prefix="2. Departmental Affinity δ(Dept_S, Dept_A): ")
    add_bullet(doc, "Calculated using a bounded saturation function that prevents disproportionate penalization while favoring optimal career mentorship bands (3 to 8 years experience): f(Exp_A) = 1 - e^(-0.35 * YearsExperience_A).", bold_prefix="3. Professional Experience Seniority f(Exp_A): ")
    add_bullet(doc, "Evaluates metro-region alignment between student target locations and current alumni corporate hubs: Geo(Loc_S, Loc_A) = 1.0 if City_S == City_A, 0.5 if Country_S == Country_A, else 0.1.", bold_prefix="4. Geographic Proximity Factor Geo(Loc_S, Loc_A): ")
    
    add_h2(doc, "4.6 Detailed Module-by-Module Implementation")
    
    add_h3(doc, "4.6.1 Module 1: Serverless Express-in-Next.js Hybrid Bridge (`app/api/[[...routes]]`)")
    add_p(doc, 
        "A critical engineering breakthrough of the ConnectAlum platform is the unification of an enterprise-grade Express.js application inside Next.js 15's App Router environment. Next.js 15 route handlers traditionally operate on standard web Request and Response objects, whereas Express operates on Node HTTP IncomingMessage and ServerResponse streams. To bridge this divide, ConnectAlum establishes a wildcard catch-all route handler at `app/api/[[...routes]]/route.js` that intercepts incoming HTTP requests, maps them to `server/app.js`, and streams back responses without requiring a separate standalone Node daemon."
    )
    
    add_code_block(doc,
        "// File: app/api/[[...routes]]/route.js\n"
        "import app from '@/server/app';\n"
        "import { connectDB } from '@/server/config/db';\n"
        "\n"
        "// Guarantee active MongoDB Atlas connection before request processing\n"
        "const handler = async (req, context) => {\n"
        "  await connectDB();\n"
        "  return new Promise((resolve) => {\n"
        "    app(req, context, (result) => {\n"
        "      resolve(result);\n"
        "    });\n"
        "  });\n"
        "};\n"
        "\n"
        "export { handler as GET, handler as POST, handler as PUT, handler as DELETE, handler as PATCH };",
        caption="Code Listing 4.1: Express-in-Next.js Serverless Bridge Route Handler"
    )
    
    add_h3(doc, "4.6.2 Module 2: JWT Authentication, Authorization & Security Engine")
    add_p(doc, 
        "The security engine is encapsulated in `server/controllers/authController.js` and `server/middleware/auth.js`. Passwords undergo cryptographic salt-hashing using Bcrypt with 10 salt rounds before persistence. Upon credential verification, an RFC 7519 JSON Web Token is signed using the server's private secret (`process.env.JWT_SECRET`) with a 7-day expiration. The token is dispatched in an `httpOnly`, `sameSite=lax` cookie, shielding it from browser script execution."
    )
    
    add_code_block(doc,
        "// File: server/middleware/auth.js - Role-Based Route Guard\n"
        "const jwt = require('jsonwebtoken');\n"
        "const User = require('../models/User');\n"
        "\n"
        "exports.protect = async (req, res, next) => {\n"
        "  let token = req.cookies?.token || req.headers.authorization?.split(' ')[1];\n"
        "  if (!token) {\n"
        "    return res.status(401).json({ success: false, message: 'Unauthorized access. Token missing.' });\n"
        "  }\n"
        "  try {\n"
        "    const decoded = jwt.verify(token, process.env.JWT_SECRET);\n"
        "    req.user = await User.findById(decoded.id).select('-password');\n"
        "    if (!req.user) return res.status(401).json({ success: false, message: 'User does not exist.' });\n"
        "    next();\n"
        "  } catch (err) {\n"
        "    return res.status(401).json({ success: false, message: 'Token invalid or expired.' });\n"
        "  }\n"
        "};\n"
        "\n"
        "exports.authorize = (...roles) => {\n"
        "  return (req, res, next) => {\n"
        "    if (!roles.includes(req.user.role)) {\n"
        "      return res.status(403).json({ success: false, message: `Role ${req.user.role} is not permitted.` });\n"
        "    }\n"
        "    next();\n"
        "  };\n"
        "};",
        caption="Code Listing 4.2: JWT Verification and Role-Based Access Control Middleware"
    )
    
    add_h3(doc, "4.6.3 Module 3: Alumni & Student Dynamic Profile Management")
    add_p(doc, 
        "The profile subsystem manages comprehensive student and alumni credentials. It handles profile updates, graduation batch mappings, and avatar uploads. Avatar binary streams are intercepted in memory via Multer and forwarded directly to Cloudinary using an upload buffer stream pipeline."
    )
    
    add_code_block(doc,
        "// File: server/controllers/userController.js - Cloudinary Avatar Upload Pipeline\n"
        "const cloudinary = require('../config/cloudinary');\n"
        "const User = require('../models/User');\n"
        "\n"
        "exports.updateAvatar = async (req, res) => {\n"
        "  if (!req.file) {\n"
        "    return res.status(400).json({ success: false, message: 'Please provide an image file.' });\n"
        "  }\n"
        "  // Stream upload buffer to Cloudinary\n"
        "  const uploadStream = cloudinary.uploader.upload_stream(\n"
        "    { folder: 'connectalum/avatars', width: 400, height: 400, crop: 'fill' },\n"
        "    async (error, result) => {\n"
        "      if (error) return res.status(500).json({ success: false, message: 'Cloudinary upload failed.' });\n"
        "      const updatedUser = await User.findByIdAndUpdate(\n"
        "        req.user._id,\n"
        "        { avatar: result.secure_url },\n"
        "        { new: true }\n"
        "      ).select('-password');\n"
        "      res.status(200).json({ success: true, data: updatedUser });\n"
        "    }\n"
        "  );\n"
        "  uploadStream.end(req.file.buffer);\n"
        "};",
        caption="Code Listing 4.3: Memory-Buffered Cloudinary Avatar Upload Stream"
    )
    
    add_h3(doc, "4.6.4 Module 4: Career & Job Referral Portal with Cloudinary File Upload")
    add_p(doc, 
        "The career subsystem allows alumni to publish job and internship opportunities and allows students to submit job applications. The application pipeline accepts PDF documents, checks MIME constraints (`application/pdf`), uploads the file to Cloudinary under the `connectalum/resumes` storage root, and registers the applicant's ObjectId in the job's `applicants` sub-document array."
    )
    
    add_h3(doc, "4.6.5 Module 5: 1-on-1 Mentorship Booking & WebRTC Meeting Integration")
    add_p(doc, 
        "Mentorship sessions follow a strict finite-state-machine: `Pending` -> `Accepted` / `Rejected` -> `Completed`. When an alumnus clicks Accept, the backend controller generates a deterministic, collision-free meeting room identifier: `connectalum-session-${mentorshipId}`. When either party clicks 'Join Video Call', the client dynamically mounts the Jitsi Meet external API script, creating an encrypted WebRTC video conference directly inside the page without external downloads."
    )
    
    add_code_block(doc,
        "// File: components/MentorshipModal.jsx - Embedded Jitsi WebRTC Conference\n"
        "import React, { useEffect } from 'react';\n"
        "\n"
        "export default function VideoMeetingRoom({ roomName, user, onClose }) {\n"
        "  useEffect(() => {\n"
        "    const domain = 'meet.jit.si';\n"
        "    const options = {\n"
        "      roomName: roomName,\n"
        "      width: '100%',\n"
        "      height: 600,\n"
        "      parentNode: document.querySelector('#jitsi-container'),\n"
        "      userInfo: { displayName: user.name, email: user.email },\n"
        "      configOverwrite: { startWithAudioMuted: false, startWithVideoMuted: false },\n"
        "      interfaceConfigOverwrite: { SHOW_JITSI_WATERMARK: false }\n"
        "    };\n"
        "    const api = new window.JitsiMeetExternalAPI(domain, options);\n"
        "    return () => api.dispose();\n"
        "  }, [roomName, user]);\n"
        "\n"
        "  return (\n"
        "    <div className='fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4'>\n"
        "      <div className='bg-white rounded-2xl w-full max-w-5xl overflow-hidden shadow-2xl'>\n"
        "        <div className='p-4 bg-navy-900 text-white flex justify-between items-center'>\n"
        "          <h3 className='font-bold text-lg'>Live 1-on-1 Mentorship Conference</h3>\n"
        "          <button onClick={onClose} className='px-3 py-1 bg-red-600 rounded-lg text-sm'>End Call</button>\n"
        "        </div>\n"
        "        <div id='jitsi-container' className='w-full h-[600px]'></div>\n"
        "      </div>\n"
        "    </div>\n"
        "  );\n"
        "}",
        caption="Code Listing 4.4: Dynamic Jitsi Meet WebRTC Video Room Integration"
    )
    
    add_h3(doc, "4.6.6 Module 6: Interactive Community Feed, Discussions & Live Polling")
    add_p(doc, 
        "The community feed fosters peer-to-peer and alumni-student discussions. Discussions support categorization (`Career Advice`, `Tech Trends`, `Placement Prep`), tags, upvotes, and threaded replies. Concurrently, the Polling engine allows administrators and verified alumni to poll the student body on critical topics (e.g., 'Preferred Tech Stack for Upcoming Campus Hackathon'). Polling results update reactively using state synchronization."
    )
    
    add_h3(doc, "4.6.7 Module 7: Alumni Event Management & RSVP Engine")
    add_p(doc, 
        "The event engine coordinates physical and virtual institutional gatherings. Each event record tracks maximum capacity, registration deadlines, and attendee rosters. When a student or alumnus clicks RSVP, the system executes an atomic `$addToSet` operation on the `attendees` array, preventing race conditions during concurrent seat reservations."
    )
    
    add_h3(doc, "4.6.8 Module 8: Alumni Giving, Campaigns & Donation Processing")
    add_p(doc, 
        "The donation module manages philanthropic institutional giving. Campaigns specify fundraising goals, categories (e.g., 'Merit Scholarships', 'Robotics Lab Equipment'), and target milestones. The controller computes running totals, percentage progress metrics, and displays an honorary Wall of Benefactors."
    )
    
    add_h3(doc, "4.6.9 Module 9: Admin Governance, Moderation & Institutional Analytics")
    add_p(doc, 
        "The administration dashboard provides executive oversight over the platform. Administrators can inspect global metrics: Total Registered Alumni, Total Students, Active Mentorship Hours, Job Application Throughput, and Campaign Contributions. Furthermore, administrators possess administrative rights to moderate inappropriate forum posts and ban fraudulent accounts."
    )
    
    add_h3(doc, "4.6.10 Module 10: Asynchronous Notification Dispatcher & SMTP Mailer")
    add_p(doc, 
        "The notification engine operates across two tiers: persistent in-app notifications stored in MongoDB and transactional emails dispatched via Nodemailer. Whenever a mentorship request is initiated or updated, an email is automatically formatted using responsive HTML templates and dispatched through SMTP transports."
    )
    
    add_h2(doc, "4.7 Software Testing & Quality Assurance")
    
    add_h3(doc, "4.7.1 Testing Methodologies: Unit, Integration, API & UI Testing")
    add_p(doc, 
        "To guarantee enterprise-grade software stability, ConnectAlum was subjected to a comprehensive multi-tier testing methodology:"
    )
    add_bullet(doc, "Individual controller algorithms, cryptographic hashing routines, and data transformation helpers were tested in isolation using Node assert suites.", bold_prefix="Unit Testing: ")
    add_bullet(doc, "Every REST API endpoint was tested against positive, negative, and boundary payloads using Postman collection runner scripts, verifying HTTP status codes, JSON schema conformity, and cookie headers.", bold_prefix="API Integration Testing: ")
    add_bullet(doc, "Simulated multi-role user journeys: Student registering -> Alumni approving mentorship -> Video room spawning -> Feedback submission.", bold_prefix="End-to-End User Journeys: ")
    add_bullet(doc, "Assessed interface rendering across Chrome, Firefox, Edge, and Safari viewports ranging from 375px mobile displays to 4K ultra-wide monitors.", bold_prefix="Responsive UI Verification: ")
    
    add_h3(doc, "4.7.2 Comprehensive Test Case Specifications & Results (TC01 to TC25)")
    add_p(doc, 
        "Table 4.7 provides the formal verification matrix for 25 rigorous test cases (TC01 to TC25) executed across the ConnectAlum platform."
    )
    
    tc_headers = ["ID", "Test Case Description", "Test Input / Action", "Expected Outcome", "Actual Result", "Status"]
    tc_data = [
        ["TC01", "User Registration - Valid", "New student details with valid email and password (8+ chars)", "HTTP 201 Created; User document saved; JWT cookie issued", "User created; JWT cookie received", "Pass"],
        ["TC02", "User Registration - Duplicate Email", "Register with already registered email", "HTTP 400 Bad Request; 'Email already registered' error", "Error returned as expected", "Pass"],
        ["TC03", "User Registration - Short Password", "Password with 4 characters", "HTTP 400 Bad Request; Validation error triggered", "Validation error caught", "Pass"],
        ["TC04", "User Login - Valid Credentials", "Correct email and matching password", "HTTP 200 OK; JWT token issued in httpOnly cookie", "Successful login & cookie set", "Pass"],
        ["TC05", "User Login - Incorrect Password", "Correct email with invalid password", "HTTP 401 Unauthorized; 'Invalid credentials' error", "HTTP 401 returned", "Pass"],
        ["TC06", "Protected Route without Token", "GET /api/users/profile without cookie", "HTTP 401 Unauthorized; Access denied", "Access denied", "Pass"],
        ["TC07", "RBAC - Student Accessing Admin Route", "Student token accessing GET /api/admin/metrics", "HTTP 403 Forbidden; 'Access forbidden' message", "HTTP 403 returned", "Pass"],
        ["TC08", "Alumni Directory Search Filter", "Query /api/users/alumni?department=CSE", "HTTP 200 OK; Returns only CSE alumni records", "Filtered results match CSE", "Pass"],
        ["TC09", "Book Mentorship Session", "Valid mentorId, topic, slot date & time", "HTTP 201 Created; Mentorship status set to 'pending'", "Session created in pending state", "Pass"],
        ["TC10", "Alumni Accept Mentorship", "Alumni calls PATCH /api/mentorship/:id/accept", "HTTP 200 OK; Status 'accepted'; Jitsi link generated", "Status changed; link created", "Pass"],
        ["TC11", "Alumni Reject Mentorship", "Alumni calls PATCH /api/mentorship/:id/reject", "HTTP 200 OK; Status updated to 'rejected'", "Status changed to rejected", "Pass"],
        ["TC12", "Join Jitsi Video Call", "Mount Jitsi conference with room identifier", "WebRTC handshake establishes video/audio stream", "Video call active in browser", "Pass"],
        ["TC13", "Post Job Vacancy - Alumni", "Valid job payload (title, company, description)", "HTTP 201 Created; Job listed in public directory", "Job created and visible", "Pass"],
        ["TC14", "Apply for Job with PDF Resume", "Multipart upload with .pdf resume file (2MB)", "HTTP 200 OK; File uploaded to Cloudinary; applicant added", "Resume stored; applicant logged", "Pass"],
        ["TC15", "Apply for Job with Invalid File Type", "Upload .exe file instead of .pdf", "HTTP 400 Bad Request; 'Only PDF files allowed'", "Error caught; upload blocked", "Pass"],
        ["TC16", "Create Community Discussion Post", "Post title, category 'Career Advice', body text", "HTTP 201 Created; Post rendered on community feed", "Discussion posted to feed", "Pass"],
        ["TC17", "Add Threaded Comment to Post", "Comment body submitted on discussion post", "HTTP 200 OK; Comment appended to comments array", "Comment added and displayed", "Pass"],
        ["TC18", "Upvote Discussion Post", "Click upvote on discussion post", "HTTP 200 OK; Upvote count increments by 1", "Upvote counter incremented", "Pass"],
        ["TC19", "Duplicate Upvote Prevention", "Click upvote second time on same post", "HTTP 200 OK; Upvote count decrements (toggle off)", "Upvote toggled correctly", "Pass"],
        ["TC20", "Vote in Live Poll", "Select option and submit vote", "HTTP 200 OK; Option count +1; Voter logged", "Vote counted; percentages updated", "Pass"],
        ["TC21", "Prevent Duplicate Poll Voting", "Attempt to vote second time in same poll", "HTTP 400 Bad Request; 'Already voted in this poll'", "Duplicate vote prevented", "Pass"],
        ["TC22", "RSVP for Campus Event", "Student clicks RSVP on upcoming hackathon", "HTTP 200 OK; User added to attendees; capacity -1", "RSVP confirmed; seat reserved", "Pass"],
        ["TC23", "Donate to Alumni Campaign", "Submit donation with amount & transactionId", "HTTP 200 OK; Campaign raisedAmount increased", "Raised total updated", "Pass"],
        ["TC24", "Admin Fetch Institutional Metrics", "Admin token accessing GET /api/admin/metrics", "HTTP 200 OK; Returns aggregate counts of all collections", "Metrics data received", "Pass"],
        ["TC25", "User Logout & Cookie Cleared", "POST /api/auth/logout", "HTTP 200 OK; Token cookie cleared with expired timestamp", "Session terminated cleanly", "Pass"]
    ]
    create_styled_table(doc, tc_headers, tc_data, col_widths=[0.6, 1.8, 1.8, 1.4, 1.2, 0.6], caption="Table 4.7: Comprehensive System Test Cases & Verification Results (TC01 - TC25)")
    
    doc.add_page_break()

print("Chapter 4 module defined successfully!")
