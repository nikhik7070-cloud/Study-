import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Grid,
  Languages,
  Send,
  X,
} from 'lucide-react';
import type { Language, MockTest, OptionKey, TestAttempt } from '../types';

interface LiveQuizViewProps {
  mock: MockTest;
  initialLanguage: Language;
  bookmarkedQuestionIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onExit: () => void;
  onSubmitAttempt: (attempt: TestAttempt) => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

function formatTimer(totalSec: number) {
  const safe = Math.max(0, totalSec);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(
    2,
    '0'
  )}`;
}

export function LiveQuizView({
  mock,
  initialLanguage,
  bookmarkedQuestionIds,
  onToggleBookmark,
  onExit,
  onSubmitAttempt,
}: LiveQuizViewProps) {
  const totalQuestions = mock.questions.length;
  const totalDurationSec = mock.durationMins * 60;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [markedIds, setMarkedIds] = useState<string[]>([]);
  const [visitedIds, setVisitedIds] = useState<string[]>([mock.questions[0]?.id ?? '']);
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [secondsLeft, setSecondsLeft] = useState(totalDurationSec);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const submittedRef = useRef(false);
  const question = mock.questions[currentIndex];
  const content = language === 'hi' ? question.hi : question.en;
  const selectedOption = answers[question.id] ?? null;
  const isMarked = markedIds.includes(question.id);
  const isBookmarked = bookmarkedQuestionIds.includes(question.id);

  const handleFinalize = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    for (const q of mock.questions) {
      const picked = answers[q.id];
      if (!picked) {
        unansweredCount += 1;
      } else if (picked === q.correctOption) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }

    const rawScore = correctCount * mock.positiveMarks - wrongCount * mock.negativeMarks;
    const maxScore = totalQuestions * mock.positiveMarks;
    const attempted = correctCount + wrongCount;
    const accuracyPercent = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;
    const timeTakenSec = Math.max(1, totalDurationSec - secondsLeft);

    const attempt: TestAttempt = {
      id: `${mock.id}-${Date.now()}`,
      mockId: mock.id,
      mockTitle: mock.title,
      trackLabel: mock.trackLabel,
      completedAt: new Date().toISOString(),
      score: Math.round(rawScore * 100) / 100,
      maxScore: Math.round(maxScore * 100) / 100,
      correctCount,
      wrongCount,
      unansweredCount,
      totalQuestions,
      accuracyPercent,
      timeTakenSec,
      answers,
      markedForReview: markedIds,
    };

    onSubmitAttempt(attempt);
  }, [answers, markedIds, mock, onSubmitAttempt, secondsLeft, totalDurationSec, totalQuestions]);

  // Countdown timer
  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Auto-submit on timer expiration
  useEffect(() => {
    if (secondsLeft === 0 && !submittedRef.current) {
      handleFinalize();
    }
  }, [secondsLeft, handleFinalize]);

  const goToQuestion = (idx: number) => {
    const clamped = Math.max(0, Math.min(totalQuestions - 1, idx));
    setCurrentIndex(clamped);
    const targetId = mock.questions[clamped].id;
    setVisitedIds((prev) => (prev.includes(targetId) ? prev : [...prev, targetId]));
    setPaletteOpen(false);
  };

  const handleSelectOption = (opt: OptionKey) => {
    setAnswers((prev) => ({ ...prev, [question.id]: opt }));
  };

  const handleClearSelection = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });
  };

  const handleToggleMarkReview = () => {
    setMarkedIds((prev) =>
      prev.includes(question.id)
        ? prev.filter((id) => id !== question.id)
        : [...prev, question.id]
    );
  };

  const answeredCount = Object.keys(answers).length;
  const markedCount = markedIds.length;
  const unvisitedCount = totalQuestions - visitedIds.length;
  const progressPct = ((currentIndex + 1) / totalQuestions) * 100;
  const isLowTime = secondsLeft <= 60;

  const PaletteContent = (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <span className="w-3 h-3 rounded-sm bg-primary inline-block" aria-hidden="true" />
          Answered ({answeredCount})
        </span>
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <span className="w-3 h-3 rounded-sm bg-secondary inline-block" aria-hidden="true" />
          Marked ({markedCount})
        </span>
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <span
            className="w-3 h-3 rounded-sm bg-surface border border-outline inline-block"
            aria-hidden="true"
          />
          Unvisited ({unvisitedCount})
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {mock.questions.map((q, idx) => {
          const isCurr = idx === currentIndex;
          const isAns = Boolean(answers[q.id]);
          const isMk = markedIds.includes(q.id);

          let cellClass = 'bg-surface border border-outline text-on-surface hover:border-outline-strong';
          if (isCurr) {
            cellClass = 'bg-primary-container text-on-primary-container border border-outline-strong ring-1 ring-primary';
          } else if (isMk) {
            cellClass = 'bg-secondary text-on-secondary border border-secondary';
          } else if (isAns) {
            cellClass = 'bg-primary text-on-primary border border-primary';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => goToQuestion(idx)}
              aria-label={`Go to question ${idx + 1}${isAns ? ', answered' : ''}${isMk ? ', marked for review' : ''}`}
              className={`h-10 rounded-lg font-mono text-[13px] font-medium tabular-nums transition-colors ${cellClass}`}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => {
          setPaletteOpen(false);
          setConfirmSubmit(true);
        }}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2.5 text-[14px] font-bold hover:opacity-90 mt-1"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>Submit Test</span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col graph-paper-bg relative">
      {/* Focused Distraction-Free Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setConfirmExit(true)}
              aria-label="Exit quiz to Home Hub"
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="w-[18px] h-[18px]" />
            </button>
            <div className="flex flex-col min-w-0">
              <span className="text-[13px] lg:text-[15px] leading-[18px] font-bold text-on-surface truncate">
                {mock.shortTitle}
              </span>
              <span className="font-mono text-[11px] lg:text-[12px] leading-[14px] text-on-surface-variant truncate">
                {mock.trackLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`font-mono text-[13px] leading-[18px] font-medium px-2.5 py-1 rounded-full tabular-nums ${
                isLowTime
                  ? 'bg-error text-on-error'
                  : 'bg-secondary-container text-on-secondary-container'
              }`}
            >
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open question palette"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Grid className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-4 py-1.5 text-[13px] font-bold hover:opacity-90 whitespace-nowrap"
            >
              Submit Test
            </button>
          </div>
        </div>
      </header>

      {/* Progress & Bilingual Controls Strip */}
      <div className="bg-surface-paper border-b border-outline">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 font-mono text-[12px] leading-[14px] tabular-nums">
            <span className="text-on-surface font-medium">
              Q {String(currentIndex + 1).padStart(2, '0')} / {String(totalQuestions).padStart(2, '0')}
            </span>
            <span className="text-on-surface-variant">
              +{mock.positiveMarks.toFixed(1)} / -{mock.negativeMarks}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))}
              className="inline-flex items-center gap-1.5 rounded-full bg-surface-card border border-outline px-3 py-1 font-mono text-[12px] text-on-surface transition-colors duration-100 hover:border-outline-strong whitespace-nowrap"
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(question.id)}
              aria-label="Bookmark question"
              aria-pressed={isBookmarked}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors ${
                isBookmarked
                  ? 'bg-primary-container border-outline-strong text-primary'
                  : 'bg-surface-card border-outline text-on-surface-variant hover:text-primary hover:border-outline-strong'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Thin Progress Track */}
      <div className="w-full h-1 bg-outline">
        <div
          className="h-1 bg-primary transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Question & Options Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8 pb-28 lg:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Question Stem */}
          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[12px] leading-[14px] tracking-[0.5px] text-on-secondary-container bg-secondary-container px-2.5 py-1 rounded-sm uppercase">
                {question.tag}
              </span>
              {isMarked && (
                <span className="rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-0.5 text-[12px] font-bold">
                  Marked for Review
                </span>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-[16px] lg:text-[18px] leading-[25px] lg:leading-[28px] text-on-surface">
                {content.intro}
              </p>

              {content.statements && (
                <ol className="flex flex-col gap-2 pl-5 list-decimal text-[15px] leading-[23px] text-on-surface bg-surface-card/70 border border-outline rounded-lg py-3 pr-4">
                  {content.statements.map((stmt, i) => (
                    <li key={i}>{stmt}</li>
                  ))}
                </ol>
              )}

              {content.ask && (
                <p className="text-[16px] leading-[23px] font-bold text-on-surface">
                  {content.ask}
                </p>
              )}
            </div>
          </section>

          {/* Answer Options (A / B / C / D) */}
          <section aria-label="Answer options" className="flex flex-col gap-2.5">
            {OPTION_KEYS.map((key, idx) => {
              const isSelected = selectedOption === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectOption(key)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded-lg border p-4 flex items-center gap-3.5 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary-container border-outline-strong'
                      : 'bg-surface-card border-outline hover:border-outline-strong'
                  }`}
                >
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[13px] font-medium transition-colors ${
                      isSelected
                        ? 'bg-primary text-on-primary border-outline-strong'
                        : 'bg-surface text-on-surface border-outline'
                    }`}
                  >
                    {key}
                  </span>
                  <span className="text-[15px] leading-[22px] text-on-surface">
                    {content.options[idx]}
                  </span>
                </button>
              );
            })}
          </section>

          {/* Clear Response Utility */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleClearSelection}
              disabled={!selectedOption}
              className={`text-[12px] font-bold transition-colors ${
                selectedOption
                  ? 'text-on-surface-variant hover:text-on-surface'
                  : 'text-on-surface-variant/45 cursor-not-allowed'
              }`}
            >
              Clear selection
            </button>
            <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
              Avg time: {question.avgTimeSec}s
            </span>
          </div>

          {/* Desktop Action Controls inline */}
          <div className="hidden lg:flex items-center justify-between gap-3 pt-4 border-t border-outline">
            <button
              type="button"
              onClick={() => goToQuestion(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-full bg-surface-card text-on-surface border border-outline px-4 py-2.5 text-[13px] font-bold hover:border-outline-strong disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleToggleMarkReview}
                className={`inline-flex items-center justify-center rounded-full border px-5 py-2.5 text-[13px] font-bold transition-colors ${
                  isMarked
                    ? 'bg-secondary-container border-secondary text-on-secondary-container'
                    : 'bg-surface-card border-outline-strong text-primary hover:bg-primary-container'
                }`}
              >
                {isMarked ? 'Unmark Review' : 'Mark for Review'}
              </button>

              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() => goToQuestion(currentIndex + 1)}
                  className="inline-flex items-center gap-1 rounded-full bg-primary text-on-primary px-6 py-2.5 text-[13px] font-bold hover:opacity-90"
                >
                  <span>Save &amp; Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-6 py-2.5 text-[13px] font-bold hover:opacity-90"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Finish &amp; Submit</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Docked Question Palette */}
        <aside className="hidden lg:flex lg:col-span-4 flex-col gap-4 rounded-xl bg-surface-card border border-outline p-5 sticky top-24">
          <div className="border-b border-outline pb-3 flex items-baseline justify-between">
            <h2 className="font-headline text-[20px] font-semibold text-on-surface">
              Question Palette
            </h2>
            <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
              {answeredCount}/{totalQuestions} done
            </span>
          </div>
          {PaletteContent}
        </aside>
      </main>

      {/* Fixed Bottom Quiz Action Dock (Mobile) */}
      <footer className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-card border-t border-outline px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => goToQuestion(currentIndex - 1)}
            disabled={currentIndex === 0}
            aria-label="Previous question"
            className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline transition-colors duration-100 hover:border-outline-strong disabled:opacity-40"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleToggleMarkReview}
            className={`flex-1 inline-flex items-center justify-center rounded-full border px-3 py-2.5 text-[12px] font-bold transition-colors whitespace-nowrap ${
              isMarked
                ? 'bg-secondary-container border-secondary text-on-secondary-container'
                : 'bg-surface-card text-primary border-outline-strong hover:bg-primary-container'
            }`}
          >
            {isMarked ? 'Unmark Review' : 'Mark for Review'}
          </button>

          {currentIndex < totalQuestions - 1 ? (
            <button
              type="button"
              onClick={() => goToQuestion(currentIndex + 1)}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-primary text-on-primary px-3 py-2.5 text-[12px] font-bold transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              <span>Save &amp; Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-primary text-on-primary px-3 py-2.5 text-[12px] font-bold transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              <span>Submit Test</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </footer>

      {/* Mobile Question Palette Drawer */}
      {paletteOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-on-surface/40 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Question Palette"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="bg-surface-card border-t border-outline rounded-t-2xl p-5 flex flex-col gap-4 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline pb-3">
              <h2 className="font-headline text-[20px] font-semibold text-on-surface">
                Question Palette
              </h2>
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Close question palette"
                className="w-8 h-8 rounded-full border border-outline flex items-center justify-center text-on-surface"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {PaletteContent}
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmSubmit && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
          onClick={() => setConfirmSubmit(false)}
        >
          <div
            className="w-full max-w-sm rounded-xl bg-surface-card border border-outline p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h2
                id="submit-modal-title"
                className="font-headline text-[22px] font-semibold text-on-surface"
              >
                Submit mock test?
              </h2>
              <p className="text-[14px] text-on-surface-variant mt-1">
                You have answered <strong className="text-on-surface tabular-nums">{answeredCount}</strong> of{' '}
                <strong className="text-on-surface tabular-nums">{totalQuestions}</strong> questions
                {markedCount > 0 ? ` (${markedCount} marked for review)` : ''}.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="rounded-full border border-outline bg-surface px-4 py-2 text-[13px] font-bold text-on-surface hover:border-outline-strong"
              >
                Continue Test
              </button>
              <button
                type="button"
                onClick={handleFinalize}
                className="rounded-full bg-primary text-on-primary px-5 py-2 text-[13px] font-bold hover:opacity-90"
              >
                Submit Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {confirmExit && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-modal-title"
          onClick={() => setConfirmExit(false)}
        >
          <div
            className="w-full max-w-sm rounded-xl bg-surface-card border border-outline p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h2
                id="exit-modal-title"
                className="font-headline text-[22px] font-semibold text-on-surface"
              >
                Exit current session?
              </h2>
              <p className="text-[14px] text-on-surface-variant mt-1">
                Your answers in this active attempt will not be saved until you submit the test.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="rounded-full border border-outline bg-surface px-4 py-2 text-[13px] font-bold text-on-surface hover:border-outline-strong"
              >
                Stay in Quiz
              </button>
              <button
                type="button"
                onClick={onExit}
                className="rounded-full bg-error text-on-error px-5 py-2 text-[13px] font-bold hover:opacity-90"
              >
                Exit Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
