export type ToeicPart = 'part1' | 'part2' | 'part3' | 'part4' | 'part5' | 'part6' | 'part7';

export interface QuestionOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface Question {
  id: string;
  part: ToeicPart;
  questionNumber: number;
  prompt?: string;
  image?: string;
  /** Photo attribution (author · license), shown under the image. */
  imageCredit?: string;
  audioScript?: string;
  passage?: string;
  passageTitle?: string;
  passageType?: 'single' | 'double' | 'triple' | 'email' | 'notice' | 'article' | 'advertisement';
  options: QuestionOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  trapType?: string;
  frequencyLevel: 'Extreme' | 'High' | 'Medium';
  trickTip?: string;
  targetScoreLevel: 600 | 650 | 700;
  tags: string[];
}

export interface ExamTest {
  id: string;
  title: string;
  description: string;
  source: string;
  totalQuestions: number;
  durationMinutes: number;
  partsIncluded: ToeicPart[];
  questions: Question[];
}

export interface ToeicTrick {
  id: string;
  part: ToeicPart;
  title: string;
  tagline: string;
  successRate: number;
  frequency: 'Xuất hiện mọi đề thi' | 'Rất thường xuyên' | 'Điểm bẫy 650+';
  summary: string;
  detailedRules: string[];
  badHabitsToAvoid: string[];
  realExamExample: {
    question: string;
    options: { id: string; text: string; isCorrect: boolean; note?: string }[];
    solutionAnalysis: string;
  };
  sampleQuestionIds: string[];
}

export interface DailyLesson {
  day: number;
  phase: 1 | 2 | 3 | 4;
  title: string;
  targetSkill: 'Listening' | 'Reading' | 'Both';
  durationMinutes: number;
  focusSummary: string;
  targetPart: ToeicPart[];
  keyTrickTitle: string;
  keyTrickId: string;
  practiceQuestionCount: number;
  vocabCount: number;
  missionList: string[];
  drillQuestionIds: string[];
  vocabIds: string[];
  /** Day whose main task is a timed 200-question full test from the exam room. */
  fullTest?: boolean;
  /** Drill questions already used on an earlier day (the bank ran out for that part). */
  repeatCount?: number;
  /** Day whose drill is the learner's own wrong-answer notebook when it has entries. */
  reviewNotebook?: boolean;
  /** Grammar topics (see data/grammar/topics.ts) the day reviews, each with a 20-question check. */
  grammarTopicIds?: string[];
}

export type VocabTopic = 
  | 'HR & Tuyển dụng' 
  | 'Văn phòng & Công việc' 
  | 'Tài chính & Ngân sách' 
  | 'Vận chuyển & Kho bãi' 
  | 'Du lịch & Dịch vụ' 
  | 'Hợp đồng & Đàm phán'
  | 'Tiếp thị & Bán hàng'
  | 'Mua sắm & Khách hàng'
  | 'Sản xuất & Công nghệ'
  | 'Nhà hàng & Sự kiện'
  | 'Miêu tả tranh (Part 1)'
  | 'Từ nối & Giới từ (Part 5)'
  | 'Tính từ & Trạng từ (Part 5)'
  | 'Từ Vựng Tự Lưu';

/** basic ≈ 450+, intermediate ≈ 600+, advanced ≈ 750+ TOEIC. */
export type VocabLevel = 'basic' | 'intermediate' | 'advanced';

export interface VocabItem {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'collocation';
  meaning: string;
  exampleSentence: string;
  exampleTranslation: string;
  toeicCollocation: string;
  frequency: 'Top 500 Cực Phổ Biến' | 'Từ Khóa Ghi Điểm 650+' | 'Paraphrase Hay Gặp' | 'Nâng Cao 750+';
  topic: VocabTopic;
  synonyms?: string[];
  level?: VocabLevel;
  /** Grammar patterns the word is used in, e.g. "apply for + vị trí". */
  grammar?: string[];
  /** Related forms, e.g. "apply (v) → application (n) → applicant (n)". */
  wordFamily?: string;
  isCustom?: boolean;
  createdAt?: number;
}

export interface DailyActivity {
  minutes: number;   // focused study minutes (from the focus timer)
  answered: number;  // questions answered
  correct: number;   // of which correct
  vocab: number;     // flashcards reviewed
  daysDone: number;  // roadmap days marked complete
}

export interface UserProgress {
  /** Keyed by local date `YYYY-MM-DD`. */
  dailyActivity: Record<string, DailyActivity>;
  dailyGoalMinutes: number;
  /** Local date `YYYY-MM-DD` of the real exam, or '' if not set. */
  examDate: string;
  streak: number;
  lastActiveDate: string;
  completedDays: number[];
  testedQuestions: Record<string, { selected: 'A' | 'B' | 'C' | 'D'; isCorrect: boolean; timestamp: number }>;
  flaggedQuestionIds: string[];
  errorNotebook: {
    questionId: string;
    userSelected: 'A' | 'B' | 'C' | 'D';
    failedAt: number;
    notes?: string;
  }[];
  masteredVocabIds: string[];
  bookmarkedVocabIds: string[];
  /** Tricks the learner marked as read ("Đã hiểu mẹo này"). */
  readTrickIds: string[];
  customVocabList: VocabItem[];
  vocabSRSStatus: Record<string, 'learning' | 'review' | 'mastered'>;
  testScores: {
    testId: string;
    testTitle: string;
    date: string;
    listeningScore: number;
    readingScore: number;
    totalScore: number;
    correctCount: number;
    totalCount: number;
    timeSpentSeconds: number;
  }[];
}
