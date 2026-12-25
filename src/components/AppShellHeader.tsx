import { BookOpen, Flame } from 'lucide-react';
import type { AppTab } from '../types';

interface AppShellHeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  streakDays: number;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'explore', label: 'Explore' },
  { id: 'mocks', label: 'Mock Tests' },
  { id: 'library', label: 'Library' },
  { id: 'profile', label: 'Profile' },
];

export function AppShellHeader({ activeTab, onSelectTab, streakDays }: AppShellHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline">
      {/* Mobile: 3-Slot Framed Crest Header (matches Stitch Home_Hub.html) */}
      <div className="lg:hidden px-4 py-2.5 grid grid-cols-3 items-center max-w-2xl mx-auto">
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Open study profile"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <BookOpen className="w-[18px] h-[18px]" strokeWidth={1.8} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          className="flex items-center justify-center font-headline text-[20px] leading-[26px] font-semibold text-primary tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          BharatPrep
        </button>

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label={`${streakDays} day study streak`}
            className="inline-flex items-center gap-1 rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-1 text-[12px] leading-[14px] font-bold tracking-[0.4px] tabular-nums transition-opacity duration-100 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
          >
            <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>{streakDays}d</span>
          </button>
        </div>
      </div>

      {/* Desktop: Clean 3-Zone Top Bar Contract */}
      <div className="hidden lg:flex items-center justify-between gap-8 max-w-6xl mx-auto px-8 py-4">
        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          className="font-headline text-[24px] leading-[28px] font-semibold text-primary tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          BharatPrep
        </button>

        <nav aria-label="Primary navigation" className="flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[14px] font-bold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-primary"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container text-on-secondary-container px-4 py-2 text-[13px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
          <span>{streakDays}d Streak</span>
        </button>
      </div>
    </header>
  );
}
