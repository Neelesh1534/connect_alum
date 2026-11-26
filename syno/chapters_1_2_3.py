"""
Chapters 1, 2, and 3 generator module for ConnectAlum Industrial Training Report.
Written for Neelesh Pathak.
"""

from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from report_helpers import (
    add_p, add_bullet, add_h1, add_h2, add_h3,
    add_callout, add_code_block, create_styled_table
)

def add_chapter_1(doc):
    add_h1(doc, "CHAPTER 1: INTRODUCTION TO THE ORGANIZATION")
    
    add_h2(doc, "1.1 Company Profile: Udemy & London App Brewery")
    add_p(doc, 
        "Industrial training in cutting-edge computer science disciplines demands exposure to globally recognized curricula that bridge theoretical classroom computer science with rapid, enterprise-level commercial software engineering. For this industrial training, the learning curriculum and practical engineering mentorship were undertaken through the globally acclaimed technology education provider Udemy, in collaboration with The London App Brewery. Founded in 2010 by Eren Bali, Oktay Caglar, and Gagan Biyani, Udemy has grown into the world's premier open online learning marketplace, serving over 65 million students, 75,000 instructors, and more than 870 million course enrollments across 180 countries. Headquartered in San Francisco, California, with major technological hubs in Denver, Dublin, Ankara, Gurugram, and Melbourne, Udemy provides an enterprise-grade cloud learning infrastructure designed to upskill engineers in production-grade software development."
    )
    add_p(doc, 
        "The curriculum was created and instructed by Dr. Angela Yu, Lead Instructor and Founder of The London App Brewery. Dr. Angela Yu is widely recognized as one of the world's most accomplished software engineering educators, having personally trained over 2.5 million developers globally and consulted for prominent technology corporations including Google, Twitter, and Facebook. The London App Brewery is London's leading in-person coding bootcamp, renowned for its intensive, project-driven pedagogy that emphasizes industrial software architecture, clean code standards, asynchronous programming, database normalization, and full-stack deployment."
    )
    
    add_callout(doc, 
        "Organization: Udemy, Inc. (Nasdaq: UDMY) in partnership with The London App Brewery\n"
        "Lead Instructor & External Mentor: Dr. Angela Yu, Developer & Lead Instructor\n"
        "Headquarters: 600 Harrison St, 3rd Floor, San Francisco, CA 94107, USA\n"
        "Global Technology Footprint: Over 65 Million Students, 16,000+ Enterprise Corporate Clients (including 80% of Fortune 100)\n"
        "Pedagogical Philosophy: Project-Based Immersive Engineering, Industry-Standard SDLC, Clean Code, Agile Sprint Delivery.",
        title="Institutional & Mentorship Profile Summary"
    )
    
    add_h2(doc, "1.2 Services, Pedagogical Methodology and Global Products")
    add_p(doc, 
        "Udemy operates a massive distributed cloud learning platform powered by high-availability microservices. Its core service offerings span three primary strategic divisions: (1) Udemy Marketplace, offering on-demand technical courses in software development, data science, artificial intelligence, and cloud DevOps; (2) Udemy Business, providing tailored corporate learning solutions and sandbox engineering labs to multinational enterprises; and (3) Udemy Interactive Practice Environments, which feature browser-based integrated development environments (IDEs), automated code evaluation engines, and real-time syntax linters."
    )
    add_p(doc, 
        "The pedagogical framework utilized throughout this industrial training program follows an immersive, constructivist learning model. Rather than relying on passive lecture consumption, the curriculum forces trainees to build fully functional software applications from scratch at every stage. Key pedagogical pillars include:"
    )
    add_bullet(doc, "Comprehensive mastery of full-stack engineering fundamentals, transitioning systematically from semantic markup and dynamic client-side scripting to distributed serverless architectures, RESTful API design, and NoSQL database optimization.", bold_prefix="Systematic Skill Scaffolding: ")
    add_bullet(doc, "Adherence to industry-standard Software Development Life Cycle (SDLC) methodologies, including Git branching strategies, code modularity, environment separation (development, staging, production), and comprehensive defensive coding.", bold_prefix="Industry-Standard SDLC Integration: ")
    add_bullet(doc, "Exposure to production-level debugging, automated testing, API mocking via Postman, and deployment pipelines using modern cloud platforms such as MongoDB Atlas and Cloudinary CDN.", bold_prefix="Production-Grade Tooling: ")
    
    add_h2(doc, "1.3 Organizational Structure & Learning Platform Architecture")
    add_p(doc, 
        "The organizational hierarchy supporting Udemy and The London App Brewery is engineered to deliver high-availability, low-latency educational content to millions of concurrent developers worldwide. The platform's technical infrastructure is divided into several specialized engineering divisions:"
    )
    add_bullet(doc, "Responsible for maintaining video streaming pipelines, content delivery networks (CDNs), edge caching, and interactive coding sandboxes with 99.99% service availability.", bold_prefix="Core Platform Infrastructure: ")
    add_bullet(doc, "Specialized software architects and lead instructors who design curriculum roadmaps aligned with prevailing industry demands (e.g., Next.js 15, React 19, TypeScript, and Cloud-Native Microservices).", bold_prefix="Curriculum Engineering & Content Architecture: ")
    add_bullet(doc, "Teams focused on verifying that all capstone projects meet strict industrial criteria regarding code readability, algorithmic complexity, database indexing, and cybersecurity protection.", bold_prefix="Quality Assurance & Academic Assessment: ")
    
    add_p(doc, 
        "Figure 1.1 illustrates the organizational and learning platform architecture under which the training curriculum was administered, showcasing the hierarchical flow from platform infrastructure down to individual project execution and verification."
    )
    
    # Text-based diagram box for Figure 1.1
    add_callout(doc,
        "┌────────────────────────────────────────────────────────────────────────┐\n"
        "│              UDEMY & THE LONDON APP BREWERY LEADERSHIP                 │\n"
        "│                Executive Board & Global Operations                     │\n"
        "└──────────────────────────────────┬─────────────────────────────────────┘\n"
        "                                   │\n"
        "         ┌─────────────────────────┴─────────────────────────┐\n"
        "         ▼                                                   ▼\n"
        "┌──────────────────────────────────┐        ┌──────────────────────────────────┐\n"
        "│   PLATFORM ENGINEERING DIVISION  │        │   CURRICULUM ARCHITECTURE DIV.   │\n"
        "│  - Distributed Video CDN (Edge)  │        │  - Lead Instructor: Dr. Angela Yu │\n"
        "│  - Interactive Cloud Sandboxes   │        │  - Full-Stack Syllabus Design    │\n"
        "│  - Automated Code Assessment     │        │  - Industrial Project Roadmaps   │\n"
        "└─────────────────┬────────────────┘        └─────────────────┬────────────────┘\n"
        "                  │                                           │\n"
        "                  └─────────────────────┬─────────────────────┘\n"
        "                                        ▼\n"
        "                    ┌──────────────────────────────────────┐\n"
        "                    │    FULL-STACK WEB TRAINING COHORT    │\n"
        "                    │   62-Hour Comprehensive Curriculum   │\n"
        "                    └───────────────────┬──────────────────┘\n"
        "                                        ▼\n"
        "                    ┌──────────────────────────────────────┐\n"
        "                    │     TRAINEE: NEELESH PATHAK          │\n"
        "                    │  Role: Full-Stack Trainee Engineer   │\n"
        "                    │  Capstone Deliverable: ConnectAlum   │\n"
        "                    └──────────────────────────────────────┘",
        title="Figure 1.1: Organizational Hierarchy and Platform Training Architecture"
    )
    
    add_h2(doc, "1.4 Department of Training: Full-Stack Web Development Division")
    add_p(doc, 
        "The training was conducted within the specialized Full-Stack Web Development Division. This division focuses exclusively on engineering scalable, end-to-end web applications utilizing the modern JavaScript/TypeScript ecosystem. The division emphasizes full-stack mastery, ensuring that an engineer possesses deep competence across all tiers of modern software: responsive user interface construction, state management, asynchronous client-server communication, server-side business logic orchestration, database schema normalization and indexing, and cloud-based media processing. Under this division, trainee Neelesh Pathak was assigned the capstone responsibility of architecting and implementing the ConnectAlum platform, applying every technical facet acquired during the instructional modules."
    )
    
    doc.add_page_break()

def add_chapter_2(doc):
    add_h1(doc, "CHAPTER 2: TRAINING OVERVIEW")
    
    add_h2(doc, "2.1 Objectives of the Industrial Training Program")
    add_p(doc, 
        "The primary purpose of industrial training in the 7th semester of the Bachelor of Technology (B.Tech) Computer Science and Engineering program is to transition students from theoretical computing concepts to industrial-grade software engineering practices. The specific pedagogical and practical objectives of this training program were formulated as follows:"
    )
    add_bullet(doc, "To acquire rigorous practical proficiency in modern client-side technologies (HTML5, modern CSS3, Tailwind CSS, JavaScript ES6+, React 19, and Next.js 15) and server-side runtimes (Node.js, Express.js, MongoDB Atlas).", bold_prefix="Mastery of Full-Stack Architecture: ")
    add_bullet(doc, "To experience and execute the entire Software Development Life Cycle (SDLC)—from initial problem statement formulation and requirements engineering to architectural system design, database modeling, algorithmic implementation, unit testing, and production deployment.", bold_prefix="End-to-End SDLC Execution: ")
    add_bullet(doc, "To design robust, scalable, and normalized NoSQL databases using MongoDB Atlas and Mongoose ODM, implementing proper indexing, compound constraints, and referential integrity through population pipelines.", bold_prefix="Advanced Database Engineering: ")
    add_bullet(doc, "To implement industry-standard cybersecurity patterns, including JSON Web Token (JWT) stateless authentication, cryptographic salt-hashing via Bcrypt, role-based access control (RBAC), and protection against Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF).", bold_prefix="Production Security Patterns: ")
    add_bullet(doc, "To integrate real-time peer-to-peer audio/video communication using WebRTC and the Jitsi Meet API, alongside third-party cloud media storage (Cloudinary) and automated SMTP email dispatchers (Nodemailer).", bold_prefix="Third-Party API & Cloud Integration: ")
    add_bullet(doc, "To develop a high-impact, real-world capstone software system (ConnectAlum) that resolves acute institutional communication and mentorship bottlenecks experienced by universities.", bold_prefix="Capstone Solution Delivery: ")
    
    add_h2(doc, "2.2 Comprehensive 8-Week Training Schedule & Syllabus")
    add_p(doc, 
        "The industrial training was executed across an intensive 8-week schedule, corresponding to the 62 hours of structured coursework, coding laboratories, assignments, and capstone software development. Table 2.1 delineates the week-by-week curriculum breakdown, chronological dates, learning modules, and practical deliverables completed by Neelesh Pathak."
    )
    
    sched_headers = ["Phase / Period", "Chronological Dates", "Modules & Technical Topics Covered", "Practical Lab Deliverables & Milestones"]
    sched_data = [
        ["Phase 1 (Weeks 1-2)", "19/01/2026 to 31/01/2026", 
         "Orientation, Development Environment Setup, Advanced HTML5 Semantic Architecture, Modern CSS3 Layouts, CSS Grid & Flexbox.",
         "Configured VS Code, Git/GitHub, Node runtime; built multi-device responsive web layouts and accessible semantic UI components."],
        ["Phase 2 (Weeks 3-4)", "02/02/2026 to 14/02/2026",
         "Core JavaScript (ES6+), Execution Context, Call Stack, Event Loop, Closures, Prototypal Inheritance, DOM Manipulation, Event Listeners.",
         "Engineered interactive DOM calculators, dynamic event handlers, and algorithmic problem-solving scripts in pure ES6+."],
        ["Phase 3 (Weeks 5-6)", "16/02/2026 to 28/02/2026",
         "Asynchronous JavaScript: Promises, Async/Await, Fetch API, AJAX, Server-Side Fundamentals with Node.js & NPM package ecosystem.",
         "Constructed command-line utilities, asynchronous API weather consumers, and custom NPM utility packages."],
        ["Phase 4 (Weeks 7-8)", "02/03/2026 to 14/03/2026",
         "Express.js Web Framework, Middleware Architecture, Routing Engines, RESTful API Design Principles, Postman Testing Suites.",
         "Developed monolithic REST APIs with Express; implemented custom logging, body-parsing, and error-handling middleware."],
        ["Phase 5 (Weeks 9-11)", "16/03/2026 to 04/04/2026",
         "Database Engineering with MongoDB Atlas, NoSQL Concepts, Document Schemas, Mongoose ODM, Validation, Indexing, CRUD Operations.",
         "Designed normalized multi-collection schemas; implemented compound indexes, virtual attributes, and aggregation pipelines."],
        ["Phase 6 (Weeks 12-14)", "06/04/2026 to 25/04/2026",
         "React 19 Core: JSX, Virtual DOM, Component Life Cycle, Hooks (useState, useEffect, useContext, useRef, useMemo), Tailwind CSS.",
         "Built modular SPA interfaces, reusable UI component libraries, and integrated complex global application state contexts."],
        ["Phase 7 (Weeks 15-17)", "27/04/2026 to 16/05/2026",
         "Next.js 15 Full-Stack Framework: App Router, Server Components vs Client Components, Route Handlers, Serverless Architecture, JWT Security.",
         "Architected the Next.js Express Route Bridge; implemented Bcrypt hashing, secure HTTP-only cookie authentication, and RBAC."],
        ["Phase 8 (Weeks 18-20)", "18/05/2026 to 06/06/2026",
         "Capstone Project Engineering: ConnectAlum Mentorship Engine, WebRTC Video integration, Cloudinary file uploads, Job Board & Discussions.",
         "Engineered complete ConnectAlum full-stack modules; integrated Jitsi WebRTC video bridge, Cloudinary PDF resume pipeline, and live polling."],
        ["Phase 9 (Weeks 21-22)", "08/06/2026 to 19/06/2026",
         "Final Verification, Performance Optimization, Rigorous Testing (TC01-TC25), Lighthouse Audit & Technical Report Preparation.",
         "Executed 25 formal test cases (TC01-TC25); resolved latency bottlenecks; finalized comprehensive project documentation and report."]
    ]
    create_styled_table(doc, sched_headers, sched_data, col_widths=[1.1, 1.5, 2.2, 2.2], caption="Table 2.1: Comprehensive Industrial Training Schedule & Deliverables (19/01/2026 - 19/06/2026)")
    
    add_h2(doc, "2.3 Roles, Responsibilities and Trainee Engineering Deliverables")
    add_p(doc, 
        "Throughout the industrial training tenure from 19/01/2026 to 19/06/2026, Neelesh Pathak operated with the designated role and responsibilities of a Full-Stack Trainee Software Engineer in the Department of Computer Science and Engineering, Graphic Era Hill University, Bhimtal Campus. The training curriculum was executed under the academic supervision of Internal Guide Mr. Shashi Kumar Sharma (Assistant Professor, Department of CSE), under the administrative leadership of Prof. Ankur Bisht (Head of Department, CSE) and Prof. (Dr.) A.K. Nair (Campus Director, GEHU Bhimtal), in conjunction with external online curriculum mentorship by Dr. Angela Yu (London App Brewery / Udemy). The specific engineering responsibilities executed included:"
    )
    add_bullet(doc, "Analyzing institutional alumni-student interaction bottlenecks and transforming user requirements into technical software specifications, use case scenarios, and architectural blueprints.", bold_prefix="Requirements Engineering & System Architecture: ")
    add_bullet(doc, "Engineering the core backend service layer in Express.js, designing RESTful API endpoints for authentication, profile management, mentorship scheduling, job listings, community discussions, and donations.", bold_prefix="Backend API Engineering: ")
    add_bullet(doc, "Constructing the Next.js 15 client-side application using React 19 and Tailwind CSS, ensuring clean component decomposition, intuitive user workflows, and complete responsiveness across mobile, tablet, and desktop viewports.", bold_prefix="Modern Frontend Development: ")
    add_bullet(doc, "Structuring 10 comprehensive Mongoose collections, establishing relational consistency across distributed documents, implementing automated timestamping, and optimizing query speeds via index definitions.", bold_prefix="Database Modeling & Performance Tuning: ")
    add_bullet(doc, "Configuring secure multipart file pipelines for PDF resumes and profile avatars via Multer and Cloudinary; integrating the Jitsi Meet external API for embedded WebRTC video meetings.", bold_prefix="Third-Party Cloud Integration: ")
    add_bullet(doc, "Authoring unit and integration test scripts using Postman and Jest; logging defects, performing regression tests, and benchmarking system response times.", bold_prefix="Quality Assurance & Verification: ")
    
    doc.add_page_break()

def add_chapter_3(doc):
    add_h1(doc, "CHAPTER 3: TECHNOLOGIES AND TOOLS STUDIED")
    
    add_h2(doc, "3.1 Overview of the Modern Full-Stack Technology Landscape")
    add_p(doc, 
        "Modern enterprise web application engineering has undergone a profound paradigm shift over the past decade. Traditional web architectures typically relied on server-side monolithic rendering engines (such as PHP, ASP.NET, or Java Servlets) that re-rendered and transmitted entire HTML documents over HTTP upon every client interaction. While simple, this legacy paradigm suffered from high server load, poor bandwidth efficiency, and sluggish, jarring user experiences. The advent of modern JavaScript runtimes, client-side component libraries, and serverless edge frameworks has given rise to the modern Full-Stack Architecture, which decouples presentation, business logic, and persistence into highly optimized, distributed tiers."
    )
    add_p(doc, 
        "During this industrial training, an advanced technology stack was studied and practically applied. Table 3.1 classifies the complete technology bundle mastered during the training, highlighting each tool's architectural category and industry utility."
    )
    
    tech_headers = ["Technology / Tool", "Architectural Category", "Primary Industrial Utility in ConnectAlum Platform"]
    tech_data = [
        ["Next.js 15", "Full-Stack React Framework", "Provides App Router, Hybrid Server/Client Components, dynamic Route Handlers, and SEO optimization."],
        ["React 19", "Frontend Component Library", "Powers dynamic UI rendering, reactive state management, Virtual DOM diffing, and component reusability."],
        ["Node.js (v20+)", "Backend Runtime Environment", "Executes asynchronous, event-driven JavaScript on the server with high-throughput V8 engine."],
        ["Express.js (v4.19)", "Backend Web Framework", "Orchestrates RESTful routing, middleware chaining, request validation, and HTTP controllers."],
        ["MongoDB Atlas", "Distributed NoSQL Database", "Stores flexible, schema-less JSON-like BSON documents with enterprise-grade cloud scaling and replica sets."],
        ["Mongoose ODM (v8.3)", "Object Data Modeling", "Provides rigid schema definitions, validation rules, lifecycle hooks, and cross-collection population."],
        ["Tailwind CSS (v3.4)", "Utility-First CSS Framework", "Enables rapid, bespoke, responsive UI development without leaving JSX component templates."],
        ["JSON Web Tokens (JWT)", "Stateless Security Protocol", "Encapsulates digitally signed user identity claims for stateless session authorization over HTTP."],
        ["Bcrypt.js", "Cryptographic Salt-Hashing", "Protects user passwords against rainbow tables and brute-force attacks via adaptive work factors."],
        ["Cloudinary SDK", "Cloud Media Management CDN", "Handles automatic cloud storage, optimization, transformation, and CDN delivery for images and PDF resumes."],
        ["Multer", "Multipart Form Middleware", "Parses multipart/form-data streams for secure in-memory and disk-buffered file uploads."],
        ["WebRTC / Jitsi Meet", "Real-Time Communications", "Enables zero-plugin, encrypted, peer-to-peer audio/video conferencing for virtual mentorship sessions."],
        ["Nodemailer", "Automated SMTP Mailer", "Dispatches transactional emails, mentorship booking confirmations, and system alerts via SMTP transports."],
        ["Git & GitHub", "Distributed Version Control", "Tracks code revisions, enables collaborative branching workflows, and manages remote repositories."],
        ["Postman", "API Development & Testing", "Facilitates end-to-end HTTP endpoint testing, payload inspection, header validation, and automated test runs."]
    ]
    create_styled_table(doc, tech_headers, tech_data, col_widths=[1.5, 2.0, 3.5], caption="Table 3.1: Full-Stack Technology Stack Classification & Industry Utility Matrix")
    
    add_h2(doc, "3.2 Detailed Study of Core Frontend Technologies")
    
    add_h3(doc, "3.2.1 HTML5 Semantic Architecture & Modern CSS3 Flexbox/Grid")
    add_p(doc, 
        "HyperText Markup Language 5 (HTML5) forms the fundamental structural backbone of all modern web applications. Unlike its predecessors, HTML5 introduces rich semantic tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) that convey precise structural meaning to web browsers, screen readers, and search engine crawlers. In the ConnectAlum platform, semantic HTML5 ensures complete accessibility (a11y) compliance, structured tab navigation, and robust screen parsing across desktop and mobile devices."
    )
    add_p(doc, 
        "Cascading Style Sheets Level 3 (CSS3) provides the presentation layer. The training provided deep mastery over CSS Flexbox (One-Dimensional layout model) and CSS Grid (Two-Dimensional layout model). Flexbox is utilized extensively for alignment, distribution of space, and dynamic responsiveness within component navigation bars, user profile badges, and card headers. CSS Grid is deployed for complex macro-layouts, such as the multi-column alumni directory grid, the community feed masonry display, and the administrative statistical KPI dashboard."
    )
    
    add_h3(doc, "3.2.2 Modern JavaScript (ES6+): Closures, Promises & Asynchronous Execution")
    add_p(doc, 
        "JavaScript (ECMAScript 2015/ES6 and beyond) is the universal execution engine of full-stack development. The training covered advanced language constructs that dictate performance and asynchronous correctness:"
    )
    add_bullet(doc, "Functions bundled together with references to their lexical environment. Closures enable private state encapsulation within custom React hooks and utility modules.", bold_prefix="Lexical Scope & Closures: ")
    add_bullet(doc, "The single-threaded execution model of JavaScript relies on the Call Stack, Web APIs, Task Queue (Macrotasks), and Microtask Queue (Promises). Understanding the Event Loop is critical for preventing thread blocking during heavy data transformations.", bold_prefix="The JavaScript Event Loop: ")
    add_bullet(doc, "Replaced cumbersome callback pyramids with readable, declarative asynchronous code. Promises manage non-blocking network I/O, database queries, and external API requests seamlessly.", bold_prefix="Promises and Async/Await: ")
    add_bullet(doc, "Streamlined data manipulation through array destructuring, object spreading, rest parameters, arrow functions, and higher-order array methods (`.map()`, `.filter()`, `.reduce()`).", bold_prefix="ES6+ Syntactic Enhancements: ")
    
    add_code_block(doc,
        "// Demonstrating ES6+ Asynchronous Execution with Error Handling in ConnectAlum\n"
        "export const fetchAlumniProfiles = async (filterCriteria = {}) => {\n"
        "  try {\n"
        "    const queryParams = new URLSearchParams(filterCriteria).toString();\n"
        "    const response = await fetch(`/api/users/alumni?${queryParams}`, {\n"
        "      method: 'GET',\n"
        "      headers: { 'Content-Type': 'application/json' }\n"
        "    });\n"
        "    if (!response.ok) {\n"
        "      throw new Error(`HTTP Error! Status: ${response.status}`);\n"
        "    }\n"
        "    const { success, data } = await response.json();\n"
        "    return success ? data : [];\n"
        "  } catch (error) {\n"
        "    console.error('[Service Error] Failed to retrieve alumni profiles:', error.message);\n"
        "    return [];\n"
        "  }\n"
        "};",
        caption="Code Listing 3.1: Clean ES6+ Asynchronous Data Retrieval Pipeline"
    )
    
    add_h3(doc, "3.2.3 Tailwind CSS: Utility-First Styling & JIT Compilation Engine")
    add_p(doc, 
        "Tailwind CSS is a utility-first CSS framework that fundamentally transforms user interface development. Instead of authoring monolithic, bloated custom CSS classes with unpredictable cascade side-effects, developers construct bespoke designs directly inside component markup using atomic utility classes. Key architectural advantages studied include:"
    )
    add_bullet(doc, "The JIT compiler scans JavaScript and JSX files on-the-fly and generates the exact CSS required in real-time, resulting in minuscule production CSS bundles (typically under 15 KB).", bold_prefix="Just-In-Time (JIT) Engine: ")
    add_bullet(doc, "Standardized spacing scales, typographic hierarchies, color palettes, and shadow elevations configured centrally via `tailwind.config.js`.", bold_prefix="Design Token Consistency: ")
    add_bullet(doc, "Intuitive breakpoint prefixes (`sm:`, `md:`, `lg:`, `xl:`) that eliminate media query boilerplate and guarantee fluid responsiveness.", bold_prefix="Mobile-First Responsive Syntax: ")
    
    add_h3(doc, "3.2.4 React 19: Component-Driven Architecture, Hooks & Virtual DOM Reconciliation")
    add_p(doc, 
        "React is Facebook's declarative, component-driven library for building interactive user interfaces. In version 19, React introduces advanced concurrent rendering primitives, enhanced server integration, and refined state management. Central architectural concepts studied and implemented in ConnectAlum include:"
    )
    add_bullet(doc, "The UI is decomposed into small, isolated, and reusable self-contained functions that receive inputs via `props` and maintain private reactive state.", bold_prefix="Component Composition: ")
    add_bullet(doc, "React maintains an in-memory lightweight representation of the actual browser DOM. When component state mutates, React executes a highly optimized heuristic diffing algorithm (the Fiber reconciler) to calculate the minimum set of DOM mutations, minimizing expensive browser repaints and reflows.", bold_prefix="Virtual DOM Reconciliation: ")
    add_bullet(doc, "Deep mastery of functional hooks: `useState` for local reactivity; `useEffect` for synchronizing with external systems; `useContext` for propagating global session and notification state; `useRef` for persistent DOM references; and `useMemo` for memoizing computationally expensive calculations.", bold_prefix="Modern React Hooks: ")
    
    add_h3(doc, "3.2.5 Next.js 15: App Router, Server Components & Dynamic Streaming SSR")
    add_p(doc, 
        "Next.js 15 represents the leading edge of modern web engineering by Vercel. Built on top of React, Next.js provides an opinionated full-stack framework with built-in hybrid rendering. The core Next.js 15 innovations leveraged in ConnectAlum include:"
    )
    add_bullet(doc, "A file-system based routing architecture rooted in the `/app` directory, supporting nested layouts, error boundaries (`error.jsx`), loading skeletons (`loading.jsx`), and parallel routes.", bold_prefix="The App Router Architecture: ")
    add_bullet(doc, "React Server Components (RSC) execute exclusively on the server, fetching data directly from databases with zero client-side JavaScript overhead. Client Components (`'use client'`) are reserved for interactive UI elements requiring state and browser event listeners.", bold_prefix="Server vs. Client Components: ")
    add_bullet(doc, "Next.js replaces traditional Express standalone servers by executing API route handlers (`route.js`) inside serverless micro-functions, providing automatic horizontal scaling, instant cold starts, and zero DevOps overhead.", bold_prefix="Serverless Route Handlers: ")
    
    add_h2(doc, "3.3 Detailed Study of Core Backend & Database Technologies")
    
    add_h3(doc, "3.3.1 Node.js Runtime & V8 Engine Non-Blocking Event-Driven Model")
    add_p(doc, 
        "Node.js is an open-source, cross-platform runtime environment that executes JavaScript code outside of a web browser. Built on Google Chrome's high-performance V8 C++ engine, Node.js uses an event-driven, non-blocking I/O model that makes it lightweight, highly scalable, and ideal for data-intensive real-time applications. Traditional multi-threaded servers (e.g., Apache Tomcat) spawn a dedicated thread for each incoming HTTP connection, consuming 1–2 MB of memory per thread and crashing under high concurrent connection spikes due to thread contention. In contrast, Node.js operates on a single execution thread backed by the Libuv C library, which delegates file system, DNS, and network socket operations to an internal operating system worker thread pool, processing thousands of concurrent requests with minimal RAM consumption."
    )
    
    add_h3(doc, "3.3.2 Express.js: Middleware Pipeline & RESTful Service Architecture")
    add_p(doc, 
        "Express.js is the de facto standard web framework for Node.js, providing a robust set of features for web and mobile applications. The fundamental architectural paradigm of Express is the Middleware Pipeline: an ordered array of functions that have access to the Request object (`req`), the Response object (`res`), and the `next` function in the application’s request-response cycle. In ConnectAlum, Express orchestrates CORS headers, JSON body parsing, authentication token verification, file upload processing, role-based route guarding, and centralized error logging."
    )
    
    add_h3(doc, "3.3.3 MongoDB Atlas & Mongoose ODM: Document Schema Modeling & Indexing")
    add_p(doc, 
        "MongoDB is an industry-leading NoSQL document database designed for scalability, flexibility, and rapid iteration. Documents are stored in Binary JSON (BSON) format, allowing nested arrays, embedded sub-documents, and polymorphic schemas. MongoDB Atlas provides cloud-native automated sharding, cross-region replication, and automatic backups."
    )
    add_p(doc, 
        "Mongoose provides a rigorous Object Data Modeling (ODM) layer on top of MongoDB. While MongoDB is natively schemaless, enterprise applications require strict data integrity. Mongoose enforces strict schema definitions, data type casting, pre/post middleware hooks, and validation rules. Furthermore, Mongoose provides `.populate()`, which simulates relational foreign-key joins by resolving ObjectIds across collections."
    )
    
    add_h3(doc, "3.3.4 Security & Authentication: JSON Web Tokens (JWT) & Bcrypt Password Hashing")
    add_p(doc, 
        "Application security is paramount in institutional platforms housing sensitive student records and career data. The security architecture studied and implemented relies on two cryptographic pillars:"
    )
    add_bullet(doc, "A cryptographic hash algorithm designed specifically for password hashing. Incorporating a configurable salt work-factor (cost factor 10), Bcrypt protects user credentials against pre-computed rainbow table dictionaries and GPU-accelerated brute force attacks.", bold_prefix="Bcrypt Salt Hashing: ")
    add_bullet(doc, "An RFC 7519 open standard for transmitting cryptographically signed JSON payloads between client and server. Tokens consist of a Header, Payload, and HMAC-SHA256 Signature. ConnectAlum transmits JWTs inside `httpOnly` secure cookies, rendering them inaccessible to malicious client-side JavaScript and eliminating XSS token theft.", bold_prefix="Stateless JSON Web Tokens: ")
    
    add_h3(doc, "3.3.5 Cloudinary Media CDN & Multer Multipart File Handling")
    add_p(doc, 
        "Handling user file uploads—specifically profile avatars and PDF resumes—requires specialized infrastructure. Directly writing uploaded files to a local server filesystem in a serverless cloud environment leads to immediate file loss upon container restarts. To resolve this, Multer intercepts incoming `multipart/form-data` streams in server memory, and the Cloudinary SDK streams the file buffer directly to Cloudinary's global media cloud CDN, returning an immutable HTTPS URL stored within the MongoDB document."
    )
    
    add_h3(doc, "3.3.6 WebRTC & Jitsi Meet: Real-Time Peer-to-Peer Video Conferencing")
    add_p(doc, 
        "Web Real-Time Communication (WebRTC) is a groundbreaking standard that enables peer-to-peer audio, video, and data communication directly between browsers without external plugins or third-party software installations. ConnectAlum integrates the Jitsi Meet 8x8 Video API, a WebRTC-compliant enterprise video bridge. When a student and alumnus confirm a mentorship session, the system dynamically generates a cryptographically unique room hash, launching an embedded secure video conference within the web browser."
    )
    
    add_h3(doc, "3.3.7 Automated SMTP Notification Dispatch via Nodemailer")
    add_p(doc, 
        "Nodemailer is a zero-dependency module for Node.js applications enabling automated email dispatching. In ConnectAlum, Nodemailer binds to an enterprise SMTP server (Gmail SMTP / SendGrid) to trigger responsive HTML email notifications for critical lifecycle events: account verification, mentorship booking requests, acceptance confirmations, and direct job application notifications."
    )
    
    add_h2(doc, "3.4 Engineering & Collaboration Tools: Git, GitHub, VS Code, Postman")
    add_p(doc, 
        "Professional software engineering requires mastery over modern development tools. Version control was managed using Git and GitHub, following feature-branch workflows, granular semantic commit messages, and conflict resolution. Visual Studio Code was utilized as the primary IDE, augmented with ESLint, Prettier, and Tailwind CSS IntelliSense. API endpoints were rigorously designed and tested using Postman, establishing automated collection tests, header verifications, and mock server environments."
    )
    
    doc.add_page_break()

print("Chapters 1, 2, and 3 module defined successfully!")
