# DOCUMENT 02: SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

**Product Name:** ExitBoss AI  
**Document ID:** EB-DOC-002  
**Version:** 1.0.0  
**Effective Date:** 23 November 2026  

---

## 1. Functional Requirements Matrix

### 1.1 Module 1: Authentication & User Management
- **FR-AUTH-01:** The system shall allow users to register with a verified email address, full name, phone number, and strong password (minimum 8 characters, 1 number, 1 special character).
- **FR-AUTH-02:** The system shall enforce multi-tier academic onboarding: University → College → Department → Academic Program.
- **FR-AUTH-03:** The system shall support Role-Based Access Control (RBAC) with seven distinct roles: `Guest`, `Student`, `Content Editor`, `Academic Reviewer`, `Moderator`, `Administrator`, and `Super Administrator`.
- **FR-AUTH-04:** The system shall permit users to switch their preferred UI and explanation language between English, Amharic (አማርኛ), and Afaan Oromo at any time.
- **FR-AUTH-05:** The system shall provide secure JWT session token generation with a 15-minute expiration and secure HTTP-only refresh tokens (7-day validity).

### 1.2 Module 2: Hierarchical Academic Taxonomy Management
- **FR-ACAD-01:** The system shall maintain an 8-level academic hierarchy: *University → College/Faculty → Department/School → Academic Program → Academic Year/Level → Course/Subject → Chapter/Unit → Topic*.
- **FR-ACAD-02:** The system shall allow administrators to dynamically create and edit colleges and departments without requiring application code redeployment.
- **FR-ACAD-03:** The system shall map Ministry of Education (MoE) exit exam competencies and percentage blueprint weights to specific subjects and topics.

### 1.3 Module 3: Intelligent PDF Reader & RAG Pipeline
- **FR-DOC-01:** The system shall accept PDF uploads up to 50MB in file size and validate MIME types, magic numbers, and malware status prior to storage.
- **FR-DOC-02:** The system shall extract text preserving original document page boundaries, section headings, and table structures.
- **FR-DOC-03:** The system shall invoke Optical Character Recognition (OCR) fallback for scanned pages with confidence scoring below 75%.
- **FR-DOC-04:** The system shall chunk documents into 500-token semantic chunks with 100-token overlap, tagging each chunk with `document_id`, `page_start`, `page_end`, and `topic_id`.
- **FR-DOC-05:** The system shall generate 1536-dimensional vector embeddings and store them within a PostgreSQL database using `pgvector`.
- **FR-DOC-06:** The system shall accompany every AI-generated explanation with precise document title, page number, and quoted excerpt citations.

### 1.4 Module 4: Question Bank & Provenance Engine
- **FR-QB-01:** The system shall record question items supporting Multiple Choice (Single/Multi-select), True/False, Matching, and Short Answer.
- **FR-QB-02:** The system shall enforce a strict provenance categorization for every question: `MoE Official Past Paper`, `Instructor Verified Item`, or `AI Generated Practice`.
- **FR-QB-03:** The system shall prohibit any AI-generated question from being labeled or presented as an official examination past paper.
- **FR-QB-04:** The system shall allow students to report inaccurate question stems, answer keys, or explanations with moderation queues for academic reviewers.

### 1.5 Module 5: Mock Examination & Timed Assessment Engine
- **FR-EXAM-01:** The system shall support full-length mock examinations with configurable question counts (e.g., 100 questions) and time constraints (e.g., 120 minutes).
- **FR-EXAM-02:** The system shall utilize server-authoritative timestamps to govern exam expiration, rejecting client-side clock tampering.
- **FR-EXAM-03:** The system shall continuously auto-save student answers locally and asynchronously synchronize to the server every 30 seconds.
- **FR-EXAM-04:** The system shall support idempotent final exam submission using unique `attempt_id` tokens to prevent duplicate scoring or race conditions.
- **FR-EXAM-05:** The system shall generate instant diagnostic feedback upon exam release, detailing overall score, passing status (50% threshold), distinction (75%+ threshold), and topic-level mastery.

### 1.6 Module 6: Performance Analytics & AI Study Planner
- **FR-PROG-01:** The system shall compute mastery percentages across all topics and classify them into `Weak (<60%)`, `Moderate (60-74%)`, and `Strong (>=75%)`.
- **FR-PROG-02:** The system shall calculate daily study streaks, questions solved, and total focused study minutes.
- **FR-PROG-03:** The system shall generate an adaptive weekly study schedule based on days remaining until the target national exit examination date and identified weak topics.

---

## 2. Measurable Non-Functional Requirements (NFRs)

| Category | Requirement ID | Metric & Target Threshold |
| :--- | :--- | :--- |
| **Performance** | NFR-PERF-01 | API 95th percentile response latency under 200ms for read endpoints. |
| **Performance** | NFR-PERF-02 | Document chunk retrieval latency under 350ms for top-5 similarity search across 50,000 vectors. |
| **Security** | NFR-SEC-01 | Complete data encryption at rest (AES-256) and in transit (TLS 1.3). |
| **Security** | NFR-SEC-02 | Zero unauthorized cross-tenant document access via PostgreSQL Row-Level Security (RLS). |
| **Availability** | NFR-AVAIL-01 | 99.9% uptime during peak study months (April through August). |
| **Reliability** | NFR-REL-01 | Zero exam answer data loss during network interruptions via SQLite client-side write-ahead cache. |
| **Localization** | NFR-L10N-01 | Full UTF-8 support for Ethiopic Ge'ez script (Amharic) and Latin script with diacritics (Afaan Oromo). |
