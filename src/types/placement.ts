export type TrackId = 'aptitude' | 'logical' | 'verbal' | 'core-cs' | 'coding';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type ExamMode = 'timed' | 'practice';

export type AppView = 'dashboard' | 'learn' | 'exam' | 'interview' | 'analytics';

export interface StudyFormulaOrRule {
  label: string;
  detail: string;
}

export interface StudyWorkedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface StudyVideoLecture {
  id: string;
  title: string;
  channel: string;
  duration: string;
  focusArea: string;
  watchUrl: string;
  embedUrl?: string;
}

export interface StudyGuide {
  id: string;
  track: TrackId;
  topic: string;
  title: string;
  summary: string;
  estimatedReadMinutes: number;
  overviewAndIntuition: string;
  stepByStepExplanation: string[];
  keyFormulasOrRules: StudyFormulaOrRule[];
  shortcutsOrTraps: string[];
  workedExamples: StudyWorkedExample[];
  codeExample?: {
    language: string;
    snippet: string;
    takeaway: string;
  };
  videoLectures: StudyVideoLecture[];
}

export interface Question {
  id: string;
  track: TrackId;
  topic: string;
  difficulty: Difficulty;
  companyTag?: string;
  prompt: string;
  codeSnippet?: string;
  codeLanguage?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  hint: string;
  explanation: string;
  estimatedSeconds: number;
}

export type QuestionPaletteStatus =
  | 'not-visited'
  | 'not-answered'
  | 'answered'
  | 'marked'
  | 'answered-marked';

export interface ExamConfig {
  id: string;
  title: string;
  tracks: TrackId[];
  topics: string[]; // empty means all topics in selected tracks
  difficulty: Difficulty | 'mixed';
  mode: ExamMode;
  questionCount: number;
  durationMinutes: number;
  bookmarkedOnly?: boolean;
}

export interface QuestionResult {
  questionId: string;
  track: TrackId;
  topic: string;
  selectedIndex: number | null;
  correctIndex: 0 | 1 | 2 | 3;
  isCorrect: boolean;
  markedForReview: boolean;
  timeSpentSeconds: number;
}

export interface TestAttempt {
  id: string;
  title: string;
  mode: ExamMode;
  tracks: TrackId[];
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  accuracy: number; // 0..100
  autoSubmitted: boolean;
  results: QuestionResult[];
}

export type InterviewMode = 'hr' | 'technical' | 'gd-rapid';

export interface InterviewPrompt {
  id: string;
  mode: InterviewMode;
  category: string;
  companyStyle: string;
  question: string;
  contextTip: string;
  recommendedSeconds: number;
  expectedStructure: 'STAR' | 'TECH-DEFENSE' | 'GD-RAPID';
  keyPoints: Array<{
    label: string;
    keywords: string[];
  }>;
  followUpPrompts: string[];
  sampleStrongStructure: string;
}

export interface RubricDimension {
  name: 'Clarity' | 'Structure' | 'Key Points' | 'Conciseness';
  score: number; // 1..5, honest grounded score
  maxScore: 5;
  observation: string;
}

export interface AnswerEvaluation {
  wordCount: number;
  fillerWordCount: number;
  fillerWordsFound: string[];
  coveredPoints: string[];
  missedPoints: string[];
  dimensions: RubricDimension[];
  overallSummary: string;
  improvements: string[];
  suggestedFrameworkTip: string;
  followUpQuestion: string;
}

export interface InterviewTurn {
  id: string;
  role: 'interviewer' | 'candidate';
  content: string;
  timestamp: string;
  inputMethod?: 'text' | 'voice';
  responseSeconds?: number;
  evaluation?: AnswerEvaluation;
}

export interface InterviewSession {
  id: string;
  promptId: string;
  mode: InterviewMode;
  questionTitle: string;
  startedAt: string;
  updatedAt: string;
  turns: InterviewTurn[];
  averageRubricScore: number | null; // 1..5 scale, null if no evaluated answers yet
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  speechRate: number; // 0.85..1.25
  autoSpeakPrompts: boolean;
  targetRole: string;
}

export interface PlacementStoreData {
  version: number;
  attempts: TestAttempt[];
  bookmarkedQuestionIds: string[];
  revisedGuideIds: string[];
  personalNotes: Record<string, string>;
  interviewSessions: InterviewSession[];
  preferences: UserPreferences;
}

export interface TrackAccuracyStat {
  track: TrackId;
  label: string;
  attempted: number;
  correct: number;
  accuracy: number | null; // null when unassessed
}

export interface TopicAccuracyStat {
  track: TrackId;
  topic: string;
  attempted: number;
  correct: number;
  accuracy: number;
}

export interface ReadinessSnapshot {
  overallScore: number | null; // 0..100, null if zero attempts & zero interviews
  readinessLabel: 'Not Yet Assessed' | 'Early Baseline' | 'Developing' | 'Placement Ready';
  assessedTracksCount: number;
  totalTestsCompleted: number;
  totalQuestionsAnswered: number;
  overallTestAccuracy: number | null;
  totalInterviewSessions: number;
  averageInterviewRubric: number | null; // out of 5
  trackStats: TrackAccuracyStat[];
  weakTopics: TopicAccuracyStat[];
  strongTopics: TopicAccuracyStat[];
}
