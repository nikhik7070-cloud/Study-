export type ExamTrackId = 'all' | 'upsc' | 'ssc' | 'jee' | 'state';

export type AppTab = 'explore' | 'mocks' | 'library' | 'profile';

export type Language = 'en' | 'hi';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface ExamTrack {
  id: ExamTrackId;
  label: string;
  shortLabel: string;
}

export interface QuestionTranslation {
  intro: string;
  statements?: string[];
  ask?: string;
  options: [string, string, string, string];
  explanation: string;
}

export interface Question {
  id: string;
  subject: string;
  tag: string;
  avgTimeSec: number;
  correctOption: OptionKey;
  en: QuestionTranslation;
  hi: QuestionTranslation;
}

export interface MockTest {
  id: string;
  title: string;
  shortTitle: string;
  track: Exclude<ExamTrackId, 'all'>;
  trackLabel: string;
  description: string;
  totalQuestionsMeta: number;
  durationMins: number;
  positiveMarks: number;
  negativeMarks: number;
  bilingual: boolean;
  isDaily?: boolean;
  questions: Question[];
}

export interface BookChapter {
  id: string;
  number: string;
  title: string;
  readMins: number;
  keyPoints: string[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  track: Exclude<ExamTrackId, 'all'>;
  trackLabel: string;
  meta: string;
  formatLabel: string;
  coverImage: string;
  coverAlt: string;
  summary: string;
  chapters: BookChapter[];
}

export interface TestAttempt {
  id: string;
  mockId: string;
  mockTitle: string;
  trackLabel: string;
  completedAt: string;
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  timeTakenSec: number;
  answers: Record<string, OptionKey>;
  markedForReview: string[];
}

export interface StudyProgress {
  streakDays: number;
  lastStudyDate: string;
  bookmarkedQuestionIds: string[];
  completedChapterIds: string[];
  savedOfflineBookIds: string[];
  attempts: TestAttempt[];
  preferredLanguage: Language;
  defaultTrack: ExamTrackId;
}
