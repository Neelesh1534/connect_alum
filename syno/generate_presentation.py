"""
Professional 12-Slide Presentation Generator for Neelesh Pathak
ConnectAlum Full-Stack Web Development Industrial Training Presentation
Graphic Era Hill University, Bhimtal Campus
"""

import os
import pptx
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = pptx.Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6] # completely blank
    
    # Professional Palette
    NAVY_DARK = RGBColor(15, 34, 64)       # #0F2240 Deep Navy
    NAVY_BLUE = RGBColor(31, 78, 121)      # #1F4E79 Primary Brand
    ACCENT_BLUE = RGBColor(47, 85, 151)    # #2F5597 Vibrant Accent
    CARD_BG = RGBColor(245, 248, 252)      # #F5F8FC Soft Card Background
    CARD_BORDER = RGBColor(200, 215, 235)  # Border
    TEXT_MAIN = RGBColor(33, 37, 41)       # Dark Charcoal
    TEXT_MUTED = RGBColor(108, 117, 125)   # Muted Gray
    WHITE = RGBColor(255, 255, 255)
    GOLD = RGBColor(218, 165, 32)
    
    logo_path = "syno/gehu_logo.png"

    def add_slide_header(slide, title, category="INDUSTRIAL TRAINING PRESENTATION"):
        # Top banner background bar
        top_bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(1.15))
        top_bar.fill.solid()
        top_bar.fill.fore_color.rgb = NAVY_DARK
        top_bar.line.color.rgb = NAVY_DARK
        
        # Category Tracker
        cat_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.12), Inches(10), Inches(0.3))
        tf_cat = cat_box.text_frame
        tf_cat.word_wrap = True
        p_cat = tf_cat.paragraphs[0]
        p_cat.text = category.upper()
        p_cat.font.name = "Arial"
        p_cat.font.size = Pt(10)
        p_cat.font.bold = True
        p_cat.font.color.rgb = GOLD
        
        # Slide Title
        t_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.38), Inches(10.5), Inches(0.65))
        tf_t = t_box.text_frame
        tf_t.word_wrap = True
        p_t = tf_t.paragraphs[0]
        p_t.text = title
        p_t.font.name = "Arial"
        p_t.font.size = Pt(22)
        p_t.font.bold = True
        p_t.font.color.rgb = WHITE
        
        # Small GEHU logo in top right header
        if os.path.exists(logo_path):
            slide.shapes.add_picture(logo_path, Inches(12.0), Inches(0.15), width=Inches(0.85))

    def add_footer(slide, slide_num, total=12):
        # Footer text
        f_box = slide.shapes.add_textbox(Inches(0.8), Inches(7.05), Inches(10), Inches(0.35))
        tf_f = f_box.text_frame
        p_f = tf_f.paragraphs[0]
        p_f.text = "Neelesh Pathak (PV-23610355) | B.Tech CSE 7th Sem | Graphic Era Hill University, Bhimtal"
        p_f.font.name = "Arial"
        p_f.font.size = Pt(9.5)
        p_f.font.color.rgb = TEXT_MUTED
        
        # Page number badge
        num_box = slide.shapes.add_textbox(Inches(11.8), Inches(7.05), Inches(1.0), Inches(0.35))
        tf_n = num_box.text_frame
        p_n = tf_n.paragraphs[0]
        p_n.alignment = PP_ALIGN.RIGHT
        p_n.text = f"{slide_num} / {total}"
        p_n.font.name = "Arial"
        p_n.font.size = Pt(10)
        p_n.font.bold = True
        p_n.font.color.rgb = NAVY_BLUE

    def create_card(slide, left, top, width, height, title, bullets, accent_color=NAVY_BLUE):
        # Card Background Shape
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = CARD_BORDER
        card.line.width = Pt(1.5)
        
        # Card Header Pill
        header_pill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left + 0.15), Inches(top + 0.15), Inches(width - 0.3), Inches(0.45))
        header_pill.fill.solid()
        header_pill.fill.fore_color.rgb = accent_color
        header_pill.line.fill.background()
        p_hp = header_pill.text_frame.paragraphs[0]
        p_hp.text = title
        p_hp.font.name = "Arial"
        p_hp.font.size = Pt(13)
        p_hp.font.bold = True
        p_hp.font.color.rgb = WHITE
        p_hp.alignment = PP_ALIGN.CENTER
        
        # Card Content Box
        tb = slide.shapes.add_textbox(Inches(left + 0.2), Inches(top + 0.65), Inches(width - 0.4), Inches(height - 0.75))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0.08)
        tf.margin_left = Inches(0.05)
        tf.margin_right = Inches(0.05)
        
        for i, b in enumerate(bullets):
            p = tf.add_paragraph() if i > 0 else tf.paragraphs[0]
            p.text = "• " + b
            p.font.name = "Arial"
            p.font.size = Pt(11)
            p.font.color.rgb = TEXT_MAIN
            p.space_after = Pt(6)
            p.line_spacing = 1.15

    # ==========================================================
    # SLIDE 1: TITLE SLIDE
    # ==========================================================
    s1 = prs.slides.add_slide(blank_layout)
    # Background full color
    bg1 = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    bg1.fill.solid()
    bg1.fill.fore_color.rgb = NAVY_DARK
    bg1.line.fill.background()
    
    # Official Logo Center Top
    if os.path.exists(logo_path):
        s1.shapes.add_picture(logo_path, Inches(5.8), Inches(0.5), width=Inches(1.75))
        
    t_box1 = s1.shapes.add_textbox(Inches(1.0), Inches(2.3), Inches(11.333), Inches(1.8))
    tf1 = t_box1.text_frame
    tf1.word_wrap = True
    
    p1 = tf1.paragraphs[0]
    p1.alignment = PP_ALIGN.CENTER
    p1.text = "INDUSTRIAL TRAINING PRESENTATION"
    p1.font.name = "Arial"
    p1.font.size = Pt(13)
    p1.font.bold = True
    p1.font.color.rgb = GOLD
    p1.space_after = Pt(6)
    
    p2 = tf1.add_paragraph()
    p2.alignment = PP_ALIGN.CENTER
    p2.text = "CONNECTALUM: AN ENTERPRISE FULL-STACK ALUMNI-STUDENT\nNETWORKING & MENTORSHIP PLATFORM"
    p2.font.name = "Arial"
    p2.font.size = Pt(22)
    p2.font.bold = True
    p2.font.color.rgb = WHITE
    p2.space_after = Pt(6)
    
    p3 = tf1.add_paragraph()
    p3.alignment = PP_ALIGN.CENTER
    p3.text = "Domain: Modern Full-Stack Web Development (Next.js 15, React 19, Express, MongoDB Atlas, WebRTC)"
    p3.font.name = "Arial"
    p3.font.size = Pt(12)
    p3.font.italic = True
    p3.font.color.rgb = RGBColor(180, 205, 235)
    
    # 2 Column Info Cards on Title Slide
    # Left: Student Details
    c1_left = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.8), Inches(4.3), Inches(4.6), Inches(2.3))
    c1_left.fill.solid()
    c1_left.fill.fore_color.rgb = RGBColor(22, 48, 88)
    c1_left.line.color.rgb = ACCENT_BLUE
    tf_l = c1_left.text_frame
    tf_l.word_wrap = True
    p_tl = tf_l.paragraphs[0]
    p_tl.text = "SUBMITTED BY:"
    p_tl.font.bold = True
    p_tl.font.size = Pt(12)
    p_tl.font.color.rgb = GOLD
    p_tl.space_after = Pt(4)
    
    r_l = tf_l.add_paragraph()
    r_l.text = (
        "Name: Neelesh Pathak\n"
        "Enrollment No.: PV-23610355\n"
        "B.Tech CSE (7th Semester) | Academic Year: 2026 - 2027\n"
        "Graphic Era Hill University, Bhimtal Campus"
    )
    r_l.font.size = Pt(11)
    r_l.font.color.rgb = WHITE
    r_l.line_spacing = 1.2
    
    # Right: Guides & Company Details
    c1_right = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.9), Inches(4.3), Inches(4.6), Inches(2.3))
    c1_right.fill.solid()
    c1_right.fill.fore_color.rgb = RGBColor(22, 48, 88)
    c1_right.line.color.rgb = ACCENT_BLUE
    tf_r = c1_right.text_frame
    tf_r.word_wrap = True
    p_tr = tf_r.paragraphs[0]
    p_tr.text = "UNDER THE GUIDANCE OF:"
    p_tr.font.bold = True
    p_tr.font.size = Pt(12)
    p_tr.font.color.rgb = GOLD
    p_tr.space_after = Pt(4)
    
    r_r = tf_r.add_paragraph()
    r_r.text = (
        "Internal Guide: Mr. Shashi Kumar Sharma (Asst. Prof, CSE)\n"
        "HOD: Prof. Ankur Bisht | Director: Prof. (Dr.) A.K. Nair\n"
        "External Guide: Dr. Angela Yu (London App Brewery)\n"
        "Training Platform: Udemy & The London App Brewery"
    )
    r_r.font.size = Pt(11)
    r_r.font.color.rgb = WHITE
    r_r.line_spacing = 1.2
    
    # Speaker Notes
    s1.notes_slide.notes_text_frame.text = (
        "Good morning respected evaluators, Head of Department Prof. Ankur Bisht, Campus Director Prof. A.K. Nair, "
        "and my internal guide Mr. Shashi Kumar Sharma. My name is Neelesh Pathak, Enrollment No. PV-23610355. "
        "Today, I am presenting my 7th-semester industrial training project titled ConnectAlum: An Enterprise Full-Stack "
        "Alumni-Student Networking and Mentorship Platform, undergone through Udemy and London App Brewery."
    )

    # ==========================================================
    # SLIDE 2: COMPANY INTRODUCTION
    # ==========================================================
    s2 = prs.slides.add_slide(blank_layout)
    add_slide_header(s2, "Company & Training Organization Profile", "TRAINING PLATFORM OVERVIEW")
    
    create_card(s2, 0.8, 1.4, 5.6, 5.3, "Udemy & The London App Brewery", [
        "Founded in 2010 (Nasdaq: UDMY); world's premier cloud learning marketplace headquartered in San Francisco, California.",
        "Over 65 Million Students globally, 75,000+ expert instructors, and 870M+ total course enrollments across 180 countries.",
        "Udemy Business powers 16,000+ enterprise corporate clients, including over 80% of Fortune 100 technology corporations.",
        "In partnership with The London App Brewery, London's leading in-person coding bootcamp recognized for rigorous full-stack software curricula.",
        "Instructed by Dr. Angela Yu, Developer and Lead Instructor, who has personally trained over 2.5 million software engineers worldwide."
    ], NAVY_BLUE)
    
    create_card(s2, 6.9, 1.4, 5.6, 5.3, "Curriculum & Certification Credential", [
        "Course: 'The Complete Full-Stack Web Development Bootcamp' — 62 hours of intensive, project-driven software development training.",
        "Pedagogical Focus: Production-grade SDLC practices, clean architecture, asynchronous programming, and serverless edge deployment.",
        "Certificate ID: UC-f50e1b48-7671-4c2e-bcc5-e2e7a1a33c3f (Verifiable on Udemy's official ledger).",
        "Reference No.: 0004 | Officially authenticated for B.Tech CSE Industrial Training curriculum.",
        "Core Competencies Certified: Next.js 15, React 19, Node.js, Express.js, MongoDB Atlas, WebRTC, Cloudinary CDN, JWT Security."
    ], ACCENT_BLUE)
    add_footer(s2, 2)
    s2.notes_slide.notes_text_frame.text = (
        "In this slide, I highlight my training organization: Udemy and The London App Brewery, mentored by Dr. Angela Yu. "
        "The curriculum provided 62 hours of intensive hands-on full-stack development, culminating in my verified certification "
        "and production-level software design experience."
    )

    # ==========================================================
    # SLIDE 3: TRAINING OBJECTIVES & DURATION
    # ==========================================================
    s3 = prs.slides.add_slide(blank_layout)
    add_slide_header(s3, "Training Objectives & Chronological Duration", "TRAINING SCOPE & TIMELINE")
    
    create_card(s3, 0.8, 1.4, 3.7, 5.3, "1. Duration & Timeline", [
        "Duration: 19/01/2026 to 19/06/2026 (5 Months / 22 Full Weeks).",
        "Phase 1 (Jan): HTML5, CSS3 Grid/Flexbox & Layout Architecture.",
        "Phase 2 (Feb): Core JavaScript ES6+, Closures & Event Loop.",
        "Phase 3 (Mar): Node.js Runtime, Express.js & REST API Design.",
        "Phase 4 (Apr): MongoDB Atlas & React 19 Frontend Engineering.",
        "Phase 5 (May-Jun): Next.js 15 App Router, Serverless Bridge, WebRTC & Capstone."
    ], NAVY_BLUE)
    
    create_card(s3, 4.8, 1.4, 3.7, 5.3, "2. Technical Objectives", [
        "Master modern client-side and server-side JavaScript/TypeScript engineering.",
        "Architect scalable NoSQL databases with compound indexes in MongoDB Atlas.",
        "Implement stateless JWT token authentication with httpOnly secure cookies.",
        "Integrate real-time peer-to-peer WebRTC video calling via Jitsi Meet 8x8 API.",
        "Construct multipart cloud file pipelines with Multer & Cloudinary CDN."
    ], ACCENT_BLUE)
    
    create_card(s3, 8.8, 1.4, 3.7, 5.3, "3. Academic & Industry SDLC", [
        "Apply classroom computing theory to a real-world enterprise problem statement.",
        "Execute end-to-end SDLC: Requirement analysis, UML modeling, testing, deployment.",
        "Automate REST API testing using Postman collections and assertions.",
        "Deliver a complete, production-ready institutional platform (ConnectAlum)."
    ], NAVY_DARK)
    add_footer(s3, 3)
    s3.notes_slide.notes_text_frame.text = (
        "This slide outlines the 5-month timeline from January 19, 2026 to June 19, 2026. "
        "The training objectives combined technical mastery of modern MERN and Next.js frameworks with rigorous SDLC practices."
    )

    # ==========================================================
    # SLIDE 4: TECHNOLOGIES AND TOOLS LEARNED
    # ==========================================================
    s4 = prs.slides.add_slide(blank_layout)
    add_slide_header(s4, "Technologies, Frameworks & Engineering Tooling", "FULL-STACK TECHNOLOGY MATRIX")
    
    create_card(s4, 0.8, 1.4, 2.7, 5.3, "Frontend Stack", [
        "Next.js 15: App Router, Server Components & Dynamic Streaming.",
        "React 19: Hooks (useState, useEffect, useContext), Virtual DOM.",
        "Tailwind CSS v3.4: Utility-First JIT styling & responsive breakpoints.",
        "HTML5 / CSS3: Semantic markup, accessible tab navigation, CSS Grid."
    ], NAVY_BLUE)
    
    create_card(s4, 3.8, 1.4, 2.7, 5.3, "Backend & Database", [
        "Node.js v20+ LTS: V8 engine, non-blocking asynchronous event loop.",
        "Express.js v4.19: RESTful routing, middleware chaining.",
        "MongoDB Atlas v7.0: Cloud NoSQL document database, B-Tree indexes.",
        "Mongoose ODM v8.3: Schemas, validations & population joins."
    ], ACCENT_BLUE)
    
    create_card(s4, 6.8, 1.4, 2.7, 5.3, "Security & Real-Time", [
        "JSON Web Tokens (JWT): Stateless RFC 7519 signed auth tokens.",
        "Bcrypt.js: Cryptographic password salt-hashing (Cost 10).",
        "WebRTC / Jitsi Meet: Zero-plugin P2P encrypted video conferencing.",
        "Cloudinary Media CDN: Multipart streaming resume/avatar uploads.",
        "Nodemailer: SMTP transactional email notification dispatcher."
    ], NAVY_DARK)
    
    create_card(s4, 9.8, 1.4, 2.7, 5.3, "Dev & QA Tooling", [
        "Git & GitHub: Distributed version control & branching workflows.",
        "VS Code: Primary IDE with ESLint & Prettier code formatters.",
        "Postman: REST API test suites, environment variables & runners.",
        "npm Ecosystem: Enterprise dependency management."
    ], RGBColor(50, 90, 140))
    add_footer(s4, 4)
    s4.notes_slide.notes_text_frame.text = (
        "Here is the complete technology stack studied during the bootcamp and implemented in ConnectAlum: "
        "Next.js 15, React 19, Node.js, Express, MongoDB Atlas, WebRTC, Cloudinary, and enterprise development tooling."
    )

    # ==========================================================
    # SLIDE 5: PROBLEM STATEMENT OF THE PROJECT
    # ==========================================================
    s5 = prs.slides.add_slide(blank_layout)
    add_slide_header(s5, "Problem Statement: The Institutional Alumni Gap", "PROJECT CONTEXT & MOTIVATION")
    
    create_card(s5, 0.8, 1.4, 5.6, 5.3, "Current Challenges in Universities", [
        "Disconnected Networks: Once graduates leave the campus, communication collapses into inactive WhatsApp groups or dormant email chains.",
        "Ineffective Cold Outreach: Students attempting to connect with alumni on LinkedIn face low response rates, lack of institutional trust, and commercial paywalls (LinkedIn InMail fees).",
        "Mentorship Void: No structured mechanism for students to book verified 1-on-1 career guidance, mock interviews, or resume reviews.",
        "Opaque Job Referrals: Alumni in top tech firms want to refer juniors, but universities lack an internal, verified job vacancy portal.",
        "Philanthropic Opacity: Alumni fundraising campaigns lack real-time transparent tracking, goal progress indicators, and donor walls."
    ], NAVY_BLUE)
    
    create_card(s5, 6.9, 1.4, 5.6, 5.3, "The ConnectAlum Solution", [
        "Dedicated Institutional Ecosystem: A verified, closed-loop portal exclusively connecting students, alumni, and administrators of Graphic Era Hill University.",
        "Automated Mentorship Engine: Calendar-based session scheduling with integrated, in-browser WebRTC video teleconferencing.",
        "Internal Career & Referral Marketplace: Alumni post verified vacancies; students apply directly with PDF resumes streamed to Cloudinary CDN.",
        "Active Campus Discourse: Category-tagged community discussions, threaded comments, and real-time live polling widgets.",
        "Executive Governance & Philanthropy: Transparent donation campaign trackers and an administrative control plane with institutional analytics."
    ], ACCENT_BLUE)
    add_footer(s5, 5)
    s5.notes_slide.notes_text_frame.text = (
        "In this slide, I discuss the problem statement. Universities have thousands of successful alumni, but students struggle "
        "to connect with them. ConnectAlum solves this by providing a unified, verified institutional platform for mentorship, "
        "job referrals, and community engagement."
    )

    # ==========================================================
    # SLIDE 6: SYSTEM ARCHITECTURE & DESIGN DIAGRAMS
    # ==========================================================
    s6 = prs.slides.add_slide(blank_layout)
    add_slide_header(s6, "System Architecture & Architectural Design Models", "SOFTWARE ARCHITECTURE")
    
    create_card(s6, 0.8, 1.4, 5.6, 5.3, "Three-Tier Hybrid Architecture", [
        "Tier 1: Presentation Layer: Next.js 15 App Router delivering React 19 Server & Client Components with fluid Tailwind CSS layouts.",
        "Tier 2: Business & Application Layer: Express-in-Next.js Serverless Route Bridge (`app/api/[[...routes]]/route.js`) unifies Express controllers inside Next.js.",
        "Tier 3: Data Persistence Layer: MongoDB Atlas cloud cluster with Mongoose ODM modeling, compound indexing, and population pipelines.",
        "Third-Party Cloud Services: Cloudinary Cloud CDN for PDF resumes; Jitsi Meet 8x8 Video Bridge for WebRTC; Nodemailer for SMTP.",
        "Zero Cold-Start Overhead: Connection singleton patterns prevent database connection exhaustion in serverless containers."
    ], NAVY_BLUE)
    
    create_card(s6, 6.9, 1.4, 5.6, 5.3, "UML & Data Flow Modeling Artifacts", [
        "Multi-Persona Use Case Model: 13 distinct functional use cases spanning Student, Alumni, and Administrator roles.",
        "Context Diagram (Level 0 DFD): Models institutional data exchange between external actors and the ConnectAlum core process.",
        "Decomposed Level 1 DFD: 6 dedicated operational subprocesses interacting with the centralized MongoDB collections store.",
        "Entity-Relationship (ER) Schema: 10 normalized collections (Users, Mentorships, Jobs, Discussions, Polls, Events, Donations, Notifications).",
        "Sequence Diagrams: Fully modeled flows for JWT Authentication, 1-on-1 Mentorship Booking, and Job Application Resume Pipeline."
    ], ACCENT_BLUE)
    add_footer(s6, 6)
    s6.notes_slide.notes_text_frame.text = (
        "This slide presents the system architecture. ConnectAlum uses an innovative Express-in-Next.js serverless route bridge, "
        "coupling Next.js 15 frontend performance with Express REST API modularity, backed by MongoDB Atlas and Cloudinary."
    )

    # ==========================================================
    # SLIDE 7: IMPLEMENTATION: KEY MODULES
    # ==========================================================
    s7 = prs.slides.add_slide(blank_layout)
    add_slide_header(s7, "Implementation: Core Subsystems & Technical Modules", "SYSTEM IMPLEMENTATION")
    
    create_card(s7, 0.8, 1.4, 3.7, 5.3, "1. Auth, RBAC & Profiles", [
        "Bcrypt Password Hashing: Salt rounds 10 protect credentials against brute-force & rainbow tables.",
        "Stateless JWT Security: Signed 7-day tokens transmitted in secure httpOnly, SameSite=Lax cookies.",
        "Role-Based Guards: Middleware restricts access for Student, Alumni, and Admin routes.",
        "Dynamic Profile Engine: Manages graduation year, department, bio, skills, and Cloudinary avatars."
    ], NAVY_BLUE)
    
    create_card(s7, 4.8, 1.4, 3.7, 5.3, "2. Mentorship & Careers", [
        "1-on-1 Mentorship Workflow: State machine (Pending -> Accepted/Rejected -> Completed).",
        "Integrated WebRTC Video: Auto-generates unique Jitsi conference rooms upon session acceptance.",
        "Job & Referral Portal: Alumni post vacancies with salary, location, and requirements.",
        "Cloudinary PDF Pipeline: Multer streams resumes to Cloudinary CDN; stores verified URLs in MongoDB."
    ], ACCENT_BLUE)
    
    create_card(s7, 8.8, 1.4, 3.7, 5.3, "3. Community, Polls & Admin", [
        "Community Discussions: Categorized feed with threaded replies, author badges, and upvoting.",
        "Live Polling Engine: Atomic MongoDB `$addToSet` prevents duplicate votes; animated percentage bars.",
        "Events & Giving: Event seat reservations with atomic decrements; donation goal progress trackers.",
        "Admin Dashboard: Macro institutional analytics on users, mentorship hours, and job throughput."
    ], NAVY_DARK)
    add_footer(s7, 7)
    s7.notes_slide.notes_text_frame.text = (
        "Here are the core implementation modules: Module 1 covers authentication and RBAC; Module 2 handles mentorship "
        "with WebRTC video calling and job referrals with Cloudinary; Module 3 powers community discussions, live polling, and admin governance."
    )

    # ==========================================================
    # SLIDE 8: OUTPUT SCREENSHOTS / DEMO
    # ==========================================================
    s8 = prs.slides.add_slide(blank_layout)
    add_slide_header(s8, "Output Screens, User Interface & Feature Walkthrough", "INTERFACE WALKTHROUGH")
    
    create_card(s8, 0.8, 1.4, 2.7, 5.3, "Dashboard & Feed", [
        "Dynamic Hero Banner: Greets user with role and department badge.",
        "KPI Stat Cards: Active mentorships, new jobs, upcoming events.",
        "Quick Action Hub: Book session, post job, launch video call.",
        "Interactive Community Feed: Real-time discussion stream."
    ], NAVY_BLUE)
    
    create_card(s8, 3.8, 1.4, 2.7, 5.3, "Alumni Directory", [
        "Multi-Facet Search: Real-time debounced search bar.",
        "Granular Filters: Filter by CSE, batch year, company, skills.",
        "Alumni Cards: Badges for current designation and employer.",
        "Direct Outreach: One-click mentorship request button."
    ], ACCENT_BLUE)
    
    create_card(s8, 6.8, 1.4, 2.7, 5.3, "Mentorship & WebRTC", [
        "Booking Modal: Topic, description, preferred date and time slot.",
        "Status Badges: Pending (Yellow), Accepted (Green), Completed.",
        "In-Browser Video Room: Zero-install HD video conference.",
        "Interactive Controls: Audio mute, camera toggle, screen share."
    ], NAVY_DARK)
    
    create_card(s8, 9.8, 1.4, 2.7, 5.3, "Job Board & Polls", [
        "Job Listings: Company logo, role, salary, remote/hybrid badge.",
        "Resume Drop: In-modal PDF upload directly to Cloudinary.",
        "Live Polling Widget: One-click voting with live percentage bars.",
        "Admin Panel: Real-time graphical institutional metric charts."
    ], RGBColor(50, 90, 140))
    add_footer(s8, 8)
    s8.notes_slide.notes_text_frame.text = (
        "This slide showcases the user interface walkthrough. The UI is 100% responsive, built with Tailwind CSS, featuring "
        "the main dashboard, alumni directory, mentorship video conference, job portal, and live polling widgets."
    )

    # ==========================================================
    # SLIDE 9: TESTING AND RESULTS
    # ==========================================================
    s9 = prs.slides.add_slide(blank_layout)
    add_slide_header(s9, "Software Testing, Audit Benchmarks & Results", "QUALITY ASSURANCE & METRICS")
    
    create_card(s9, 0.8, 1.4, 5.6, 5.3, "Test Execution Summary (TC01 - TC25)", [
        "Comprehensive Test Coverage: 25 formal test cases spanning Unit, Integration, API, and UI journeys.",
        "100% Pass Rate: Zero critical defects; robust validation for short passwords, duplicate emails, and unauthorized tokens.",
        "Role Guard Verification (TC07): Confirmed students attempting admin endpoints receive HTTP 403 Forbidden.",
        "Idempotent Polling (TC21): Prevented duplicate voting via atomic MongoDB array operations.",
        "Cloud Upload Verification (TC14-TC15): Validated PDF uploads while blocking invalid `.exe` file types with HTTP 400."
    ], NAVY_BLUE)
    
    create_card(s9, 6.9, 1.4, 5.6, 5.3, "Performance & Audit Benchmarks", [
        "Google Lighthouse Audit: Performance: 96/100 | Accessibility: 98/100 | Best Practices: 100/100 | SEO: 95/100.",
        "Average API Response Time: 142 ms (Exceeds industry benchmark of < 250 ms).",
        "Database Query Speed: 18 - 35 ms leveraging compound indexes on `email`, `role`, and `createdAt`.",
        "First Contentful Paint (FCP): 0.85 seconds | Largest Contentful Paint (LCP): 1.42 seconds.",
        "OWASP Compliance: Zero plain-text token persistence; complete mitigation of XSS and CSRF attack vectors."
    ], ACCENT_BLUE)
    add_footer(s9, 9)
    s9.notes_slide.notes_text_frame.text = (
        "Here are the testing and performance results. We conducted 25 formal test cases with a 100% pass rate. "
        "Google Lighthouse scored 96 in Performance and 100 in Best Practices, with an average API latency of only 142 milliseconds."
    )

    # ==========================================================
    # SLIDE 10: CHALLENGES AND SOLUTIONS
    # ==========================================================
    s10 = prs.slides.add_slide(blank_layout)
    add_slide_header(s10, "Technical Challenges Encountered & Engineering Solutions", "CHALLENGES & ARCHITECTURE")
    
    create_card(s10, 0.8, 1.4, 5.6, 5.3, "Hurdles Encountered During Development", [
        "Challenge 1: Framework Stream Mismatch: Next.js 15 uses standard web Request/Response objects, whereas Express operates on Node HTTP streams.",
        "Challenge 2: Ephemeral Storage in Serverless: Serverless cloud containers destroy local filesystem writes on shutdown, causing lost resumes.",
        "Challenge 3: Strict Institutional Firewalls: WebRTC peer-to-peer audio/video packets failed across campus symmetric NATs.",
        "Challenge 4: Client-Side Token Theft (XSS): Browser localStorage exposes JWT tokens to malicious client-side script injection.",
        "Challenge 5: Database Connection Spikes: Frequent serverless cold starts threatened to exhaust MongoDB Atlas connection limits."
    ], NAVY_BLUE)
    
    create_card(s10, 6.9, 1.4, 5.6, 5.3, "Architectural Solutions Implemented", [
        "Solution 1: Catch-All Route Bridge: Built `app/api/[[...routes]]/route.js` to dynamically bridge Next.js requests into the Express pipeline.",
        "Solution 2: Cloud CDN Buffer Streaming: Utilized Multer memory storage and piped buffers directly to Cloudinary CDN for permanent HTTPS URLs.",
        "Solution 3: Jitsi 8x8 SFU Bridge: Deployed WebRTC signaling via dedicated STUN/TURN servers and Selective Forwarding Units.",
        "Solution 4: Secure httpOnly Cookies: Transmitted JWT tokens exclusively in httpOnly, Secure, SameSite=Lax cookies.",
        "Solution 5: Mongoose Singleton Cache: Cached database connection instances across serverless container invocations."
    ], ACCENT_BLUE)
    add_footer(s10, 10)
    s10.notes_slide.notes_text_frame.text = (
        "During development, we solved five major challenges: bridging Express inside Next.js serverless functions, "
        "streaming resumes to Cloudinary CDN, bypassing NAT firewalls for WebRTC calls, securing JWTs in httpOnly cookies, "
        "and caching MongoDB connection pools."
    )

    # ==========================================================
    # SLIDE 11: LEARNING OUTCOMES AND CONCLUSION
    # ==========================================================
    s11 = prs.slides.add_slide(blank_layout)
    add_slide_header(s11, "Learning Outcomes & Industrial Training Conclusion", "CONCLUSION & IMPACT")
    
    create_card(s11, 0.8, 1.4, 5.6, 5.3, "Key Competencies Gained", [
        "Modern Full-Stack Mastery: Deep hands-on proficiency in Next.js 15, React 19, Tailwind CSS, Express, and MongoDB Atlas.",
        "Architectural System Design: Experienced in designing three-tier architectures, RESTful APIs, UML diagrams, and NoSQL schemas.",
        "Cybersecurity Fundamentals: Implemented enterprise-grade RBAC authorization, Bcrypt cryptographic hashing, and OWASP standards.",
        "Third-Party Cloud Engineering: Integrated Cloudinary CDN, Jitsi WebRTC video bridges, and Nodemailer SMTP mailers.",
        "Industry SDLC Exposure: Mastered Git branching workflows, Postman API testing, clean code documentation, and agile delivery."
    ], NAVY_BLUE)
    
    create_card(s11, 6.9, 1.4, 5.6, 5.3, "Project Summary & Conclusion", [
        "Successful Platform Delivery: ConnectAlum successfully bridges the institutional communication gap between alumni and students.",
        "Real-World Impact: Equips Graphic Era Hill University with a verified, closed-loop network for mentorship, jobs, and community giving.",
        "High-Performance Architecture: Achieved sub-180ms response times, zero security vulnerabilities, and full cross-device responsiveness.",
        "Academic & Professional Milestone: Rigorous 62-hour curriculum under Dr. Angela Yu combined with hands-on capstone engineering.",
        "Fulfills All Degree Requirements: Successfully satisfies the 7th-semester B.Tech Computer Science and Engineering curriculum."
    ], ACCENT_BLUE)
    add_footer(s11, 11)
    s11.notes_slide.notes_text_frame.text = (
        "In conclusion, this industrial training has transformed theoretical computing knowledge into production-grade engineering competence. "
        "ConnectAlum demonstrates how modern full-stack web technologies solve real-world institutional communication bottlenecks."
    )

    # ==========================================================
    # SLIDE 12: FUTURE SCOPE & THANK YOU
    # ==========================================================
    s12 = prs.slides.add_slide(blank_layout)
    add_slide_header(s12, "Future Roadmap, Acknowledgements & Q&A", "FUTURE SCOPE & DISCUSSION")
    
    create_card(s12, 0.8, 1.4, 5.6, 5.3, "Future Scope & Platform Roadmap", [
        "Cross-Platform Native Mobile App: Developing mobile apps using React Native and Expo, sharing existing API backend services.",
        "Real-Time Persistent Chat: Integrating WebSocket protocols via Socket.io for instantaneous student-alumni direct messaging.",
        "AI-Powered Resume Parsing: Natural language processing (NLP) models to automatically score resumes and match them against job openings.",
        "Blockchain Credential Verification: Storing tamper-proof degree certificates and alumni credentials on Polygon/Ethereum smart contracts.",
        "Payment Gateway Integration: Automated direct UPI and card settlement for alumni donations via Razorpay / Stripe."
    ], NAVY_BLUE)
    
    # Right Side: Thank You & Contact Box
    thank_box = s12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.9), Inches(1.4), Inches(5.6), Inches(5.3))
    thank_box.fill.solid()
    thank_box.fill.fore_color.rgb = NAVY_DARK
    thank_box.line.color.rgb = GOLD
    thank_box.line.width = Pt(2.0)
    
    tf_th = thank_box.text_frame
    tf_th.word_wrap = True
    
    p_th1 = tf_th.paragraphs[0]
    p_th1.alignment = PP_ALIGN.CENTER
    p_th1.text = "\nTHANK YOU!"
    p_th1.font.name = "Arial"
    p_th1.font.size = Pt(28)
    p_th1.font.bold = True
    p_th1.font.color.rgb = GOLD
    p_th1.space_after = Pt(14)
    
    p_th2 = tf_th.add_paragraph()
    p_th2.alignment = PP_ALIGN.CENTER
    p_th2.text = (
        "NEELESH PATHAK\n"
        "Enrollment No.: PV-23610355\n"
        "B.Tech (Computer Science & Engineering)\n\n"
        "Department of Computer Science & Engineering\n"
        "GRAPHIC ERA HILL UNIVERSITY, BHIMTAL CAMPUS\n\n"
        "Internal Guide: Mr. Shashi Kumar Sharma\n"
        "HOD: Prof. Ankur Bisht | Director: Prof. (Dr.) A.K. Nair\n\n"
        "Questions & Discussion Welcome!"
    )
    p_th2.font.name = "Arial"
    p_th2.font.size = Pt(12)
    p_th2.font.color.rgb = WHITE
    p_th2.line_spacing = 1.25
    
    add_footer(s12, 12)
    s12.notes_slide.notes_text_frame.text = (
        "Thank you respected evaluators, HOD Prof. Ankur Bisht, Campus Director Prof. A.K. Nair, and guide Mr. Shashi Kumar Sharma. "
        "I am now open to any questions and would be glad to demonstrate the live ConnectAlum platform!"
    )

    out_path = "syno/ConnectAlum_Industrial_Training_Presentation.pptx"
    prs.save(out_path)
    print(f"Presentation saved successfully at: {out_path} ({os.path.getsize(out_path) / 1024:.2f} KB)")

if __name__ == "__main__":
    create_presentation()
