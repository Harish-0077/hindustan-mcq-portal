export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface Question {
  id: number;
  topic: string;
  prompt: string;
  options: QuestionOption[];
  correctOption: OptionKey;
}

export type AccessStatus = 'Allowed' | 'Blocked';

export type AttemptStatus = 'Not Attempted' | 'Completed' | 'Auto-Locked';

export interface StudentRecord {
  email: string;
  rollNumber: string;
  studentName?: string;
  accessStatus: AccessStatus;
  attemptStatus: AttemptStatus;
  score: number | null;
  totalQuestions: number;
  percentage: number | null;
  attemptedCount: number | null;
  unansweredCount: number | null;
  timeTakenSeconds: number | null;
  violationReason?: string | null;
  submittedAt?: string | null;
  updatedAt: string;
}

export interface ActiveExamSnapshot {
  email: string;
  rollNumber: string;
  studentName: string;
  startedAtMs: number;
  globalRemaining: number;
  currentIndex: number;
  answers: Record<number, OptionKey>;
  questionTimers: number[];
  expiredQuestions: boolean[];
}
