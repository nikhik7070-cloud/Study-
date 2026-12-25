import { useCallback, useEffect, useState } from 'react';
import type { ExamTrackId, Language, StudyProgress, TestAttempt } from '../types';

const STORAGE_KEY = 'bharatprep_study_progress_v1';

const getTodayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
};

const DEFAULT_PROGRESS: StudyProgress = {
  streakDays: 14,
  lastStudyDate: getTodayKey(),
  bookmarkedQuestionIds: ['dp-1'],
  completedChapterIds: ['pol-1', 'pol-2', 'phy-1'],
  savedOfflineBookIds: ['indian-polity', 'ncert-physics-12'],
  attempts: [],
  preferredLanguage: 'en',
  defaultTrack: 'all',
};

function loadProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
        ? parsed.bookmarkedQuestionIds
        : DEFAULT_PROGRESS.bookmarkedQuestionIds,
      completedChapterIds: Array.isArray(parsed.completedChapterIds)
        ? parsed.completedChapterIds
        : DEFAULT_PROGRESS.completedChapterIds,
      savedOfflineBookIds: Array.isArray(parsed.savedOfflineBookIds)
        ? parsed.savedOfflineBookIds
        : DEFAULT_PROGRESS.savedOfflineBookIds,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useStudyStore() {
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestionIds: exists
          ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarkedQuestionIds],
      };
    });
  }, []);

  const toggleChapterComplete = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapterIds.includes(chapterId);
      return {
        ...prev,
        completedChapterIds: exists
          ? prev.completedChapterIds.filter((id) => id !== chapterId)
          : [...prev.completedChapterIds, chapterId],
      };
    });
  }, []);

  const toggleBookOffline = useCallback((bookId: string) => {
    setProgress((prev) => {
      const exists = prev.savedOfflineBookIds.includes(bookId);
      return {
        ...prev,
        savedOfflineBookIds: exists
          ? prev.savedOfflineBookIds.filter((id) => id !== bookId)
          : [...prev.savedOfflineBookIds, bookId],
      };
    });
  }, []);

  const recordAttempt = useCallback((attempt: TestAttempt) => {
    const today = getTodayKey();
    setProgress((prev) => {
      const nextStreak = prev.lastStudyDate === today ? prev.streakDays : prev.streakDays + 1;
      return {
        ...prev,
        streakDays: nextStreak,
        lastStudyDate: today,
        attempts: [attempt, ...prev.attempts].slice(0, 30),
      };
    });
  }, []);

  const setPreferredLanguage = useCallback((lang: Language) => {
    setProgress((prev) => ({ ...prev, preferredLanguage: lang }));
  }, []);

  const setDefaultTrack = useCallback((track: ExamTrackId) => {
    setProgress((prev) => ({ ...prev, defaultTrack: track }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({
      ...DEFAULT_PROGRESS,
      bookmarkedQuestionIds: [],
      completedChapterIds: [],
      attempts: [],
      streakDays: 0,
      lastStudyDate: getTodayKey(),
    });
  }, []);

  return {
    progress,
    toggleBookmark,
    toggleChapterComplete,
    toggleBookOffline,
    recordAttempt,
    setPreferredLanguage,
    setDefaultTrack,
    resetProgress,
  };
}
