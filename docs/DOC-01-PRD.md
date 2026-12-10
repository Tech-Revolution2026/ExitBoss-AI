# DOCUMENT 01: PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Product Name:** ExitBoss AI  
**Document ID:** EB-DOC-001  
**Version:** 1.0.0  
**Effective Date:** 23 November 2026  
**Status:** Approved Engineering Baseline  

---

## 1. Executive Summary & Vision

The **Ethiopian Higher Education Exit Examination** is a mandatory, standardized threshold assessment required for university undergraduate graduation across public and private higher education institutions in Ethiopia. University students preparing for this high-stakes exam face severe challenges: fragmented lecture notes, disparate curriculum blueprints from the Ministry of Education (MoE), limited access to curated and verified past examinations, and lack of diagnostic personalized feedback.

**ExitBoss AI** solves this systemic challenge. It is an intelligent, curriculum-aligned academic companion that allows students to upload their lecture slides and reference PDFs, receive strictly grounded AI explanations in English, Amharic (አማርኛ), and Afaan Oromo, take timed simulations of past exit exams, drill down into topic-level diagnostic analytics, and follow personalized study plans.

### Core Value Proposition
- **Accuracy Before Fluency**: Grounded answers backed by real document and page citations.
- **Academic Taxonomy Integrity**: Strict hierarchical alignment (*University → College → Department → Program → Course → Chapter → Topic*).
- **Provenance Transparency**: Absolute distinction between *MoE Official Past Questions*, *Instructor-Verified Items*, and *AI-Generated Practice*.
- **Localized Accessibility**: Low-bandwidth optimization, offline question synchronization, and multilingual comprehension.

---

## 2. Target Market & User Personas

### Persona 1: Dawit Bekele (Senior Computer Science Student)
- **Institution:** Addis Ababa University (AAU, 4 Kilo Campus).
- **Pain Points:** Overwhelmed by 16 core modular courses. Unsure how MoE weights questions across Algorithms, Operating Systems, and Database Systems. Intermittent campus Wi-Fi.
- **Goals:** Wants to drill into his weakest topics, take full 100-question timed mock simulations, and get clear step-by-step algorithmic explanations.

### Persona 2: Selamawit Tadesse (Senior Accounting & Finance Student)
- **Institution:** Bahir Dar University (BDU).
- **Pain Points:** Struggles with complex taxation formulas and IFRS standards written in dense technical English. Needs explanations in Amharic for theoretical concepts.
- **Goals:** Upload course PDFs, generate topic-level flashcards, and practice calculation-based multiple-choice questions.

### Persona 3: Dr. Kebede Mengesha (Academic Reviewer & Lecturer)
- **Role:** Department of Software Engineering Faculty Member.
- **Pain Points:** Skeptical of generic generative AI producing hallucinated solutions or unverified examination claims.
- **Goals:** Needs an administrative portal to curate, verify, tag, and approve past examination questions and review student analytics.

---

## 3. Scope of the Product: MVP vs. Future Phases

| Module | MVP Release (v1.0) | Phase 2 (v1.5) | Phase 3 (v2.0 Enterprise) |
| :--- | :--- | :--- | :--- |
| **Authentication & Profile** | Email/password, university, college, department & program selection. | Phone-based SMS OTP, Google OAuth. | University SSO (Active Directory / LDAP). |
| **Academic Catalog** | Top 8 Ethiopian university colleges, configurable programs, courses, chapters & topics. | Custom institutional blueprint import. | Real-time MoE syllabus sync via API. |
| **Document Reader & RAG** | PDF upload, text extraction, page-level chunking, cited Q&A in English/Amharic/Afaan Oromo. | Scanned PDF OCR fallback, multi-document cross-comparison. | Audio lecture transcription & summarization. |
| **Question Bank & Quiz** | MCQ practice with instant explanations, citations, and provenance tagging. | Matching, True/False, and numerical entry questions. | AI automated rubric grading for short essay questions. |
| **Mock Exam Simulator** | Timed sessions, auto-save answers, server-authoritative timer, idempotent submission. | Pausable sessions with strict proctoring anomaly detection. | Institutional remote invigilation integration. |
| **Analytics & Study Plan** | Mastery % per topic, weak topic highlight, study countdown target. | Spaced repetition algorithm (SM-2) for flashcards. | Predictive Exit Exam score modeling. |

---

## 4. Key Performance Indicators (KPIs)

1. **Academic Readiness Improvement:** +24% average improvement between a student's first diagnostic mock exam and subsequent attempts.
2. **Citation Trust Index:** >98% of AI study answers must cite verifiable page numbers from uploaded documents or verified course syllabi.
3. **Session Resilience:** 0% lost exam submissions during transient cellular disconnects via idempotent client-side caching.
4. **Student Retention:** >65% weekly active study day retention during the 60-day period leading to the national exit exam.
