# DOCUMENT 05: UML AND SYSTEM DIAGRAMS

**Product Name:** ExitBoss AI  
**Document ID:** EB-DOC-005  
**Version:** 1.0.0  
**Effective Date:** 23 November 2026  

---

## 1. System Context Diagram (Level 0)

```mermaid
flowchart TD
    subgraph ExternalUsers["Users & External Systems"]
        Student["Ethiopian University Student"]
        Reviewer["Academic Faculty / Reviewer"]
        Admin["Platform Administrator"]
        AI_LLM["LLM Provider (Gemini / Anthropic / Local LLM)"]
        Storage["Private S3-Compatible Object Store"]
        SMS_Provider["Ethio Telecom / Safaricom SMS Gateway"]
    end

    subgraph ExitBossSystem["ExitBoss AI Platform Boundary"]
        WebClient["Next.js Responsive Web App"]
        MobileClient["React Native / Flutter Mobile App"]
        APIGateway["FastAPI Core Gateway & Security Layer"]
        RAGService["Document Processing & RAG Pipeline"]
        ExamEngine["Idempotent Examination Engine"]
        AnalyticsEngine["Student Progress & Analytics Service"]
        DB[(PostgreSQL + pgvector)]
        RedisCache[(Redis Cache & Task Broker)]
    end

    Student -->|Study, Ask AI, Take Mock Exams| MobileClient
    Student -->|Web Browsing & PDF Upload| WebClient
    Reviewer -->|Curate & Verify Questions| WebClient
    Admin -->|Manage Academic Taxonomy| WebClient

    MobileClient -->|REST / JSON / Bearer JWT| APIGateway
    WebClient -->|REST / JSON / Bearer JWT| APIGateway

    APIGateway --> ExamEngine
    APIGateway --> RAGService
    APIGateway --> AnalyticsEngine
    
    RAGService --> DB
    RAGService --> AI_LLM
    RAGService --> Storage
    ExamEngine --> DB
    ExamEngine --> RedisCache
    AnalyticsEngine --> DB
```

---

## 2. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    UNIVERSITY ||--o{ COLLEGE : contains
    COLLEGE ||--o{ DEPARTMENT : contains
    DEPARTMENT ||--o{ ACADEMIC_PROGRAM : offers
    ACADEMIC_PROGRAM ||--o{ COURSE : includes
    COURSE ||--o{ CHAPTER : contains
    CHAPTER ||--o{ TOPIC : contains
    TOPIC ||--o{ LEARNING_OUTCOME : defines

    USER ||--o{ STUDENT_PROFILE : has
    USER ||--o{ USER_ROLE : assigned
    ROLE ||--o{ USER_ROLE : defines
    
    STUDENT_PROFILE }o--|| UNIVERSITY : attends
    STUDENT_PROFILE }o--|| ACADEMIC_PROGRAM : enrolled_in

    USER ||--o{ DOCUMENT : uploads
    DOCUMENT ||--o{ DOCUMENT_PAGE : contains
    DOCUMENT_PAGE ||--o{ DOCUMENT_CHUNK : splits_into
    COURSE ||--o{ DOCUMENT : contextualizes

    COURSE ||--o{ QUESTION : categorizes
    TOPIC ||--o{ QUESTION : tags
    QUESTION ||--o{ ANSWER_OPTION : has
    QUESTION ||--o{ QUESTION_EXPLANATION : provides

    EXAM ||--o{ EXAM_QUESTION : includes
    QUESTION ||--o{ EXAM_QUESTION : appears_in
    USER ||--o{ EXAM_ATTEMPT : takes
    EXAM ||--o{ EXAM_ATTEMPT : evaluated_in
    EXAM_ATTEMPT ||--o{ STUDENT_ANSWER : records

    USER ||--o{ AI_CONVERSATION : conducts
    AI_CONVERSATION ||--o{ AI_MESSAGE : contains
    AI_MESSAGE ||--o{ AI_ANSWER_CITATION : references
    DOCUMENT_CHUNK ||--o{ AI_ANSWER_CITATION : source_of

    USER ||--o{ TOPIC_PROGRESS : tracks
    TOPIC ||--o{ TOPIC_PROGRESS : measured_for
```

---

## 3. Sequence Diagram: Document Processing & Vector Indexing

```mermaid
sequenceDiagram
    autonumber
    actor Student as Student
    participant Client as Mobile / Web Client
    participant API as FastAPI Backend
    participant Storage as Object Storage (S3)
    participant Redis as Redis Queue
    participant Worker as Background Celery Worker
    participant DB as PostgreSQL + pgvector

    Student->>Client: Selects course & uploads PDF (e.g. OS Lecture Notes.pdf)
    Client->>API: POST /api/v1/documents (multipart/form-data)
    API->>API: Validate file size (<=50MB), MIME type, & token quota
    API->>Storage: PutObject(uuid_key, encrypted_file_bytes)
    API->>DB: INSERT INTO document (id, owner_id, status='pending')
    API->>Redis: Enqueue task: process_pdf_job(document_id)
    API-->>Client: 202 Accepted {document_id, status: "pending"}

    Redis->>Worker: Consume process_pdf_job
    Worker->>DB: UPDATE document SET status='processing'
    Worker->>Storage: Download file bytes
    Worker->>Worker: Extract text, page boundaries & structure
    opt Scanned PDF detected (quality < 75%)
        Worker->>Worker: Run Tesseract / OCR Fallback on page images
    end
    Worker->>Worker: Chunk text into 500-token windows (100-token overlap)
    Worker->>Worker: Call Embedding API (Generate 1536d vectors)
    Worker->>DB: Batch INSERT document_pages, document_chunks & vectors
    Worker->>DB: UPDATE document SET status='ready', page_count=N
    Worker->>Redis: Publish WS event: document_ready(document_id)
    Redis-->>Client: WebSocket event: Document ready for AI Study!
```

---

## 4. Sequence Diagram: Grounded AI Question Answering (RAG)

```mermaid
sequenceDiagram
    autonumber
    actor Student as Student
    participant Client as Mobile App
    participant API as FastAPI Gateway
    participant DB as pgvector Database
    participant LLM as LLM Provider (Gemini / Claude)

    Student->>Client: Types: "What is BCNF and why does 3NF not suffice?"
    Client->>API: POST /api/v1/ai/ask {question, course_id, locale: "en"}
    API->>API: Verify student session & course access permissions
    API->>API: Generate 1536d embedding for query string
    API->>DB: SELECT chunk_text, page_number, similarity FROM document_chunks WHERE course_id = :id ORDER BY embedding <=> query_vector LIMIT 5
    DB-->>API: Return top 5 ranked relevant chunks with metadata
    API->>API: Construct system prompt enforcing strict citation & untrusted doc boundary
    API->>LLM: Dispatch prompt with retrieved context passages
    LLM-->>API: Return synthesized explanation + exact cited passage references
    API->>API: Verify cited page numbers match actual retrieved chunks
    API->>DB: INSERT INTO ai_messages & ai_answer_citations
    API-->>Client: 200 OK {answer, citations: [{doc_title, page, quote}]}
    Client-->>Student: Renders Markdown response with clickable source pills
```

---

## 5. State Machine: Mock Examination Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Scheduled: Exam generated by Blueprint
    Scheduled --> InProgress: Student clicks 'Start Simulation'
    
    state InProgress {
        [*] --> Answering
        Answering --> AutoSaving: Input option selected
        AutoSaving --> Answering: Answer cached & synced to API
        Answering --> ReviewMarked: Student flags question for review
        ReviewMarked --> Answering: Flag toggled
    }

    InProgress --> Submitted: Student submits before timer expiration
    InProgress --> Expired: Server authoritative timer elapses (Duration + 60s grace)
    
    Submitted --> Scoring: Idempotent score computation
    Expired --> Scoring: Auto-submit remaining answers

    Scoring --> Graded: Objective answers scored automatically
    Graded --> ResultsReleased: Diagnostic report & citations accessible
    ResultsReleased --> [*]
```
