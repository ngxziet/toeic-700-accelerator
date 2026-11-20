export type ToeicPart = 'part1' | 'part2' | 'part3' | 'part4' | 'part5' | 'part6' | 'part7';

export interface QuestionOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface Question {
  id: string;
  part: ToeicPart;
  questionNumber: number;
  prompt?: string; // For Part 1, 2, 3, 4, 5, 6, 7
  image?: string; // For Part 1 photo description
  audioScript?: string; // Audio transcription for listening
  passage?: string; // Reading passage for Part 6, 7
  passageTitle?: string;
  passageType?: 'single' | 'double' | 'triple' | 'email' | 'notice' | 'article' | 'advertisement';
  options: QuestionOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  trapType?: string; // e.g. "Bẫy từ phát âm tương tự", "Bẫy vị trí từ loại", "Bẫy câu trả lời gián tiếp"
  frequencyLevel: 'Extreme' | 'High' | 'Medium'; // Frequency in real exam
  trickTip?: string; // The specific trick used to solve this fast
  targetScoreLevel: 600 | 650 | 700;
  tags: string[];
}

export interface ExamTest {
  id: string;
  title: string;
  description: string;
  source: string; // e.g., "ETS Format 2024", "Study4 Standard Mock", "Hacker TOEIC Target 700"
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
  successRate: number; // e.g., 95 for 95%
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
  durationMinutes: number; // 60 to 90 mins
  focusSummary: string;
  targetPart: ToeicPart[];
  keyTrickTitle: string;
  keyTrickId: string;
  practiceQuestionCount: number;
  vocabCount: number;
  missionList: string[];
  drillQuestionIds: string[];
  vocabIds: string[];
}

export interface VocabItem {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'collocation';
  meaning: string;
  exampleSentence: string;
  exampleTranslation: string;
  toeicCollocation: string;
  frequency: 'Top 500 Cực Phổ Biến' | 'Từ Khóa Ghi Điểm 650+' | 'Paraphrase Hay Gặp';
  topic: 'HR & Tuyển dụng' | 'Văn phòng & Công việc' | 'Tài chính & Ngân sách' | 'Vận chuyển & Kho bãi' | 'Du lịch & Dịch vụ' | 'Hợp đồng & Đàm phán';
}

export interface UserProgress {
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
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
