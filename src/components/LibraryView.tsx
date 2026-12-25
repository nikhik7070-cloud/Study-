import { Check, CheckCircle2, Download, Search, X } from 'lucide-react';
import { BOOKS } from '../data/books';
import { EXAM_TRACKS } from '../data/exams';
import type { Book, ExamTrackId } from '../types';

interface LibraryViewProps {
  selectedTrack: ExamTrackId;
  onSelectTrack: (track: ExamTrackId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  completedChapterIds: string[];
  savedOfflineBookIds: string[];
  onToggleOffline: (bookId: string) => void;
  onOpenBook: (book: Book) => void;
}

export function LibraryView({
  selectedTrack,
  onSelectTrack,
  searchQuery,
  onSearchChange,
  completedChapterIds,
  savedOfflineBookIds,
  onToggleOffline,
  onOpenBook,
}: LibraryViewProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredBooks = BOOKS.filter((book) => {
    const matchesTrack = selectedTrack === 'all' || book.track === selectedTrack;
    const matchesQuery =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.summary.toLowerCase().includes(q) ||
      book.trackLabel.toLowerCase().includes(q);
    return matchesTrack && matchesQuery;
  });

  const totalChapters = BOOKS.reduce((sum, b) => sum + b.chapters.length, 0);
  const readChapters = BOOKS.reduce(
    (sum, b) => sum + b.chapters.filter((ch) => completedChapterIds.includes(ch.id)).length,
    0
  );

  return (
    <div className="flex-1 bg-surface-paper pb-24 lg:pb-12">
      <div className="graph-paper-bg border-b border-outline">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[12px] tracking-[0.6px] text-on-surface-variant uppercase">
                OFFLINE REVISION SHELF
              </span>
              <h1 className="font-display text-[28px] leading-[34px] lg:text-[34px] lg:leading-[40px] font-medium text-on-surface">
                NCERT &amp; Reference Library
              </h1>
            </div>
            <div className="font-mono text-[12px] text-on-surface-variant tabular-nums">
              {readChapters} / {totalChapters} chapters read · {savedOfflineBookIds.length} saved offline
            </div>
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
                placeholder="Search titles, authors, or subjects"
                aria-label="Search library books"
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

      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 lg:py-8">
        {filteredBooks.length === 0 ? (
          <div className="rounded-xl bg-surface-card border border-outline p-8 text-center">
            <p className="text-[14px] text-on-surface-variant mb-3">
              No books match your search.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectTrack('all');
                onSearchChange('');
              }}
              className="text-[13px] font-bold text-primary hover:underline"
            >
              Show all books
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBooks.map((book) => {
              const doneCount = book.chapters.filter((ch) =>
                completedChapterIds.includes(ch.id)
              ).length;
              const pct = Math.round((doneCount / book.chapters.length) * 100);
              const isSaved = savedOfflineBookIds.includes(book.id);

              return (
                <article
                  key={book.id}
                  className="rounded-xl bg-surface-card border border-outline p-4 flex flex-col gap-3.5 hover:border-outline-strong transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onOpenBook(book)}
                    className="w-full h-44 rounded-sm overflow-hidden border border-outline bg-surface-container block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <img
                      src={book.coverImage}
                      alt={book.coverAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-col gap-1 flex-1">
                    <span className="font-mono text-[11px] tracking-[0.5px] text-secondary uppercase">
                      {book.trackLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenBook(book)}
                      className="text-left font-headline text-[20px] leading-[26px] font-semibold text-on-surface hover:text-primary transition-colors"
                    >
                      {book.title}
                    </button>
                    <p className="text-[13px] text-on-surface-variant">{book.author}</p>
                    <p className="text-[13px] leading-[19px] text-on-surface/85 mt-1">
                      {book.summary}
                    </p>
                  </div>

                  {/* Progress */}
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-outline/60">
                    <div className="flex items-center justify-between text-[12px] font-mono text-on-surface-variant tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        {doneCount === book.chapters.length && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                        )}
                        {doneCount}/{book.chapters.length} chapters read
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-outline/60 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-200"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenBook(book)}
                      className="flex-1 rounded-full bg-primary text-on-primary px-4 py-2 text-[13px] font-bold hover:opacity-90 whitespace-nowrap"
                    >
                      Read Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleOffline(book.id)}
                      aria-pressed={isSaved}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-bold border whitespace-nowrap transition-colors ${
                        isSaved
                          ? 'bg-primary-container border-outline-strong text-on-primary-container'
                          : 'bg-surface border-outline text-on-surface hover:border-outline-strong'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Saved
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          Save
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
