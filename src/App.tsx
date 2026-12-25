import { useEffect, useState } from 'react';
import { AppShellHeader } from './components/AppShellHeader';
import { BookReaderModal } from './components/BookReaderModal';
import { BottomTabBar } from './components/BottomTabBar';
import { HomeHubView } from './components/HomeHubView';
import { LibraryView } from './components/LibraryView';
import { LiveQuizView } from './components/LiveQuizView';
import { MocksView } from './components/MocksView';
import { ProfileView } from './components/ProfileView';
import { QuizResultView } from './components/QuizResultView';
import { useStudyStore } from './hooks/useStudyStore';
import type { AppTab, Book, ExamTrackId, MockTest, TestAttempt } from './types';

export default function App() {
  const {
    progress,
    toggleBookmark,
    toggleChapterComplete,
    toggleBookOffline,
    recordAttempt,
    setPreferredLanguage,
    setDefaultTrack,
    resetProgress,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [selectedTrack, setSelectedTrack] = useState<ExamTrackId>(progress.defaultTrack);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMock, setActiveMock] = useState<MockTest | null>(null);
  const [reviewAttempt, setReviewAttempt] = useState<TestAttempt | null>(null);
  const [openBook, setOpenBook] = useState<Book | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [activeTab, activeMock, reviewAttempt]);

  const handleSelectTab = (tab: AppTab) => {
    setActiveMock(null);
    setReviewAttempt(null);
    setActiveTab(tab);
  };

  const handleStartMock = (mock: MockTest) => {
    setReviewAttempt(null);
    setOpenBook(null);
    setActiveMock(mock);
  };

  const handleSubmitAttempt = (attempt: TestAttempt) => {
    recordAttempt(attempt);
    setActiveMock(null);
    setReviewAttempt(attempt);
  };

  const handleDefaultTrackChange = (track: ExamTrackId) => {
    setDefaultTrack(track);
    setSelectedTrack(track);
  };

  // Distraction-free Live Quiz screen
  if (activeMock) {
    return (
      <LiveQuizView
        mock={activeMock}
        initialLanguage={progress.preferredLanguage}
        bookmarkedQuestionIds={progress.bookmarkedQuestionIds}
        onToggleBookmark={toggleBookmark}
        onExit={() => setActiveMock(null)}
        onSubmitAttempt={handleSubmitAttempt}
      />
    );
  }

  // Instant Scorecard & Detailed Solution Review screen
  if (reviewAttempt) {
    return (
      <QuizResultView
        attempt={reviewAttempt}
        initialLanguage={progress.preferredLanguage}
        bookmarkedQuestionIds={progress.bookmarkedQuestionIds}
        onToggleBookmark={toggleBookmark}
        onRetakeMock={handleStartMock}
        onBackHome={() => {
          setReviewAttempt(null);
          setActiveTab('explore');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppShellHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        streakDays={progress.streakDays}
      />

      <main className="flex-1 flex flex-col">
        {activeTab === 'explore' && (
          <HomeHubView
            selectedTrack={selectedTrack}
            onSelectTrack={setSelectedTrack}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onStartMock={handleStartMock}
            onOpenBook={setOpenBook}
            onViewAllBooks={() => handleSelectTab('library')}
            completedChapterIds={progress.completedChapterIds}
            attempts={progress.attempts}
          />
        )}

        {activeTab === 'mocks' && (
          <MocksView
            selectedTrack={selectedTrack}
            onSelectTrack={setSelectedTrack}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onStartMock={handleStartMock}
            attempts={progress.attempts}
            onReviewAttempt={(attempt) => setReviewAttempt(attempt)}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            selectedTrack={selectedTrack}
            onSelectTrack={setSelectedTrack}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            completedChapterIds={progress.completedChapterIds}
            savedOfflineBookIds={progress.savedOfflineBookIds}
            onToggleOffline={toggleBookOffline}
            onOpenBook={setOpenBook}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            progress={progress}
            onToggleBookmark={toggleBookmark}
            onLanguageChange={setPreferredLanguage}
            onDefaultTrackChange={handleDefaultTrackChange}
            onReviewAttempt={(attempt) => setReviewAttempt(attempt)}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      <BottomTabBar activeTab={activeTab} onSelectTab={handleSelectTab} />

      <BookReaderModal
        book={openBook}
        completedChapterIds={progress.completedChapterIds}
        isSavedOffline={openBook ? progress.savedOfflineBookIds.includes(openBook.id) : false}
        onToggleChapterComplete={toggleChapterComplete}
        onToggleOffline={toggleBookOffline}
        onClose={() => setOpenBook(null)}
      />
    </div>
  );
}
