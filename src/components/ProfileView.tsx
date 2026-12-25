import { useState } from 'react';
import { Bookmark, Flame, Languages, RotateCcw, Trash2 } from 'lucide-react';
import { BOOKS } from '../data/books';
import { ALL_QUESTIONS_MAP, EXAM_TRACKS } from '../data/exams';
import type { ExamTrackId, Language, StudyProgress, TestAttempt } from '../types';

interface ProfileViewProps {
  progress: StudyProgress;
  onToggleBookmark: (questionId: string) => void;
  onLanguageChange: (lang: Language) => void;
  onDefaultTrackChange: (track: ExamTrackId) => void;
  onReviewAttempt: (attempt: TestAttempt) => void;
  onResetProgress: () => void;
}

export function ProfileView({
  progress,
  onToggleBookmark,
  onLanguageChange,
  onDefaultTrackChange,
  onReviewAttempt,
  onResetProgress,
}: ProfileViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalAttempts = progress.attempts.length;
  const totalAnswered = progress.attempts.reduce(
    (sum, a) => sum + a.correctCount + a.wrongCount,
    0
  );
  const totalCorrect = progress.attempts.reduce((sum, a) => sum + a.correctCount, 0);
  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const totalChapters = BOOKS.reduce((sum, b) => sum + b.chapters.length, 0);

  const bookmarkedItems = progress.bookmarkedQuestionIds
    .map((id) => ALL_QUESTIONS_MAP[id])
    .filter(Boolean);

  return (
    <div className="flex-1 bg-surface-paper pb-24 lg:pb-12">
      <div className="graph-paper-bg border-b border-outline">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.6px] text-on-surface-variant uppercase">
              PERSONAL STUDY DESK
            </span>
            <h1 className="font-display text-[28px] leading-[34px] lg:text-[34px] lg:leading-[40px] font-medium text-on-surface">
              Your Preparation Profile
            </h1>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-secondary-container text-on-secondary-container px-4 py-2 text-[14px] font-bold tabular-nums">
            <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>{progress.streakDays}-day streak</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-8">
        {/* Metrics Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Tests Completed', value: String(totalAttempts), sub: 'Saved locally' },
            {
              label: 'Avg. Accuracy',
              value: totalAnswered > 0 ? `${overallAccuracy}%` : '—',
              sub: totalAnswered > 0 ? `${totalCorrect}/${totalAnswered} correct` : 'No attempts yet',
            },
            {
              label: 'Chapters Read',
              value: `${progress.completedChapterIds.length}/${totalChapters}`,
              sub: `${progress.savedOfflineBookIds.length} books offline`,
            },
            {
              label: 'Bookmarks',
              value: String(bookmarkedItems.length),
              sub: 'Saved questions',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-surface-card border border-outline p-4 flex flex-col gap-1"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.5px] text-on-surface-variant">
                {stat.label}
              </span>
              <span className="font-headline text-[28px] leading-[32px] font-semibold text-on-surface tabular-nums">
                {stat.value}
              </span>
              <span className="text-[12px] text-on-surface-variant tabular-nums">{stat.sub}</span>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Bookmarked Questions */}
          <section className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[20px] font-semibold text-on-surface">
                Bookmarked Questions
              </h2>
              <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
                {bookmarkedItems.length} SAVED
              </span>
            </div>

            {bookmarkedItems.length === 0 ? (
              <div className="rounded-xl bg-surface-card border border-outline p-6 text-[14px] text-on-surface-variant">
                Tap the bookmark icon during any quiz to save tricky questions here for quick revision.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {bookmarkedItems.map(({ question, mockTitle }) => {
                  const content = progress.preferredLanguage === 'hi' ? question.hi : question.en;
                  const correctIdx = ['A', 'B', 'C', 'D'].indexOf(question.correctOption);
                  return (
                    <article
                      key={question.id}
                      className="rounded-xl bg-surface-card border border-outline p-4 flex flex-col gap-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.5px] text-secondary">
                            {question.tag} · {mockTitle}
                          </span>
                          <p className="text-[14px] leading-[21px] text-on-surface font-bold mt-1">
                            {content.intro}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(question.id)}
                          aria-label="Remove bookmark"
                          className="shrink-0 w-8 h-8 rounded-full border border-outline bg-surface flex items-center justify-center text-primary hover:border-outline-strong"
                        >
                          <Bookmark className="w-4 h-4 fill-current" />
                        </button>
                      </div>

                      {content.statements && (
                        <ol className="list-decimal pl-5 text-[13px] leading-[20px] text-on-surface-variant flex flex-col gap-1">
                          {content.statements.map((stmt, i) => (
                            <li key={i}>{stmt}</li>
                          ))}
                        </ol>
                      )}

                      <div className="rounded-lg bg-surface-paper border border-outline/70 p-3 text-[13px] leading-[19px]">
                        <span className="font-mono text-[11px] font-medium text-success uppercase">
                          Correct: Option {question.correctOption} ({content.options[correctIdx]})
                        </span>
                        <p className="text-on-surface mt-1">{content.explanation}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Preferences & Recent History */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <section className="rounded-xl bg-surface-card border border-outline p-5 flex flex-col gap-4">
              <h2 className="font-headline text-[20px] font-semibold text-on-surface">
                Study Preferences
              </h2>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-on-surface">
                  <Languages className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Default Quiz Language</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onLanguageChange('en')}
                    className={`rounded-lg py-2 px-3 text-[13px] font-bold border transition-colors ${
                      progress.preferredLanguage === 'en'
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface border-outline text-on-surface hover:border-outline-strong'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onLanguageChange('hi')}
                    className={`rounded-lg py-2 px-3 text-[13px] font-bold border transition-colors ${
                      progress.preferredLanguage === 'hi'
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface border-outline text-on-surface hover:border-outline-strong'
                    }`}
                  >
                    हिंदी (Hindi)
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[13px] font-bold text-on-surface">Default Exam Track</span>
                <div className="flex flex-wrap gap-1.5">
                  {EXAM_TRACKS.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => onDefaultTrackChange(track.id)}
                      className={`rounded-full px-3 py-1 text-[12px] font-bold border transition-colors ${
                        progress.defaultTrack === track.id
                          ? 'bg-primary-container border-outline-strong text-on-primary-container'
                          : 'bg-surface border-outline text-on-surface-variant hover:border-outline-strong'
                      }`}
                    >
                      {track.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-outline/60">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold text-error hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset local study progress
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-2 bg-secondary-container/40 border border-outline rounded-lg p-2.5">
                    <span className="text-[12px] text-on-surface font-bold">Clear all history?</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="text-[12px] font-bold text-on-surface-variant hover:text-on-surface"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onResetProgress();
                          setConfirmReset(false);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-error text-on-error px-3 py-1 text-[12px] font-bold"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        Reset
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Recent Attempts */}
            <section className="flex flex-col gap-3">
              <h2 className="font-headline text-[20px] font-semibold text-on-surface">
                Past Attempts
              </h2>
              {progress.attempts.length === 0 ? (
                <div className="rounded-xl bg-surface-card border border-outline p-5 text-[14px] text-on-surface-variant">
                  Finish a mock test to unlock performance tracking and solution reviews.
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {progress.attempts.slice(0, 8).map((attempt) => (
                    <button
                      key={attempt.id}
                      type="button"
                      onClick={() => onReviewAttempt(attempt)}
                      className="w-full text-left rounded-lg bg-surface-card border border-outline p-4 hover:border-outline-strong transition-colors flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-bold text-on-surface truncate">
                          {attempt.mockTitle}
                        </span>
                        <span className="font-mono text-[13px] font-medium text-primary tabular-nums shrink-0">
                          {attempt.score.toFixed(1)}/{attempt.maxScore.toFixed(0)}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                        {attempt.correctCount} correct · {attempt.wrongCount} wrong · {attempt.accuracyPercent}% accuracy
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
