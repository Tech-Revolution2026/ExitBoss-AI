# DOCUMENT 07: RESTFUL API SPECIFICATION

**Product Name:** ExitBoss AI  
**Document ID:** EB-DOC-007  
**Base URL:** `https://api.exitboss.et/api/v1`  
**OpenAPI Specification:** Version 3.1.0  
**Authentication Scheme:** Bearer Token (JWT RFC 7519)  

---

## 1. Authentication & Profile Endpoints

### `POST /auth/register`
- **Description:** Registers a new university student or faculty user.
- **Request Body:**
```json
{
  "email": "dawit.bekele@aau.edu.et",
  "password": "SecurePassword#2026",
  "full_name": "Dawit Bekele",
  "university_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "program_id": "c3b88b2b-4573-4c91-a8bb-246e4d0b13d5",
  "preferred_language": "en"
}
```
- **Response (201 Created):**
```json
{
  "status": "success",
  "data": {
    "user_id": "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "Bearer",
    "expires_in": 900
  }
}
```

---

## 2. Academic Taxonomy Endpoints

### `GET /academic/colleges`
- **Query Params:** `university_id` (UUID, optional)
- **Response (200 OK):**
```json
{
  "colleges": [
    {
      "id": "col-eng-001",
      "name": "College of Engineering and Technology",
      "code": "CET",
      "department_count": 16
    },
    {
      "id": "col-health-002",
      "name": "College of Health Sciences",
      "code": "CHS",
      "department_count": 12
    },
    {
      "id": "col-nat-003",
      "name": "College of Natural and Computational Sciences",
      "code": "CNCS",
      "department_count": 10
    },
    {
      "id": "col-bus-004",
      "name": "College of Business and Economics",
      "code": "CBE",
      "department_count": 8
    }
  ]
}
```

### `GET /academic/programs/{program_id}/courses`
- **Description:** Retrieves the official Exit Exam Core Courses mapped to an academic program.
- **Response (200 OK):**
```json
{
  "program_id": "c3b88b2b-4573-4c91-a8bb-246e4d0b13d5",
  "program_name": "Computer Science (B.Sc.)",
  "curriculum_version": "MoE Modular 2024/2026",
  "courses": [
    {
      "course_id": "cs-3011",
      "code": "CoSc-3011",
      "title": "Database Management Systems",
      "credit_hours": 4,
      "blueprint_weight": 14.5
    },
    {
      "course_id": "cs-2032",
      "code": "CoSc-2032",
      "title": "Design and Analysis of Algorithms",
      "credit_hours": 3,
      "blueprint_weight": 12.0
    },
    {
      "course_id": "cs-3021",
      "code": "CoSc-3021",
      "title": "Operating Systems",
      "credit_hours": 4,
      "blueprint_weight": 13.0
    }
  ]
}
```

---

## 3. Grounded AI & RAG Endpoints

### `POST /ai/ask`
- **Description:** Asks an academic question grounded in course PDFs and MoE Exit blueprints.
- **Request Body:**
```json
{
  "question": "What is the difference between Dijkstra and Bellman-Ford algorithms regarding edge weights?",
  "course_id": "cs-2032",
  "locale": "en",
  "strict_citation_only": true
}
```
- **Response (200 OK):**
```json
{
  "answer": "Dijkstra's algorithm strictly requires non-negative edge weights to guarantee correctness because it assumes once a vertex is settled, its shortest distance cannot be decreased. In contrast, the Bellman-Ford algorithm accommodates negative edge weights and can detect negative cycles by relaxing all edges |V| - 1 times.",
  "evidence_status": "grounded",
  "citations": [
    {
      "document_id": "doc-alg-notes-01",
      "document_title": "MoE National Exit Exam Blueprint - Computer Science 2026",
      "page": 19,
      "quote": "Topic 3.4: Graph Algorithms - Single source shortest path invariants and negative cycle detection."
    }
  ],
  "request_id": "req-98f2a1b7"
}
```

---

## 4. Exam Engine & Auto-Save Endpoints

### `PATCH /exams/attempts/{attempt_id}/answers`
- **Description:** Real-time auto-saving of answers during timed mock examinations.
- **Request Body:**
```json
{
  "question_id": "q-dbms-bcnf-01",
  "selected_option_id": "opt-a",
  "client_timestamp": "2026-11-23T18:45:10Z"
}
```
- **Response (200 OK):**
```json
{
  "status": "persisted",
  "attempt_id": "att-4412",
  "question_id": "q-dbms-bcnf-01",
  "time_remaining_seconds": 5420
}
```

### `POST /exams/attempts/{attempt_id}/submit`
- **Description:** Idempotent submission of the mock examination.
- **Headers:** `Idempotency-Key: sub-key-837190`
- **Response (200 OK):**
```json
{
  "attempt_id": "att-4412",
  "status": "graded",
  "total_questions": 100,
  "score": 84,
  "percentage": 84.0,
  "passed": true,
  "distinction": true,
  "weak_topics": [
    { "topic_name": "Virtual Memory Paging", "score": 40.0 }
  ]
}
```
