import { DailyActivity, UserProgress } from '../types/toeic';

/**
 * Combine two versions of a user's progress that were edited independently
 * (e.g. on a phone while offline and on a laptop). Nothing the user earned on
 * either device is lost:
 *  - lists (completed days, mastered words, wrong-answer notebook...) are unioned
 *  - per-question answers keep the most recent attempt
 *  - daily activity keeps the larger count per field
 *  - plain settings (goal, exam date, SRS status) prefer `preferred`
 *
 * `preferred` should be the version that was edited most recently.
 */
export const mergeProgress = (preferred: UserProgress, other: UserProgress): UserProgress => {
  const union = <T>(a: T[], b: T[]): T[] => Array.from(new Set([...a, ...b]));

  const unionBy = <T>(a: T[], b: T[], keyOf: (item: T) => string): T[] => {
    const seen = new Set(a.map(keyOf));
    return [...a, ...b.filter(item => !seen.has(keyOf(item)))];
  };

  // Latest answer per question
  const testedQuestions = { ...other.testedQuestions };
  Object.entries(preferred.testedQuestions).forEach(([id, ans]) => {
    const existing = testedQuestions[id];
    if (!existing || (ans.timestamp || 0) >= (existing.timestamp || 0)) testedQuestions[id] = ans;
  });

  // Per-day activity: max of each counter (each device may have logged part of the day)
  const dailyActivity: Record<string, DailyActivity> = { ...other.dailyActivity };
  Object.entries(preferred.dailyActivity).forEach(([day, a]) => {
    const b = dailyActivity[day];
    dailyActivity[day] = b
      ? {
          minutes: Math.max(a.minutes || 0, b.minutes || 0),
          answered: Math.max(a.answered || 0, b.answered || 0),
          correct: Math.max(a.correct || 0, b.correct || 0),
          vocab: Math.max(a.vocab || 0, b.vocab || 0),
          daysDone: Math.max(a.daysDone || 0, b.daysDone || 0),
        }
      : a;
  });

  // Streak: the one belonging to the most recent study day wins
  const preferredIsNewer = (preferred.lastActiveDate || '') >= (other.lastActiveDate || '');
  const streakSource = preferredIsNewer ? preferred : other;

  const masteredVocabIds = union(preferred.masteredVocabIds, other.masteredVocabIds);
  const vocabSRSStatus = { ...other.vocabSRSStatus, ...preferred.vocabSRSStatus };
  // Keep the SRS map consistent with the mastered list
  masteredVocabIds.forEach(id => {
    vocabSRSStatus[id] = 'mastered';
  });

  const errorNotebook = unionBy(preferred.errorNotebook, other.errorNotebook, e => e.questionId)
    .sort((x, y) => (y.failedAt || 0) - (x.failedAt || 0));

  const customVocabList = unionBy(preferred.customVocabList, other.customVocabList, v => v.id)
    .sort((x, y) => (y.createdAt || 0) - (x.createdAt || 0));

  // Test scores have no id; identify them by their content
  const testScores = unionBy(preferred.testScores, other.testScores, t =>
    [t.testId, t.date, t.totalScore, t.correctCount, t.totalCount, t.timeSpentSeconds].join('|')
  );

  return {
    dailyActivity,
    dailyGoalMinutes: preferred.dailyGoalMinutes || other.dailyGoalMinutes,
    examDate: preferred.examDate || other.examDate,
    streak: streakSource.streak,
    lastActiveDate: streakSource.lastActiveDate,
    completedDays: union(preferred.completedDays, other.completedDays).sort((a, b) => a - b),
    testedQuestions,
    flaggedQuestionIds: union(preferred.flaggedQuestionIds, other.flaggedQuestionIds),
    errorNotebook,
    masteredVocabIds,
    bookmarkedVocabIds: union(preferred.bookmarkedVocabIds, other.bookmarkedVocabIds),
    readTrickIds: union(preferred.readTrickIds ?? [], other.readTrickIds ?? []),
    customVocabList,
    vocabSRSStatus,
    testScores,
  };
};
