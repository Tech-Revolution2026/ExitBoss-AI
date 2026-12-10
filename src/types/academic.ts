export interface CollegeCategory {
  id: string;
  name: string;
  code: string;
  iconName: string;
  departments: DepartmentItem[];
}

export interface DepartmentItem {
  id: string;
  name: string;
  code: string;
  programs: ProgramItem[];
}

export interface ProgramItem {
  id: string;
  name: string;
  code: string;
  degreeType: string;
  durationYears: number;
  curriculumVersion: string;
  exitExamEligible: boolean;
  courses: CourseItem[];
}

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  creditHours: number;
  yearLevel: number;
  semester: number;
  isExitExamCore: boolean;
  blueprintWeightPercent: number;
  chapters: ChapterItem[];
}

export interface ChapterItem {
  id: string;
  title: string;
  orderIndex: number;
  topics: TopicItem[];
}

export interface TopicItem {
  id: string;
  title: string;
  orderIndex: number;
  blueprintWeight: number;
  learningOutcomes: string[];
}

export interface FlashcardItem {
  id: string;
  question: string;
  answer: string;
  sourceDoc: string;
  page: number;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface PastPaperItem {
  id: string;
  title: string;
  year: number;
  programCode: string;
  courseTitle: string;
  questionCount: number;
  provenance: 'MoE Official Past Paper' | 'Instructor Verified Item';
  durationMins: number;
}
