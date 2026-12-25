import { useEffect, useState } from 'react';
import { BookOpen, Check, CheckCircle2, Clock, Download, X } from 'lucide-react';
import type { Book } from '../types';

interface BookReaderModalProps {
  book: Book | null;
  completedChapterIds: string[];
  isSavedOffline: boolean;
  onToggleChapterComplete: (chapterId: string) => void;
  onToggleOffline: (bookId: string) => void;
  onClose: () => void;
}

export function BookReaderModal({
  book,
  completedChapterIds,
  isSavedOffline,
  onToggleChapterComplete,
  onToggleOffline,
  onClose,
}: BookReaderModalProps) {
  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);

  useEffect(() => {
    setSelectedChapterIdx(0);
  }, [book?.id]);

  if (!book) return null;

  const activeChapter = book.chapters[selectedChapterIdx] ?? book.chapters[0];
  const isChapterDone = completedChapterIds.includes(activeChapter.id);
  const completedCount = book.chapters.filter((ch) => completedChapterIds.includes(ch.id)).length;
  const pct = Math.round((completedCount / book.chapters.length) * 100);

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/45 flex items-end lg:items-center justify-center p-0 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-reader-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] bg-surface-card border border-outline rounded-t-2xl lg:rounded-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-outline bg-surface-paper">
          <div className="flex items-start gap-3.5 min-w-0">
            <img
              src={book.coverImage}
              alt={book.coverAlt}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-sm object-cover border border-outline shrink-0 bg-surface-container"
            />
            <div className="min-w-0">
              <div className="font-mono text-[12px] text-secondary uppercase tracking-[0.5px]">
                {book.trackLabel}
              </div>
              <h2
                id="book-reader-title"
                className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface truncate"
              >
                {book.title}
              </h2>
              <p className="text-[13px] text-on-surface-variant">{book.author}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleOffline(book.id)}
              aria-pressed={isSavedOffline}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold border transition-colors whitespace-nowrap ${
                isSavedOffline
                  ? 'bg-primary-container border-outline-strong text-on-primary-container'
                  : 'bg-surface-card border-outline text-on-surface hover:border-outline-strong'
              }`}
            >
              {isSavedOffline ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Saved
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Offline
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close book reader"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline bg-surface-card text-on-surface hover:border-outline-strong"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Strip */}
        <div className="px-5 py-2.5 border-b border-outline bg-surface flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[12px] font-mono text-on-surface-variant tabular-nums">
            <BookOpen className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span>
              {completedCount} / {book.chapters.length} chapters read ({pct}%)
            </span>
          </div>
          <div className="w-28 h-1.5 bg-outline rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12">
          {/* Chapter List */}
          <aside className="md:col-span-5 border-b md:border-b-0 md:border-r border-outline bg-surface-paper/60 p-3 flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar">
            {book.chapters.map((chapter, idx) => {
              const done = completedChapterIds.includes(chapter.id);
              const active = idx === selectedChapterIdx;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setSelectedChapterIdx(idx)}
                  className={`shrink-0 md:shrink w-56 md:w-full text-left px-3 py-2.5 rounded-lg border transition-colors ${
                    active
                      ? 'bg-surface-card border-outline-strong'
                      : 'bg-transparent border-transparent hover:bg-surface-card/70 hover:border-outline'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                      CH {chapter.number}
                    </span>
                    {done && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-label="Completed" />
                    )}
                  </div>
                  <div className="text-[13px] font-bold text-on-surface leading-snug line-clamp-2">
                    {chapter.title}
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Active Chapter Notes */}
          <div className="md:col-span-7 p-5 flex flex-col gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[12px] text-on-surface-variant mb-1 tabular-nums">
                <span>Chapter {activeChapter.number}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {activeChapter.readMins} min read
                </span>
              </div>
              <h3 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
                {activeChapter.title}
              </h3>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[12px] uppercase tracking-[0.5px] text-secondary">
                High-Yield Revision Notes
              </h4>
              <ul className="flex flex-col gap-3">
                {activeChapter.keyPoints.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[14px] leading-[22px] text-on-surface bg-surface-paper/70 border border-outline/80 rounded-lg p-3"
                  >
                    <span className="font-mono text-[12px] font-medium text-primary mt-0.5 tabular-nums shrink-0">
                      {index + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 mt-auto flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onToggleChapterComplete(activeChapter.id)}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold transition-colors w-full ${
                  isChapterDone
                    ? 'bg-primary-container text-on-primary-container border border-outline-strong'
                    : 'bg-primary text-on-primary hover:opacity-90'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                {isChapterDone ? 'Completed — Mark Unread' : 'Mark Chapter as Read'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
