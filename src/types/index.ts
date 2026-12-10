export interface University {
  id: string;
  name: string;
  code: string;
  campuses: string[];
}

export interface Program {
  id: string;
  name: string;
  code: string;
  department: string;
  college: string;
  curriculumVersion: string;
}

export interface TopicProgress {
  id: string;
  topicName: string;
  courseName: string;
  masteryPercentage: number;
  totalQuestionsAttempted: number;
  accuracy: number;
  status: 'weak' | 'moderate' | 'strong';
}

export interface DocumentItem {
  id: string;
  title: string;
  courseCode: string;
  pageCount: number;
  fileSize: string;
  status: 'ready' | 'processing' | 'failed';
  uploadedAt: string;
  category: string;
}

export interface MockExamItem {
  id: string;
  title: string;
  courseTitle: string;
  durationMinutes: number;
  questionCount: number;
  highestScore?: number;
  lastAttemptDate?: string;
  difficulty: 'Standard Exit' | 'Hard' | 'Comprehensive Mock';
}

export interface QuizQuestion {
  id: string;
  stem: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
  citation: {
    documentTitle: string;
    page: number;
    quote: string;
  };
  provenance: 'instructor_verified' | 'ai_generated' | 'official_curriculum';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  citations?: {
    documentTitle: string;
    page: number;
    quote: string;
  }[];
}
