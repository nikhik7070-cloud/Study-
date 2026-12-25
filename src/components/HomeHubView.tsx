import { ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import { BOOKS } from '../data/books';
import { DAILY_POLITY_MOCK, EXAM_TRACKS, MOCK_TESTS } from '../data/exams';
import type { Book, ExamTrackId, MockTest, TestAttempt } from '../types';

interface HomeHubViewProps {
  selectedTrack: ExamTrackId;
  onSelectTrack: (track: ExamTrackId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onStartMock: (mock: MockTest) => void;
  onOpenBook: (book: Book) => void;
  onViewAllBooks: () => void;
  completedChapterIds: string[];
  attempts: TestAttempt[];
}

function getTodayLabel() {
  const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  return `${days[new Date().getDay()]} · STUDY DESK`;
}

export function HomeHubView({
  selectedTrack,
  onSelectTrack,
  searchQuery,
  onSearchChange,
  onStartMock,
  onOpenBook,
  onViewAllBooks,
  completedChapterIds,
  attempts,
}: HomeHubViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMocks = MOCK_TESTS.filter((mock) => {
    const matchesTrack = selectedTrack === 'all' || mock.track === selectedTrack;
    const matchesQuery =
      !normalizedQuery ||
      mock.title.toLowerCase().includes(normalizedQuery) ||
      mock.trackLabel.toLowerCase().includes(normalizedQuery) ||
      mock.description.toLowerCase().includes(normalizedQuery);
    return matchesTrack && matchesQuery;
  });

  const filteredBooks = BOOKS.filter((book) => {
    const matchesTrack = selectedTrack === 'all' || book.track === selectedTrack;
    const matchesQuery =
      !normalizedQuery ||
      book.title.toLowerCase().includes(normalizedQuery) ||
      book.author.toLowerCase().includes(normalizedQuery) ||
      book.trackLabel.toLowerCase().includes(normalizedQuery);
    return matchesTrack && matchesQuery;
  });

  const bestScoreForMock = (mockId: string) => {
    const matching = attempts.filter((a) => a.mockId === mockId);
    if (!matching.length) return null;
    return matching.reduce((best, curr) => (curr.score > best.score ? curr : best), matching[0]);
  };

  const dailyBest = bestScoreForMock(DAILY_POLITY_MOCK.id);

  return (
    <div className="flex flex-col flex-1">
      {/* Upper Graph-Paper Band: Hero + Daily Live Mock Banner */}
      <section className="graph-paper-bg border-b border-outline">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-6 pb-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left Hero, Search & Exam Track Filter Pills */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-4 lg:gap-5 border-b border-outline lg:border-b-0 pb-6 lg:pb-0">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[12px] leading-[14px] tracking-[0.6px] text-on-surface-variant uppercase">
                {getTodayLabel()}
              </span>
              <h1 className="font-display text-[28px] leading-[34px] tracking-[-0.3px] lg:text-[42px] lg:leading-[48px] lg:tracking-[-0.5px] font-medium text-on-surface text-balance">
                Master every{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10">All-India</span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-2.5 text-secondary pointer-events-none"
                    viewBox="0 0 120 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 8.5C32 3.5 88 2.5 118 7.5"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                exam, one session at a time.
              </h1>
            </div>

            {/* Search-first bar */}
            <label className="relative flex items-center w-full max-w-xl">
              <Search
                className="w-[18px] h-[18px] text-on-surface-variant absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search UPSC, SSC, JEE, NEET, or NCERT books"
                aria-label="Search exams, quizzes, and books"
                className="w-full rounded-full bg-surface-card border border-outline pl-10 pr-10 py-2.5 text-[14px] leading-[21px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-outline-strong focus:ring-1 focus:ring-primary"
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

            {/* Exam Track Filter Tabs */}
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
              role="tablist"
              aria-label="Exam tracks"
            >
              {EXAM_TRACKS.map((track) => {
                const isActive = selectedTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectTrack(track.id)}
                    className={`shrink-0 inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[12px] leading-[16px] font-bold tracking-[0.3px] whitespace-nowrap transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'bg-primary text-on-primary border border-primary'
                        : 'bg-surface-card text-on-surface border border-outline hover:border-outline-strong'
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Daily Live All-India Mock Banner */}
          <div className="lg:col-span-5 flex">
            <article className="w-full rounded-xl bg-surface-card border border-outline-strong p-5 lg:p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] leading-[14px] tracking-[0.6px] text-secondary uppercase">
                    ALL-INDIA LIVE MOCK
                  </span>
                  <span className="font-mono text-[12px] leading-[14px] text-on-surface-variant tabular-nums">
                    EN / हिंदी
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-[21px] leading-[27px] lg:text-[24px] lg:leading-[30px] font-semibold text-on-surface">
                    {DAILY_POLITY_MOCK.title}
                  </h2>
                  <p className="font-mono text-[12px] leading-[16px] text-on-surface-variant tabular-nums">
                    {DAILY_POLITY_MOCK.totalQuestionsMeta} Qs · {DAILY_POLITY_MOCK.durationMins} mins · +{DAILY_POLITY_MOCK.positiveMarks} / -{DAILY_POLITY_MOCK.negativeMarks}
                  </p>
                </div>
                <p className="text-[14px] leading-[21px] text-on-surface">
                  {DAILY_POLITY_MOCK.description}
                </p>
                {dailyBest && (
                  <div className="flex items-center gap-1.5 text-[12px] font-mono text-success tabular-nums">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Best attempt: {dailyBest.score.toFixed(2)} / {dailyBest.maxScore.toFixed(1)} ({dailyBest.accuracyPercent}% accuracy)
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onStartMock(DAILY_POLITY_MOCK)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 text-[14px] leading-[18px] font-bold tracking-[0.2px] transition-opacity duration-100 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>{dailyBest ? 'Retake Daily Quiz' : 'Start Daily Quiz'}</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Warm Paper Lower Band: Books & Exam Mock Tests */}
      <div className="bg-surface-paper flex-1 pb-24 lg:pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Categorized NCERT & Reference Books Shelf */}
          <section className="py-6 lg:py-9 border-b border-outline flex flex-col gap-4">
            <div className="px-4 lg:px-8 flex items-baseline justify-between gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] lg:text-[24px] lg:leading-[30px] font-semibold text-on-surface">
                NCERT &amp; Books
              </h2>
              <button
                type="button"
                onClick={onViewAllBooks}
                className="shrink-0 text-[12px] lg:text-[13px] font-bold text-primary hover:underline whitespace-nowrap"
              >
                All {BOOKS.length} books
              </button>
            </div>

            {filteredBooks.length === 0 ? (
              <div className="px-4 lg:px-8">
                <div className="rounded-xl bg-surface-card border border-outline p-5 text-[14px] text-on-surface-variant flex items-center justify-between gap-4">
                  <span>No books match your current filter or search.</span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTrack('all');
                      onSearchChange('');
                    }}
                    className="text-[13px] font-bold text-primary hover:underline whitespace-nowrap"
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex lg:grid lg:grid-cols-5 items-stretch gap-4 overflow-x-auto lg:overflow-visible no-scrollbar px-4 lg:px-8">
                {filteredBooks.map((book) => {
                  const doneCount = book.chapters.filter((ch) =>
                    completedChapterIds.includes(ch.id)
                  ).length;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => onOpenBook(book)}
                      className="shrink-0 lg:shrink w-48 lg:w-auto text-left rounded-xl bg-surface-card border border-outline p-2.5 flex flex-col gap-2.5 transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary group"
                    >
                      <div className="w-full h-36 lg:h-32 rounded-sm overflow-hidden border border-outline bg-surface-container">
                        <img
                          src={book.coverImage}
                          alt={book.coverAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 flex-1 justify-between px-0.5 pb-0.5">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-mono text-[11px] leading-[14px] tracking-[0.5px] text-secondary uppercase">
                            {book.trackLabel}
                          </span>
                          <h3 className="text-[15px] leading-[20px] font-bold text-on-surface">
                            {book.title}
                          </h3>
                          <p className="text-[12px] leading-[17px] text-on-surface-variant">
                            {book.author}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] leading-[14px] text-on-surface-variant tabular-nums">
                          {doneCount > 0
                            ? `${doneCount}/${book.chapters.length} read`
                            : book.meta}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Mock Tests & PYQ Bank */}
          <section className="px-4 lg:px-8 py-6 lg:py-9 flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] lg:text-[24px] lg:leading-[30px] font-semibold text-on-surface">
                Exam Mock Tests &amp; PYQs
              </h2>
              <span className="font-mono text-[12px] leading-[14px] text-on-surface-variant tabular-nums uppercase">
                {filteredMocks.length} READY
              </span>
            </div>

            {filteredMocks.length === 0 ? (
              <div className="rounded-xl bg-surface-card border border-outline p-6 text-center flex flex-col items-center gap-2">
                <p className="text-[14px] text-on-surface-variant">
                  No mock tests found for this track or search query.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTrack('all');
                    onSearchChange('');
                  }}
                  className="text-[13px] font-bold text-primary hover:underline"
                >
                  Show all mock tests
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {filteredMocks.map((mock) => {
                  const best = bestScoreForMock(mock.id);
                  return (
                    <button
                      key={mock.id}
                      type="button"
                      onClick={() => onStartMock(mock)}
                      className="w-full text-left rounded-lg bg-surface-card border border-outline p-4 flex flex-col gap-2 transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary group"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[16px] leading-[22px] font-bold text-on-surface group-hover:text-primary transition-colors">
                          {mock.title}
                        </h3>
                        <ArrowRight
                          className="w-[18px] h-[18px] text-on-surface-variant group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-mono text-[12px] leading-[16px] text-on-surface-variant tabular-nums">
                        {mock.totalQuestionsMeta} Qs · {mock.durationMins} mins · +{mock.positiveMarks} / -{mock.negativeMarks} · {mock.bilingual ? 'Bilingual' : 'EN'}
                      </p>
                      {best && (
                        <span className="text-[12px] font-mono text-success tabular-nums">
                          Completed · Best {best.score.toFixed(2)}/{best.maxScore.toFixed(1)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
