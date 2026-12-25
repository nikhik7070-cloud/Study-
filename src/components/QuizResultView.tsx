import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Languages,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ALL_MOCK_TESTS } from '../data/exams';
import type { Language, MockTest, OptionKey, TestAttempt } from '../types';

interface QuizResultViewProps {
  attempt: TestAttempt;
  initialLanguage: Language;
  bookmarkedQuestionIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onRetakeMock: (mock: MockTest) => void;
  onBackHome: () => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

function formatDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export function QuizResultView({
  attempt,
  initialLanguage,
  bookmarkedQuestionIds,
  onToggleBookmark,
  onRetakeMock,
  onBackHome,
}: QuizResultViewProps) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [filter, setFilter] = useState<'all' | 'wrong' | 'unanswered' | 'correct'>('all');

  const mock = ALL_MOCK_TESTS.find((m) => m.id === attempt.mockId);

  const visibleQuestions = mock
    ? mock.questions.filter((q) => {
        const picked = attempt.answers[q.id];
        if (filter === 'correct') return picked === q.correctOption;
        if (filter === 'wrong') return Boolean(picked && picked !== q.correctOption);
        if (filter === 'unanswered') return !picked;
        return true;
      })
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-surface-paper pb-16">
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to Study Desk"
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline bg-surface-card text-on-surface hover:border-outline-strong"
            >
              <ArrowLeft className="w-[18px] h-[18px]" />
            </button>
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-on-surface truncate">
                {attempt.mockTitle}
              </div>
              <div className="font-mono text-[11px] text-on-surface-variant">
                Scorecard &amp; Detailed Solutions
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))}
            className="inline-flex items-center gap-1.5 rounded-full bg-surface-card border border-outline px-3 py-1.5 font-mono text-[12px] text-on-surface hover:border-outline-strong whitespace-nowrap"
          >
            <Languages className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-6">
        {/* Scorecard Summary */}
        <section className="rounded-xl bg-surface-card border border-outline-strong p-5 lg:p-7 flex flex-col gap-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="font-mono text-[12px] uppercase tracking-[0.6px] text-secondary">
                {attempt.trackLabel} · SESSION COMPLETE
              </span>
              <h1 className="font-headline text-[30px] leading-[36px] lg:text-[36px] lg:leading-[42px] font-semibold text-on-surface tabular-nums mt-1">
                {attempt.score.toFixed(2)}{' '}
                <span className="text-[18px] font-normal text-on-surface-variant">
                  / {attempt.maxScore.toFixed(1)} marks
                </span>
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {mock && (
                <button
                  type="button"
                  onClick={() => onRetakeMock(mock)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-4 py-2 text-[13px] font-bold hover:opacity-90 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retake Test</span>
                </button>
              )}
              <button
                type="button"
                onClick={onBackHome}
                className="rounded-full border border-outline bg-surface px-4 py-2 text-[13px] font-bold text-on-surface hover:border-outline-strong whitespace-nowrap"
              >
                Study Desk
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-outline/60">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[11px] uppercase text-on-surface-variant">Accuracy</span>
              <span className="font-mono text-[20px] font-medium text-on-surface tabular-nums">
                {attempt.accuracyPercent}%
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[11px] uppercase text-on-surface-variant">Correct</span>
              <span className="font-mono text-[20px] font-medium text-success tabular-nums">
                {attempt.correctCount}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[11px] uppercase text-on-surface-variant">Wrong</span>
              <span className="font-mono text-[20px] font-medium text-error tabular-nums">
                {attempt.wrongCount}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[11px] uppercase text-on-surface-variant">Time Taken</span>
              <span className="font-mono text-[20px] font-medium text-on-surface tabular-nums">
                {formatDuration(attempt.timeTakenSec)}
              </span>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        {mock && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-headline text-[20px] font-semibold text-on-surface">
              Solution Review
            </h2>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {[
                { id: 'all', label: `All (${attempt.totalQuestions})` },
                { id: 'correct', label: `Correct (${attempt.correctCount})` },
                { id: 'wrong', label: `Wrong (${attempt.wrongCount})` },
                { id: 'unanswered', label: `Skipped (${attempt.unansweredCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as typeof filter)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-bold whitespace-nowrap transition-colors ${
                    filter === tab.id
                      ? 'bg-primary text-on-primary border border-primary'
                      : 'bg-surface-card text-on-surface border border-outline hover:border-outline-strong'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Question-by-Question Review */}
        {visibleQuestions.length === 0 ? (
          <div className="rounded-xl bg-surface-card border border-outline p-6 text-[14px] text-on-surface-variant text-center">
            No questions in this filter category.
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {visibleQuestions.map((q) => {
              const originalIndex = mock!.questions.findIndex((item) => item.id === q.id);
              const content = language === 'hi' ? q.hi : q.en;
              const picked = attempt.answers[q.id];
              const isCorrect = picked === q.correctOption;
              const isWrong = Boolean(picked && picked !== q.correctOption);
              const isBookmarked = bookmarkedQuestionIds.includes(q.id);

              return (
                <article
                  key={q.id}
                  className="rounded-xl bg-surface-card border border-outline p-5 flex flex-col gap-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
                        <span className="text-on-surface-variant tabular-nums">
                          Q {String(originalIndex + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-secondary">{q.tag}</span>
                        <span aria-hidden="true">·</span>
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-success">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Correct (+{mock!.positiveMarks})
                          </span>
                        ) : isWrong ? (
                          <span className="inline-flex items-center gap-1 text-error">
                            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            Wrong (-{mock!.negativeMarks})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-on-surface-variant">
                            <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            Unanswered (0)
                          </span>
                        )}
                      </div>

                      <p className="text-[15px] leading-[23px] font-bold text-on-surface">
                        {content.intro}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      aria-label="Bookmark question"
                      aria-pressed={isBookmarked}
                      className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                        isBookmarked
                          ? 'bg-primary-container border-outline-strong text-primary'
                          : 'bg-surface border-outline text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {content.statements && (
                    <ol className="list-decimal pl-5 text-[14px] leading-[21px] text-on-surface flex flex-col gap-1">
                      {content.statements.map((stmt, i) => (
                        <li key={i}>{stmt}</li>
                      ))}
                    </ol>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {OPTION_KEYS.map((key, idx) => {
                      const isAnsKey = key === q.correctOption;
                      const isUserPick = key === picked;

                      let boxClass = 'bg-surface-paper border-outline/80 text-on-surface';
                      if (isAnsKey) {
                        boxClass = 'bg-primary-container border-outline-strong text-on-primary-container';
                      } else if (isUserPick && !isAnsKey) {
                        boxClass = 'bg-secondary-container/70 border-error text-on-surface';
                      }

                      return (
                        <div
                          key={key}
                          className={`rounded-lg border px-3 py-2.5 flex items-center gap-2.5 text-[14px] ${boxClass}`}
                        >
                          <span className="font-mono text-[12px] font-medium shrink-0">
                            {key}.
                          </span>
                          <span className="flex-1">{content.options[idx]}</span>
                          {isAnsKey && (
                            <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-label="Correct option" />
                          )}
                          {isUserPick && !isAnsKey && (
                            <XCircle className="w-4 h-4 text-error shrink-0" aria-label="Your answer" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-lg bg-surface border border-outline/80 p-3.5 text-[13px] leading-[20px] text-on-surface">
                    <span className="font-mono text-[11px] uppercase tracking-[0.4px] text-primary font-medium block mb-1">
                      Explanation
                    </span>
                    {content.explanation}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
