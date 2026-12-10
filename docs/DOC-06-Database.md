# DOCUMENT 06: DATABASE AND ENTITY SPECIFICATION

**Product Name:** ExitBoss AI  
**Document ID:** EB-DOC-006  
**Engine:** PostgreSQL 16+ with `pgvector` & Row-Level Security (RLS)  
**Version:** 1.0.0  

---

## 1. Relational Schema DDL (Production Baseline)

```sql
-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "vector";

-- -------------------------------------------------------------
-- 1. ACADEMIC TAXONOMY HIERARCHY
-- -------------------------------------------------------------

CREATE TABLE universities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL, -- e.g., 'AAU', 'ASTU', 'BDU'
    region VARCHAR(100),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE colleges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL, -- e.g., 'College of Engineering and Technology'
    code VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(university_id, code)
);

CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL, -- e.g., 'Department of Software Engineering'
    code VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(college_id, code)
);

CREATE TABLE academic_programs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    department_id UUID NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL, -- e.g., 'Software Engineering (B.Sc.)'
    code VARCHAR(50) NOT NULL,
    curriculum_version VARCHAR(100) NOT NULL, -- e.g., 'MoE Modular 2024/2026'
    duration_years INT DEFAULT 5,
    exit_exam_eligible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(department_id, code, curriculum_version)
);

CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    program_id UUID NOT NULL REFERENCES academic_programs(id) ON DELETE CASCADE,
    code VARCHAR(50) NOT NULL, -- e.g., 'SE-3042'
    title VARCHAR(255) NOT NULL, -- e.g., 'Software Quality & Testing'
    credit_hours INT DEFAULT 3,
    year_level INT NOT NULL, -- 1 to 5
    semester INT NOT NULL, -- 1 or 2
    is_exit_exam_core BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(program_id, code)
);

CREATE TABLE chapters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    order_index INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(course_id, order_index)
);

CREATE TABLE topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    order_index INT NOT NULL,
    blueprint_weight_percent NUMERIC(5,2) DEFAULT 0.00,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(chapter_id, order_index)
);

-- -------------------------------------------------------------
-- 2. USER IDENTITY & PROFILES
-- -------------------------------------------------------------

CREATE TYPE user_role_enum AS ENUM (
    'guest',
    'student',
    'content_editor',
    'academic_reviewer',
    'moderator',
    'administrator',
    'super_administrator'
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone_number VARCHAR(30),
    role user_role_enum DEFAULT 'student',
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE student_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    university_id UUID REFERENCES universities(id),
    program_id UUID REFERENCES academic_programs(id),
    enrollment_year INT DEFAULT 2022,
    target_exit_exam_date DATE,
    preferred_language VARCHAR(10) DEFAULT 'en', -- 'en', 'am', 'om'
    streak_days INT DEFAULT 0,
    total_xp INT DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------------
-- 3. DOCUMENTS, CHUNKS & VECTOR EMBEDDINGS (RAG)
-- -------------------------------------------------------------

CREATE TYPE document_status_enum AS ENUM ('pending', 'processing', 'ready', 'failed');

CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
    storage_key VARCHAR(512) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    mime_type VARCHAR(100) DEFAULT 'application/pdf',
    page_count INT DEFAULT 0,
    status document_status_enum DEFAULT 'pending',
    error_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE document_chunks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
    page_start INT NOT NULL,
    page_end INT NOT NULL,
    chunk_text TEXT NOT NULL,
    token_count INT NOT NULL,
    embedding vector(1536), -- Standard OpenAI/Gemini embedding vector dimension
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- HNSW Vector index for sub-50ms cosine similarity retrieval
CREATE INDEX idx_document_chunks_embedding 
ON document_chunks 
USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);

-- -------------------------------------------------------------
-- 4. QUESTION BANK & PROVENANCE
-- -------------------------------------------------------------

CREATE TYPE provenance_type_enum AS ENUM (
    'official_curriculum',
    'instructor_verified',
    'ai_generated'
);

CREATE TYPE question_type_enum AS ENUM (
    'multiple_choice',
    'true_false',
    'matching',
    'short_answer'
);

CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
    stem TEXT NOT NULL,
    question_type question_type_enum DEFAULT 'multiple_choice',
    difficulty VARCHAR(20) DEFAULT 'medium', -- 'easy', 'medium', 'hard'
    provenance_type provenance_type_enum NOT NULL,
    examination_year INT, -- e.g. 2024, 2025
    source_reference VARCHAR(255),
    is_verified BOOLEAN DEFAULT false,
    verified_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE answer_options (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    option_text TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT false,
    order_index INT NOT NULL
);

CREATE TABLE question_explanations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID UNIQUE NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    explanation_en TEXT NOT NULL,
    explanation_am TEXT,
    explanation_om TEXT,
    source_document_title VARCHAR(255),
    source_page_number INT,
    source_quote TEXT
);

-- -------------------------------------------------------------
-- 5. EXAM ENGINE & REAL-TIME AUTO-SAVE
-- -------------------------------------------------------------

CREATE TYPE attempt_status_enum AS ENUM ('in_progress', 'submitted', 'expired', 'graded');

CREATE TABLE exam_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exam_title VARCHAR(255) NOT NULL,
    program_id UUID NOT NULL REFERENCES academic_programs(id),
    total_questions INT NOT NULL,
    duration_minutes INT NOT NULL,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    submitted_at TIMESTAMPTZ,
    status attempt_status_enum DEFAULT 'in_progress',
    score_percentage NUMERIC(5,2),
    passed BOOLEAN
);

CREATE TABLE student_answers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    attempt_id UUID NOT NULL REFERENCES exam_attempts(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    selected_option_id UUID REFERENCES answer_options(id),
    is_correct BOOLEAN,
    saved_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(attempt_id, question_id)
);
```
