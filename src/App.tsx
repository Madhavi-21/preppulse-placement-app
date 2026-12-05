import { useMemo, useState } from 'react';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { DashboardView } from './components/dashboard/DashboardView';
import { ExamRunner } from './components/exam/ExamRunner';
import { ExamSetup } from './components/exam/ExamSetup';
import { ExamSummary } from './components/exam/ExamSummary';
import { InterviewStudio } from './components/interview/InterviewStudio';
import { AppShell } from './components/layout/AppShell';
import { LearnHubView } from './components/learn/LearnHubView';
import { QUESTION_BANK } from './data/questionBank';
import { STUDY_GUIDES } from './data/studyGuides';
import { useTheme } from './hooks/useTheme';
import { placementRepository } from './services/storageService';
import type {
  AppView,
  ExamConfig,
  ExamMode,
  InterviewSession,
  PlacementStoreData,
  Question,
  TestAttempt,
  TrackId,
} from './types/placement';
import { computeReadinessSnapshot } from './utils/analytics';

export function App() {
  const [store, setStore] = useState<PlacementStoreData>(() =>
    placementRepository.load()
  );
  const [activeView, setActiveView] = useState<AppView>('dashboard');

  // Exam Engine state
  const [examPreset, setExamPreset] = useState<{
    tracks?: TrackId[];
    topics?: string[];
    mode?: ExamMode;
    title?: string;
  } | null>(null);
  const [activeExam, setActiveExam] = useState<{
    config: ExamConfig;
    questions: Question[];
  } | null>(null);
  const [reviewAttempt, setReviewAttempt] = useState<TestAttempt | null>(null);

  useTheme(store.preferences.theme);

  const readiness = useMemo(() => computeReadinessSnapshot(store), [store]);

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    if (view !== 'exam') {
      setActiveExam(null);
      setReviewAttempt(null);
    }
  };

  const handleToggleTheme = () => {
    const nextTheme = store.preferences.theme === 'dark' ? 'light' : 'dark';
    setStore(placementRepository.updatePreferences({ theme: nextTheme }));
  };

  const handleToggleBookmark = (questionId: string) => {
    setStore(placementRepository.toggleBookmark(questionId));
  };

  const handleToggleRevisedGuide = (guideId: string) => {
    setStore(placementRepository.toggleRevisedGuide(guideId));
  };

  const handleSavePersonalNote = (guideId: string, note: string) => {
    setStore(placementRepository.savePersonalNote(guideId, note));
  };

  const handleCompleteExam = (attempt: TestAttempt) => {
    const updated = placementRepository.addTestAttempt(attempt);
    setStore(updated);
    setActiveExam(null);
    setReviewAttempt(attempt);
  };

  const handleSaveInterviewSession = (session: InterviewSession) => {
    setStore(placementRepository.upsertInterviewSession(session));
  };

  const launchExamSetupWithPreset = (preset: {
    tracks?: TrackId[];
    topics?: string[];
    mode?: ExamMode;
    title?: string;
  }) => {
    setExamPreset(preset);
    setActiveExam(null);
    setReviewAttempt(null);
    setActiveView('exam');
  };

  const launchBookmarksPractice = () => {
    const bookmarkedQs = QUESTION_BANK.filter((q) =>
      store.bookmarkedQuestionIds.includes(q.id)
    );
    if (bookmarkedQs.length === 0) return;

    const config: ExamConfig = {
      id: `cfg-bm-${Date.now()}`,
      title: 'Bookmarked Questions Review',
      tracks: Array.from(new Set(bookmarkedQs.map((q) => q.track))),
      topics: [],
      difficulty: 'mixed',
      mode: 'practice',
      questionCount: bookmarkedQs.length,
      durationMinutes: 15,
      bookmarkedOnly: true,
    };

    setReviewAttempt(null);
    setActiveExam({ config, questions: bookmarkedQs });
    setActiveView('exam');
  };

  return (
    <AppShell
      activeView={activeView}
      onNavigate={handleNavigate}
      theme={store.preferences.theme}
      onToggleTheme={handleToggleTheme}
      targetRole={store.preferences.targetRole}
      bookmarkCount={store.bookmarkedQuestionIds.length}
      revisedProgress={`${store.revisedGuideIds.filter((id) => STUDY_GUIDES.some((g) => g.id === id)).length}/${STUDY_GUIDES.length}`}
    >
      {activeView === 'dashboard' && (
        <DashboardView
          readiness={readiness}
          recentAttempts={store.attempts}
          recentInterviews={store.interviewSessions}
          bookmarkCount={store.bookmarkedQuestionIds.length}
          onLaunchAptitudeAndTech={() =>
            launchExamSetupWithPreset({
              tracks: ['aptitude', 'logical', 'verbal', 'core-cs', 'coding'],
              mode: 'timed',
            })
          }
          onLaunchCodingAndCsDrill={() =>
            launchExamSetupWithPreset({
              tracks: ['core-cs', 'coding'],
              mode: 'practice',
            })
          }
          onLaunchInterviewStudio={() => handleNavigate('interview')}
          onDrillWeakTopic={(track, topic) =>
            launchExamSetupWithPreset({
              tracks: [track],
              topics: [topic],
              mode: 'practice',
            })
          }
          onOpenAnalytics={() => handleNavigate('analytics')}
        />
      )}

      {activeView === 'learn' && (
        <LearnHubView
          revisedGuideIds={store.revisedGuideIds}
          personalNotes={store.personalNotes}
          onToggleRevised={handleToggleRevisedGuide}
          onSavePersonalNote={handleSavePersonalNote}
          onPracticeTopic={(track, topic) =>
            launchExamSetupWithPreset({
              tracks: [track],
              topics: [topic],
              mode: 'practice',
            })
          }
        />
      )}

      {activeView === 'exam' && (
        <>
          {activeExam ? (
            <ExamRunner
              config={activeExam.config}
              questions={activeExam.questions}
              bookmarkedIds={store.bookmarkedQuestionIds}
              onToggleBookmark={handleToggleBookmark}
              onComplete={handleCompleteExam}
              onCancel={() => setActiveExam(null)}
            />
          ) : reviewAttempt ? (
            <ExamSummary
              attempt={reviewAttempt}
              bookmarkedIds={store.bookmarkedQuestionIds}
              onToggleBookmark={handleToggleBookmark}
              onNewTest={() => setReviewAttempt(null)}
              onBackDashboard={() => handleNavigate('dashboard')}
            />
          ) : (
            <ExamSetup
              key={JSON.stringify(examPreset)}
              initialPreset={examPreset}
              bookmarkedIds={store.bookmarkedQuestionIds}
              onStartExam={(config, questions) => {
                setReviewAttempt(null);
                setActiveExam({ config, questions });
              }}
            />
          )}
        </>
      )}

      {activeView === 'interview' && (
        <InterviewStudio
          speechRate={store.preferences.speechRate}
          autoSpeakPrompts={store.preferences.autoSpeakPrompts}
          onUpdateSpeechPrefs={(patch) =>
            setStore(placementRepository.updatePreferences(patch))
          }
          onSaveSession={handleSaveInterviewSession}
        />
      )}

      {activeView === 'analytics' && (
        <AnalyticsView
          attempts={store.attempts}
          interviewSessions={store.interviewSessions}
          bookmarkedIds={store.bookmarkedQuestionIds}
          readiness={readiness}
          targetRole={store.preferences.targetRole}
          onUpdateTargetRole={(targetRole) =>
            setStore(placementRepository.updatePreferences({ targetRole }))
          }
          onReviewAttempt={(attempt) => {
            setReviewAttempt(attempt);
            setActiveExam(null);
            setActiveView('exam');
          }}
          onToggleBookmark={handleToggleBookmark}
          onPracticeBookmarks={launchBookmarksPractice}
          onDrillTopic={(track, topic) =>
            launchExamSetupWithPreset({
              tracks: [track],
              topics: [topic],
              mode: 'practice',
            })
          }
          onExportData={() => placementRepository.exportJson()}
          onResetAll={() => setStore(placementRepository.resetAll())}
        />
      )}
    </AppShell>
  );
}

export default App;
