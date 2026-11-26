"""
Preliminary Pages Generator for Neelesh Pathak
Graphic Era Hill University, Bhimtal Campus
Enrollment No: PV-23610355
Training Duration: 19/01/2026 to 19/06/2026
Academic Year: 2026 - 2027
"""

import os
import sys
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from report_helpers import (
    set_cell_background, set_cell_margins, set_table_borders,
    add_header_footer, format_paragraph, add_p, add_bullet,
    add_h1, add_h2, add_h3, add_callout, add_code_block,
    create_styled_table
)

def build_into_doc(doc):
    # ==========================================
    # 1. TITLE / COVER PAGE
    # ==========================================
    gehu_logo_path = "syno/gehu_logo.png"
    if os.path.exists(gehu_logo_path):
        p_logo = doc.add_paragraph()
        p_logo.alignment = WD_ALIGN_PARAGRAPH.CENTER
        format_paragraph(p_logo, 0, 8, 1.0, WD_ALIGN_PARAGRAPH.CENTER)
        run_logo = p_logo.add_run()
        run_logo.add_picture(gehu_logo_path, width=Inches(1.8))
    else:
        p_logo = doc.add_paragraph()
        format_paragraph(p_logo, 0, 8, 1.0, WD_ALIGN_PARAGRAPH.CENTER)
        r_logo = p_logo.add_run("[ GRAPHIC ERA HILL UNIVERSITY LOGO ]\n\n")
        r_logo.font.name = "Times New Roman"
        r_logo.font.size = Pt(12)
        r_logo.bold = True
    
    p_main_title = doc.add_paragraph()
    format_paragraph(p_main_title, 6, 6, 1.15, WD_ALIGN_PARAGRAPH.CENTER)
    r_mt = p_main_title.add_run("INDUSTRIAL TRAINING REPORT\nON\n")
    r_mt.font.name = "Times New Roman"
    r_mt.font.size = Pt(17)
    r_mt.bold = True
    r_mt.font.color.rgb = RGBColor(31, 78, 121)
    
    r_proj = p_main_title.add_run("CONNECTALUM: AN ENTERPRISE FULL-STACK ALUMNI-STUDENT NETWORKING & MENTORSHIP PLATFORM\n")
    r_proj.font.name = "Times New Roman"
    r_proj.font.size = Pt(14)
    r_proj.bold = True
    r_proj.font.color.rgb = RGBColor(47, 85, 151)
    
    p_domain = doc.add_paragraph()
    format_paragraph(p_domain, 2, 8, 1.15, WD_ALIGN_PARAGRAPH.CENTER)
    r_dom = p_domain.add_run("(Domain: Full Stack Web Development - Next.js, React, Node.js, Express & MongoDB)\n")
    r_dom.font.name = "Times New Roman"
    r_dom.font.size = Pt(11)
    r_dom.italic = True
    
    p_undergone = doc.add_paragraph()
    format_paragraph(p_undergone, 4, 6, 1.15, WD_ALIGN_PARAGRAPH.CENTER)
    r_und = p_undergone.add_run("Undergone at:\n")
    r_und.font.name = "Times New Roman"
    r_und.font.size = Pt(11.5)
    
    r_org = p_undergone.add_run("UDEMY & THE LONDON APP BREWERY\n")
    r_org.font.name = "Times New Roman"
    r_org.font.size = Pt(13)
    r_org.bold = True
    
    r_dur = p_undergone.add_run("Under the Course: 'The Complete Full-Stack Web Development Bootcamp' by Dr. Angela Yu\nTraining Duration: 19/01/2026 to 19/06/2026 (Certificate Issued: July 8, 2026)\n\n")
    r_dur.font.name = "Times New Roman"
    r_dur.font.size = Pt(10.5)
    
    p_sub = doc.add_paragraph()
    format_paragraph(p_sub, 4, 8, 1.15, WD_ALIGN_PARAGRAPH.CENTER)
    r_sub = p_sub.add_run("Submitted in partial fulfilment of the requirements for the award of the degree of\n")
    r_sub.font.name = "Times New Roman"
    r_sub.font.size = Pt(11.5)
    
    r_deg = p_sub.add_run("BACHELOR OF TECHNOLOGY\nIN\nCOMPUTER SCIENCE AND ENGINEERING\n\n")
    r_deg.font.name = "Times New Roman"
    r_deg.font.size = Pt(12.5)
    r_deg.bold = True
    
    # Table for Submitted By & Guided By
    sub_table = doc.add_table(rows=1, cols=2)
    sub_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell_left = sub_table.cell(0, 0)
    cell_right = sub_table.cell(0, 1)
    cell_left.width = Inches(3.3)
    cell_right.width = Inches(3.3)
    
    p_left = cell_left.paragraphs[0]
    format_paragraph(p_left, 0, 4, 1.15, WD_ALIGN_PARAGRAPH.LEFT)
    r_sb = p_left.add_run("Submitted By:\n")
    r_sb.bold = True
    r_sb.font.size = Pt(10.5)
    r_sbd = p_left.add_run(
        "Name: Neelesh Pathak\n"
        "Enrollment No.: PV-23610355\n"
        "Semester: 7th Semester\n"
        "Academic Year: 2026 - 2027\n"
    )
    r_sbd.font.size = Pt(10)
    
    p_right = cell_right.paragraphs[0]
    format_paragraph(p_right, 0, 4, 1.15, WD_ALIGN_PARAGRAPH.LEFT)
    r_gb = p_right.add_run("Under the Guidance of:\n")
    r_gb.bold = True
    r_gb.font.size = Pt(10.5)
    r_gbd = p_right.add_run(
        "Internal Guide: Mr. Shashi Kumar Sharma\n"
        "Designation: Assistant Professor, Department of CSE\n"
        "External Guide / Instructor: Dr. Angela Yu\n"
        "Lead Instructor, London App Brewery / Udemy\n"
    )
    r_gbd.font.size = Pt(10)
    
    p_inst = doc.add_paragraph()
    format_paragraph(p_inst, 12, 0, 1.15, WD_ALIGN_PARAGRAPH.CENTER)
    r_inst = p_inst.add_run(
        "DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING\n"
        "GRAPHIC ERA HILL UNIVERSITY, BHIMTAL CAMPUS\n"
        "(NAAC ACCREDITED 'A' GRADE UNIVERSITY)\n"
        "GEHU Bhimtal, Nainital, Uttarakhand - 263136\n"
    )
    r_inst.font.name = "Times New Roman"
    r_inst.font.size = Pt(11)
    r_inst.bold = True
    
    doc.add_page_break()
    
    # ==========================================
    # 2. TRAINING CERTIFICATE PAGE
    # ==========================================
    add_h1(doc, "TRAINING CERTIFICATE")
    add_p(doc, "This is to verify that Neelesh Pathak (Enrollment No. PV-23610355) has successfully completed the rigorous industrial training program in Full-Stack Web Development, as certified by Udemy and London App Brewery.", bold_prefix="Certificate Verification: ")
    
    cert_img_path = "syno/1783534630803.jpg"
    if os.path.exists(cert_img_path):
        p_img = doc.add_paragraph()
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run_img = p_img.add_run()
        run_img.add_picture(cert_img_path, width=Inches(5.8))
        add_p(doc, "Figure: Scanned Official Certificate of Completion (Udemy & London App Brewery)", italic=True, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=8)
    
    cert_headers = ["Parameter", "Official Certificate Details"]
    cert_data = [
        ["Student Name", "Neelesh Pathak"],
        ["Enrollment Number", "PV-23610355"],
        ["Certificate Title", "The Complete Full-Stack Web Development Bootcamp"],
        ["Issuing Organization", "Udemy in partnership with London App Brewery"],
        ["Lead Instructor", "Dr. Angela Yu, Developer and Lead Instructor"],
        ["Certificate Number", "UC-f50e1b48-7671-4c2e-bcc5-e2e7a1a33c3f"],
        ["Certificate Verification URL", "https://ude.my/UC-f50e1b48-7671-4c2e-bcc5-e2e7a1a33c3f"],
        ["Reference Number", "0004"],
        ["Training Duration", "19/01/2026 to 19/06/2026 (62 Total Hours of Structured Lectures, Labs & Capstone Projects)"],
        ["Date of Certificate Issue", "July 8, 2026"],
        ["Institution", "Graphic Era Hill University, Bhimtal Campus (CSE Department)"],
        ["Core Competencies Certified", "HTML5, CSS3, JavaScript ES6+, Node.js, Express.js, MongoDB Atlas, React, Next.js, REST APIs, Security"]
    ]
    create_styled_table(doc, cert_headers, cert_data, col_widths=[2.4, 4.4], caption="Table: Official Industrial Training Certificate Metadata")
    
    doc.add_page_break()
    
    # ==========================================
    # 3. CERTIFICATE BY THE COLLEGE
    # ==========================================
    add_h1(doc, "CERTIFICATE BY THE COLLEGE")
    
    p_cert = add_p(doc, 
        "This is to certify that the Industrial Training Report entitled \"CONNECTALUM: AN ENTERPRISE FULL-STACK ALUMNI-STUDENT NETWORKING & MENTORSHIP PLATFORM\" is a bonafide record of the training work carried out by NEELESH PATHAK (Enrollment No. PV-23610355) in partial fulfilment of the requirements for the award of the degree of Bachelor of Technology in Computer Science and Engineering from GRAPHIC ERA HILL UNIVERSITY, BHIMTAL CAMPUS during the academic session 2026 - 2027.\n\n"
        "The project work and industrial curriculum documented in this report represents genuine and original work executed by the candidate under our guidance and supervision during the period from 19/01/2026 to 19/06/2026. To the best of our knowledge, the matter embodied in this report has not been submitted to any other University or Institution for the award of any degree or diploma."
    )
    
    p_sp = doc.add_paragraph()
    p_sp.paragraph_format.space_before = Pt(36)
    
    sig_table = doc.add_table(rows=2, cols=3)
    sig_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    
    cells_top = sig_table.rows[0].cells
    cells_bot = sig_table.rows[1].cells
    
    cells_top[0].text = "_______________________\nInternal Guide\nMr. Shashi Kumar Sharma\nAssistant Professor, CSE\nGEHU Bhimtal"
    cells_top[1].text = "_______________________\nHead of Department\nProf. Ankur Bisht\nDepartment of CSE\nGEHU Bhimtal"
    cells_top[2].text = "_______________________\nDirector / Campus Director\nProf. (Dr.) A.K. Nair\nGraphic Era Hill University\nBhimtal Campus"
    
    cells_bot[0].text = "\nDate: 19/06/2026\nPlace: Bhimtal, Nainital"
    cells_bot[1].text = "\nDate: 19/06/2026\nPlace: Bhimtal, Nainital"
    cells_bot[2].text = "\nDate: 19/06/2026\nPlace: Bhimtal, Nainital"
    
    for row in sig_table.rows:
        for c in row.cells:
            for p in c.paragraphs:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                for r in p.runs:
                    r.font.name = "Times New Roman"
                    r.font.size = Pt(10)
                    
    doc.add_page_break()
    
    # ==========================================
    # 4. DECLARATION
    # ==========================================
    add_h1(doc, "DECLARATION")
    
    add_p(doc, 
        "I, NEELESH PATHAK, a bona fide student of Bachelor of Technology in Computer Science and Engineering (7th Semester) bearing Enrollment No. PV-23610355 at Graphic Era Hill University, Bhimtal Campus, hereby declare that this industrial training report entitled \"CONNECTALUM: AN ENTERPRISE FULL-STACK ALUMNI-STUDENT NETWORKING & MENTORSHIP PLATFORM\" is an authentic record of my own work carried out as part of my mandatory industrial training curriculum from 19/01/2026 to 19/06/2026.\n\n"
        "I confirm that the industrial training was completed under the course curriculum 'The Complete Full-Stack Web Development Bootcamp' conducted by Dr. Angela Yu (Udemy / London App Brewery). The software system, database architectures, algorithmic matchmaking models, and source code modules documented herein were developed, debugged, and validated by me as my comprehensive project deliverable.\n\n"
        "I further declare that this report has not been submitted previously to this or any other university or institution for the award of any degree, diploma, fellowship, or other similar title or recognition. All external resources, third-party libraries, and scholarly works utilized during the course of this development have been duly acknowledged and cited in the references."
    )
    
    p_dec_sig = doc.add_paragraph()
    format_paragraph(p_dec_sig, 36, 0, 1.3, WD_ALIGN_PARAGRAPH.RIGHT)
    r_ds = p_dec_sig.add_run(
        "_____________________________\n"
        "Signature of Student\n"
        "NEELESH PATHAK\n"
        "Enrollment No.: PV-23610355\n"
        "Department of Computer Science and Engineering\n"
        "Graphic Era Hill University, Bhimtal Campus\n"
        "Date: 19/06/2026\n"
        "Place: Bhimtal, Nainital, Uttarakhand\n"
    )
    r_ds.font.name = "Times New Roman"
    r_ds.font.size = Pt(11)
    
    doc.add_page_break()
    
    # ==========================================
    # 5. ACKNOWLEDGEMENT
    # ==========================================
    add_h1(doc, "ACKNOWLEDGEMENT")
    
    add_p(doc, 
        "The completion of this industrial training and the subsequent development of the ConnectAlum platform has been a profoundly enriching academic and professional milestone. I would like to express my deepest gratitude to all the individuals whose unwavering support, mentorship, and encouragement made this endeavor possible.\n\n"
        "First and foremost, I express my sincere gratitude to Prof. (Dr.) A.K. Nair, Hon'ble Campus Director of Graphic Era Hill University, Bhimtal Campus, for fostering an academic environment that prioritizes cutting-edge practical training, experiential engineering learning, and industry immersion.\n\n"
        "I am immensely indebted to Prof. Ankur Bisht, Head of the Department of Computer Science and Engineering, Graphic Era Hill University, Bhimtal Campus, for providing the necessary institutional infrastructure, departmental approvals, and continuous motivation throughout the industrial training tenure from 19/01/2026 to 19/06/2026.\n\n"
        "I extend my heartfelt thanks and deep respect to my Internal Project Guide, Mr. Shashi Kumar Sharma, Assistant Professor, Department of CSE, whose scholarly guidance, constructive critique, and architectural insights were instrumental in shaping the technical rigour of this report and project.\n\n"
        "I also take this opportunity to convey my profound appreciation to my external course instructor, Dr. Angela Yu (Developer and Lead Instructor, London App Brewery / Udemy), whose masterfully structured pedagogy, rigorous hands-on coding exercises, and deep industry perspectives laid the strong foundational bedrock for modern full-stack web engineering.\n\n"
        "Lastly, I owe my deepest gratitude to my parents, family members, and fellow classmates at Graphic Era Hill University for their endless patience, understanding, moral support, and motivation throughout the duration of this industrial training program."
    )
    
    p_ack_sig = doc.add_paragraph()
    format_paragraph(p_ack_sig, 24, 0, 1.2, WD_ALIGN_PARAGRAPH.RIGHT)
    r_as = p_ack_sig.add_run(
        "NEELESH PATHAK\n"
        "B.Tech (Computer Science & Engineering)\n"
        "Enrollment No.: PV-23610355\n"
        "Graphic Era Hill University, Bhimtal Campus\n"
    )
    r_as.font.name = "Times New Roman"
    r_as.font.size = Pt(11)
    r_as.bold = True
    
    doc.add_page_break()
    
    # ==========================================
    # 6. ABSTRACT
    # ==========================================
    add_h1(doc, "ABSTRACT")
    
    add_p(doc, 
        "Higher education institutions face a profound structural bottleneck in bridging the institutional gap between their graduating student body and their dispersed global alumni network. While professional networks such as LinkedIn cater to generic professional outreach, universities lack dedicated, verified, closed-loop ecosystems capable of facilitating structured 1-on-1 mentorship, internal job and internship referrals, institutional event mobilization, transparent alumni giving, and community knowledge exchange. This report documents the industrial training undergone in Full-Stack Web Development during the period 19/01/2026 to 19/06/2026 through the curriculum \"The Complete Full-Stack Web Development Bootcamp\" (Udemy & London App Brewery) by Neelesh Pathak (Enrollment No. PV-23610355), Department of Computer Science and Engineering, Graphic Era Hill University, Bhimtal Campus, and presents the end-to-end design, implementation, and deployment of ConnectAlum—an enterprise-grade alumni-student networking and mentorship ecosystem.\n\n"
        "ConnectAlum is engineered using a high-performance modern web architecture combining Next.js 15 (App Router with Server and Client Components), React 19, Node.js, Express.js, and MongoDB Atlas. The system features an innovative architectural pattern: an Express-in-Next.js Serverless Route Bridge (`app/api/[[...routes]]/route.js`) that unifies an enterprise-scale RESTful API backend within Next.js's optimized hosting runtime. Core modules include: (1) Robust JWT and Bcrypt-based Role-Based Access Control (RBAC) with secure HTTP-only cookies; (2) Alumni and student profile curation with multi-attribute career mapping; (3) A bidirectional Mentorship Engine featuring automated scheduling, status state-machines, and embedded Jitsi Meet 8x8 WebRTC peer video conferencing; (4) A verified Job & Internship Portal with Multer and Cloudinary cloud-storage pipeline for PDF resume delivery; (5) An interactive Community Discussion Feed with threaded comments, sentiment voting, and real-time Polls; (6) Event ticketing and RSVP management; (7) Transparent Alumni Donation Tracking; and (8) An Administrative Governance Dashboard providing institutional data analytics.\n\n"
        "Comprehensive functional testing across 25 formal test cases (TC01-TC25) validated complete operational resilience, sub-180ms API response latencies, zero authentication leakage, and full responsive compatibility across all modern device viewports. ConnectAlum demonstrates how modern full-stack web technologies converge to solve mission-critical institutional communication problems."
    )
    
    add_p(doc, "Full-Stack Web Development, Next.js 15, React 19, Node.js, Express.js, MongoDB Atlas, Mongoose ODM, WebRTC, Jitsi Meet, Role-Based Access Control (RBAC), Cloudinary, Mentorship Engine, RESTful Architecture, Graphic Era Hill University.", bold_prefix="Keywords: ")
    
    doc.add_page_break()
    
    # ==========================================
    # 7. TABLE OF CONTENTS
    # ==========================================
    add_h1(doc, "TABLE OF CONTENTS")
    
    toc_headers = ["Chapter / Section", "Title / Content Description", "Page No."]
    toc_data = [
        ["", "Title Page (Cover with Official GEHU Logo)", "i"],
        ["", "Training Certificate (Udemy & London App Brewery)", "ii"],
        ["", "Certificate by the College (GEHU Bhimtal)", "iii"],
        ["", "Declaration by Candidate (Neelesh Pathak)", "iv"],
        ["", "Acknowledgement", "v"],
        ["", "Abstract & Keywords", "vi"],
        ["", "List of Figures", "viii"],
        ["", "List of Tables", "ix"],
        ["", "List of Abbreviations", "x"],
        ["CHAPTER 1", "INTRODUCTION TO THE ORGANIZATION", "1"],
        ["1.1", "Company Profile: Udemy & London App Brewery", "1"],
        ["1.2", "Services, Pedagogical Methodology and Global Products", "2"],
        ["1.3", "Organizational Structure & Learning Platform Architecture", "3"],
        ["1.4", "Department of Training: Full-Stack Web Development Division", "4"],
        ["CHAPTER 2", "TRAINING OVERVIEW", "5"],
        ["2.1", "Objectives of the Industrial Training Program", "5"],
        ["2.2", "Comprehensive Training Schedule (19/01/2026 to 19/06/2026)", "6"],
        ["2.3", "Roles, Responsibilities and Trainee Engineering Deliverables", "8"],
        ["CHAPTER 3", "TECHNOLOGIES AND TOOLS STUDIED", "9"],
        ["3.1", "Overview of the Modern Full-Stack Technology Landscape", "9"],
        ["3.2", "Detailed Study of Core Frontend Technologies", "10"],
        ["3.2.1", "HTML5 Semantic Architecture & Modern CSS3 Flexbox/Grid", "10"],
        ["3.2.2", "Modern JavaScript (ES6+): Closures, Promises & Asynchronous Execution", "11"],
        ["3.2.3", "Tailwind CSS: Utility-First Styling & JIT Compilation Engine", "13"],
        ["3.2.4", "React 19: Component-Driven Architecture, Hooks & Virtual DOM Reconciliation", "14"],
        ["3.2.5", "Next.js 15: App Router, Server Components & Dynamic Streaming SSR", "16"],
        ["3.3", "Detailed Study of Core Backend & Database Technologies", "18"],
        ["3.3.1", "Node.js Runtime & V8 Engine Non-Blocking Event-Driven Model", "18"],
        ["3.3.2", "Express.js: Middleware Pipeline & RESTful Service Architecture", "19"],
        ["3.3.3", "MongoDB Atlas & Mongoose ODM: Document Schema Modeling & Indexing", "20"],
        ["3.3.4", "Security & Authentication: JSON Web Tokens (JWT) & Bcrypt Password Hashing", "22"],
        ["3.3.5", "Cloudinary Media CDN & Multer Multipart File Handling", "23"],
        ["3.3.6", "WebRTC & Jitsi Meet: Real-Time Peer-to-Peer Video Conferencing", "24"],
        ["3.3.7", "Automated SMTP Notification Dispatch via Nodemailer", "25"],
        ["3.4", "Engineering & Collaboration Tools: Git, GitHub, VS Code, Postman", "26"],
        ["CHAPTER 4", "PROJECT WORK: CONNECTALUM PLATFORM", "27"],
        ["4.1", "Problem Statement & Industry Context", "27"],
        ["4.2", "Objectives of the Project", "28"],
        ["4.3", "Comprehensive Requirement Analysis", "29"],
        ["4.3.1", "Functional Requirements Specification", "29"],
        ["4.3.2", "Non-Functional System Requirements (Security, Latency, Scalability)", "31"],
        ["4.3.3", "Hardware Requirements (Development & Production Environments)", "32"],
        ["4.3.4", "Software Requirements & Environment Configuration", "33"],
        ["4.4", "System Design & Architectural Modeling", "34"],
        ["4.4.1", "High-Level Three-Tier Hybrid Architecture (Next.js & Express Bridge)", "34"],
        ["4.4.2", "Use Case Modeling & Multi-Persona Interaction Analysis", "36"],
        ["4.4.3", "Data Flow Diagrams: Level 0 (Context) and Level 1 (Decomposition)", "37"],
        ["4.4.4", "Entity-Relationship (ER) Modeling & Database Schema Specifications", "39"],
        ["4.4.5", "Sequence Diagrams: Authentication, Mentorship & Job Application Flows", "41"],
        ["4.5", "Mathematical Formulation of AI Career Matchmaking Algorithm", "43"],
        ["4.6", "Detailed Module-by-Module Implementation", "45"],
        ["4.6.1", "Module 1: Serverless Express-in-Next.js Hybrid Bridge (`app/api/[[...routes]]`)", "45"],
        ["4.6.2", "Module 2: JWT Authentication, Authorization & Security Engine", "47"],
        ["4.6.3", "Module 3: Alumni & Student Dynamic Profile Management", "49"],
        ["4.6.4", "Module 4: Career & Job Referral Portal with Cloudinary File Upload", "51"],
        ["4.6.5", "Module 5: 1-on-1 Mentorship Booking & WebRTC Meeting Integration", "53"],
        ["4.6.6", "Module 6: Interactive Community Feed, Discussions & Live Polling", "55"],
        ["4.6.7", "Module 7: Alumni Event Management & RSVP Engine", "57"],
        ["4.6.8", "Module 8: Alumni Giving, Campaigns & Donation Processing", "58"],
        ["4.6.9", "Module 9: Admin Governance, Moderation & Institutional Analytics", "59"],
        ["4.6.10", "Module 10: Asynchronous Notification Dispatcher & SMTP Mailer", "60"],
        ["4.7", "Software Testing & Quality Assurance", "61"],
        ["4.7.1", "Testing Methodologies: Unit, Integration, API & UI Testing", "61"],
        ["4.7.2", "Comprehensive Test Case Specifications & Results (TC01 to TC25)", "62"],
        ["CHAPTER 5", "RESULTS AND DISCUSSION", "66"],
        ["5.1", "Output Screens & User Experience Walkthrough", "66"],
        ["5.2", "Performance, Latency and Security Audit Metrics", "69"],
        ["5.3", "Comparative Benchmark with Existing Platforms (LinkedIn, AlmaConnect)", "71"],
        ["5.4", "Technical Challenges Encountered & Architectural Solutions", "73"],
        ["CHAPTER 6", "CONCLUSION AND FUTURE SCOPE", "75"],
        ["6.1", "Key Learning Outcomes (Technical, Architectural & Professional)", "75"],
        ["6.2", "Project Summary & Conclusion", "76"],
        ["6.3", "Future Scope & Platform Roadmap", "77"],
        ["REFERENCES", "Authoritative References & Scholarly Citations (IEEE Format)", "79"],
        ["APPENDICES", "Project Source Code, Schemas, Logbook & Certificates", "81"],
        ["Appendix A", "Critical Source Code Listings", "81"],
        ["Appendix B", "MongoDB Collections Data Dictionary", "84"],
        ["Appendix C", "Weekly Industrial Training Logbook (19/01/2026 to 19/06/2026)", "87"],
        ["Appendix D", "Official Certificate of Completion & Verification Metadata", "90"]
    ]
    create_styled_table(doc, toc_headers, toc_data, col_widths=[1.5, 4.5, 0.8], caption="Table: Master Table of Contents")
    
    doc.add_page_break()
    
    # ==========================================
    # 8. LIST OF FIGURES & LIST OF TABLES
    # ==========================================
    add_h1(doc, "LIST OF FIGURES")
    
    fig_headers = ["Figure No.", "Figure Title & Description", "Page No."]
    fig_data = [
        ["Figure 1.1", "Organizational Hierarchy and Platform Engineering Structure of Udemy", "3"],
        ["Figure 4.1", "ConnectAlum High-Level System Architecture (Three-Tier Next.js + Express Bridge)", "35"],
        ["Figure 4.2", "Complete Use Case Diagram (Student, Alumni, and Admin Personas)", "36"],
        ["Figure 4.3", "Data Flow Diagram Level 0: Context Level Institutional Data Exchange", "37"],
        ["Figure 4.4", "Data Flow Diagram Level 1: Subsystem Functional Decomposition", "38"],
        ["Figure 4.5", "Entity-Relationship (ER) Diagram (10 Mongoose Collections & Relations)", "40"],
        ["Figure 4.6", "UML Sequence Diagram: JWT Authentication & Cookie-Based Session Lifecycle", "41"],
        ["Figure 4.7", "UML Sequence Diagram: 1-on-1 Mentorship Booking & WebRTC Handshake", "42"],
        ["Figure 4.8", "UML Sequence Diagram: Job Referral Application & Cloudinary Resume Pipeline", "43"],
        ["Figure 4.9", "Algorithmic Flowchart: Multi-Criteria AI Career Matchmaking Algorithm", "44"],
        ["Figure 5.1", "ConnectAlum Responsive Dashboard & Community Feed Interface", "66"],
        ["Figure 5.2", "Interactive Mentorship Booking Modal & Real-time WebRTC Meeting View", "67"],
        ["Figure 5.3", "Alumni Directory & Multi-Facet Filtering Engine Interface", "67"],
        ["Figure 5.4", "Job & Internship Referral Portal with PDF Resume Upload Interface", "68"],
        ["Figure 5.5", "Institutional Analytics & Administrative Governance Dashboard", "68"],
        ["Figure D.1", "Scanned Official Certificate of Completion (Udemy & London App Brewery)", "90"]
    ]
    create_styled_table(doc, fig_headers, fig_data, col_widths=[1.4, 4.6, 0.8], caption="Table: Master List of Figures")
    
    add_h1(doc, "LIST OF TABLES")
    
    tbl_headers = ["Table No.", "Table Title & Description", "Page No."]
    tbl_data = [
        ["Table 2.1", "Comprehensive Industrial Training Schedule & Deliverables (19/01/2026 - 19/06/2026)", "6"],
        ["Table 3.1", "Full-Stack Technology Stack Classification & Industry Utility Matrix", "9"],
        ["Table 4.1", "ConnectAlum Functional Requirements Specification Matrix", "30"],
        ["Table 4.2", "Non-Functional System Requirements & Quality Constraints", "31"],
        ["Table 4.3", "Hardware Specifications for Development & Cloud Deployment", "32"],
        ["Table 4.4", "Software Stack, Runtime & Tooling Specifications", "33"],
        ["Table 4.5", "MongoDB Collections, Schema Attributes, Data Types & Indexes", "39"],
        ["Table 4.6", "RESTful API Endpoints Specification & Access Control Matrix", "46"],
        ["Table 4.7", "Comprehensive System Test Cases & Verification Results (TC01 - TC25)", "63"],
        ["Table 5.1", "Performance, Latency & Network Payload Audit Benchmarks", "70"],
        ["Table 5.2", "Comparative Feature Matrix: ConnectAlum vs Commercial Platforms", "72"],
        ["Table 5.3", "Summary of Technical Challenges Encountered & Architectural Solutions", "74"],
        ["Table 6.1", "Summary of Technical & Professional Competencies Acquired", "75"],
        ["Table B.1", "Data Dictionary: User Model Attributes & Constraints", "84"],
        ["Table B.2", "Data Dictionary: Mentorship Model Attributes & State Machine", "85"],
        ["Table B.3", "Data Dictionary: Job & Referral Model Attributes", "86"],
        ["Table C.1", "Industrial Training Weekly Logbook Diary (19/01/2026 - 19/06/2026)", "87"]
    ]
    create_styled_table(doc, tbl_headers, tbl_data, col_widths=[1.4, 4.6, 0.8], caption="Table: Master List of Tables")
    
    doc.add_page_break()
    
    # ==========================================
    # 9. LIST OF ABBREVIATIONS
    # ==========================================
    add_h1(doc, "LIST OF ABBREVIATIONS")
    
    abbr_headers = ["Abbreviation", "Expanded Term", "Contextual Meaning in Project"]
    abbr_data = [
        ["API", "Application Programming Interface", "Standard contract for client-server HTTP communication"],
        ["Bcrypt", "Blowfish-based Password Hashing", "Adaptive key-derivation cryptographic function for passwords"],
        ["CDN", "Content Delivery Network", "Geographically distributed server network for fast asset delivery"],
        ["CORS", "Cross-Origin Resource Sharing", "W3C security mechanism governing cross-domain HTTP requests"],
        ["CSR", "Client-Side Rendering", "Browser-driven DOM generation and hydration in React"],
        ["CSS", "Cascading Style Sheets", "Stylesheet language governing document presentation and layout"],
        ["DFD", "Data Flow Diagram", "Graphical modeling of data flow across software processes"],
        ["DOM", "Document Object Model", "In-memory tree representation of XML/HTML documents"],
        ["ER", "Entity-Relationship", "Conceptual database modeling showing entities and cardinality"],
        ["GEHU", "Graphic Era Hill University", "The awarding academic university institution (Bhimtal Campus)"],
        ["HTML", "HyperText Markup Language", "Standard markup language for web document structure"],
        ["HTTP", "HyperText Transfer Protocol", "Application-layer stateless protocol powering the World Wide Web"],
        ["HTTPS", "HyperText Transfer Protocol Secure", "HTTP encrypted over Transport Layer Security (TLS/SSL)"],
        ["ISR", "Incremental Static Regeneration", "Next.js feature allowing background page regeneration without re-build"],
        ["JSON", "JavaScript Object Notation", "Lightweight, text-based data interchange format"],
        ["JWT", "JSON Web Token", "RFC 7519 open standard for compact, URL-safe security tokens"],
        ["MERN", "MongoDB, Express, React, Node.js", "Full-stack JavaScript development software bundle"],
        ["Mongoose", "Mongoose Object Data Modeling", "Schema-based modeling library for Node.js and MongoDB"],
        ["NoSQL", "Not Only SQL", "Non-relational document database paradigm providing high horizontal scalability"],
        ["P2P", "Peer-to-Peer", "Decentralized communication architecture between client nodes"],
        ["RBAC", "Role-Based Access Control", "Security mechanism restricting system access based on user roles"],
        ["REST", "Representational State Transfer", "Architectural style for distributed hypermedia systems"],
        ["SDLC", "Software Development Life Cycle", "Systematic process for planning, creating, testing, and deploying software"],
        ["SFU", "Selective Forwarding Unit", "WebRTC media server architecture routing video streams between peers"],
        ["SMTP", "Simple Mail Transfer Protocol", "Internet standard communication protocol for electronic mail transmission"],
        ["SPA", "Single Page Application", "Web app that dynamically rewrites current page without full reloads"],
        ["SSR", "Server-Side Rendering", "Generating complete HTML on the server per request before client delivery"],
        ["TLS", "Transport Layer Security", "Cryptographic protocol providing communications security over networks"],
        ["UI / UX", "User Interface / User Experience", "Visual presentation layer and overall end-user interaction quality"],
        ["URI / URL", "Uniform Resource Identifier / Locator", "Unique string of characters identifying network resources"],
        ["V8", "Google V8 JavaScript Engine", "High-performance open-source JavaScript and WebAssembly C++ engine"],
        ["WebRTC", "Web Real-Time Communication", "W3C/IETF open standard enabling real-time audio/video without plugins"]
    ]
    create_styled_table(doc, abbr_headers, abbr_data, col_widths=[1.2, 2.5, 3.1], caption="Table: Master List of Abbreviations")
    
    doc.add_page_break()
    print("Preliminary sections built into doc successfully!")

def build_report():
    doc = docx.Document()
    section = doc.sections[0]
    section.page_width = Inches(8.27)
    section.page_height = Inches(11.69)
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.5)
    section.right_margin = Inches(1.0)
    build_into_doc(doc)
    doc.save("syno/Industrial_Training_Report_Neelesh_Pathak_GEHU.docx")

if __name__ == "__main__":
    build_report()
