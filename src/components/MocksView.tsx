import { ArrowRight, CheckCircle2, Clock, RotateCcw, Search, X } from 'lucide-react';
import { ALL_MOCK_TESTS, EXAM_TRACKS } from '../data/exams';
import type { ExamTrackId, MockTest, TestAttempt } from '../types';

interface MocksViewProps {
  selectedTrack: ExamTrackId;
  onSelectTrack: (track: ExamTrackId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onStartMock: (mock: MockTest) => void;
  attempts: TestAttempt[];
  onReviewAttempt: (attempt: TestAttempt) => void;
}

export function MocksView({
  selectedTrack,
  onSelectTrack,
  searchQuery,
  onSearchChange,
  onStartMock,
  attempts,
  onReviewAttempt,
}: MocksViewProps) {
  const q = searchQuery.trim().toLowerCase();

  const filtered = ALL_MOCK_TESTS.filter((mock) => {
    const trackMatch = selectedTrack === 'all' || mock.track === selectedTrack;
    const queryMatch =
      !q ||
      mock.title.toLowerCase().includes(q) ||
      mock.description.toLowerCase().includes(q) ||
      mock.trackLabel.toLowerCase().includes(q);
    return trackMatch && queryMatch;
  });

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${String(s).padStart(2, '0')}s`;
  };

  return (
    <div className="flex-1 bg-surface-paper pb-24 lg:pb-12">
      <div className="graph-paper-bg border-b border-outline">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.6px] text-on-surface-variant uppercase">
              TEST SERIES &amp; PYQ BANK
            </span>
            <h1 className="font-display text-[28px] leading-[34px] lg:text-[34px] lg:leading-[40px] font-medium text-on-surface">
              Mock Tests &amp; Previous Papers
            </h1>
            <p className="text-[14px] text-on-surface-variant max-w-2xl">
              Full bilingual sessions with official marking schemes, timed question palettes, and instant explanations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label className="relative flex items-center w-full sm:max-w-md">
              <Search
                className="w-[18px] h-[18px] text-on-surface-variant absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter mocks by exam or subject"
                aria-label="Filter mock tests"
                className="w-full rounded-full bg-surface-card border border-outline pl-10 pr-10 py-2 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-outline-strong focus:ring-1 focus:ring-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 text-on-surface-variant hover:text-on-surface p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </label>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              {EXAM_TRACKS.map((track) => {
                const isActive = selectedTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(track.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-bold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-primary text-on-primary border border-primary'
                        : 'bg-surface-card text-on-surface border border-outline hover:border-outline-strong'
                    }`}
                  >
                    {track.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Available Tests */}
        <section className="lg:col-span-8 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline text-[20px] font-semibold text-on-surface">
              Available Papers
            </h2>
            <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
              {filtered.length} TESTS
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl bg-surface-card border border-outline p-8 text-center">
              <p className="text-[14px] text-on-surface-variant mb-3">
                No tests match this filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectTrack('all');
                  onSearchChange('');
                }}
                className="text-[13px] font-bold text-primary hover:underline"
              >
                Show all tests
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filtered.map((mock) => {
                const mockAttempts = attempts.filter((a) => a.mockId === mock.id);
                const best = mockAttempts.length
                  ? mockAttempts.reduce((b, c) => (c.score > b.score ? c : b), mockAttempts[0])
                  : null;
                return (
                  <article
                    key={mock.id}
                    className={`rounded-xl bg-surface-card border p-5 flex flex-col gap-3 ${
                      mock.isDaily ? 'border-outline-strong' : 'border-outline'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[12px] tracking-[0.5px] text-secondary uppercase">
                        {mock.isDaily ? 'DAILY LIVE MOCK · ' : ''}
                        {mock.trackLabel}
                      </span>
                      <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
                        {mock.bilingual ? 'EN / हिंदी' : 'EN'}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
                        {mock.title}
                      </h3>
                      <p className="text-[14px] leading-[21px] text-on-surface-variant">
                        {mock.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline/60">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] text-on-surface-variant tabular-nums">
                        <span>{mock.totalQuestionsMeta} Qs</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {mock.durationMins} mins
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          +{mock.positiveMarks} / -{mock.negativeMarks}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {best && (
                          <button
                            type="button"
                            onClick={() => onReviewAttempt(best)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-surface px-3.5 py-2 text-[12px] font-bold text-on-surface hover:border-outline-strong whitespace-nowrap"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                            <span>Best {best.score.toFixed(1)}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onStartMock(mock)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-4 py-2 text-[13px] font-bold hover:opacity-90 whitespace-nowrap"
                        >
                          {best ? (
                            <>
                              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Retake</span>
                            </>
                          ) : (
                            <>
                              <span>Start Test</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Recent Attempts Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-3">
          <h2 className="font-headline text-[20px] font-semibold text-on-surface">
            Recent Attempts
          </h2>
          {attempts.length === 0 ? (
            <div className="rounded-xl bg-surface-card border border-outline p-5 text-[14px] text-on-surface-variant leading-relaxed">
              Your completed mock test scorecards and accuracy logs will appear here once you finish a session.
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {attempts.slice(0, 6).map((attempt) => (
                <button
                  key={attempt.id}
                  type="button"
                  onClick={() => onReviewAttempt(attempt)}
                  className="w-full text-left rounded-lg bg-surface-card border border-outline p-4 hover:border-outline-strong transition-colors flex flex-col gap-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[14px] font-bold text-on-surface leading-snug">
                      {attempt.mockTitle}
                    </span>
                    <span className="font-mono text-[13px] font-medium text-primary tabular-nums shrink-0">
                      {attempt.score.toFixed(1)}/{attempt.maxScore.toFixed(0)}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                    {attempt.accuracyPercent}% accuracy · {formatTime(attempt.timeTakenSec)} · View review
                  </div>
                </button>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
