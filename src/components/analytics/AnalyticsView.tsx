import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Mic,
  Play,
  Trash2,
  TrendingDown,
} from 'lucide-react';
import { QUESTION_BANK, TRACK_META } from '../../data/questionBank';
import type {
  InterviewSession,
  ReadinessSnapshot,
  TestAttempt,
  TrackId,
} from '../../types/placement';
import { formatDuration } from '../../utils/analytics';

interface AnalyticsViewProps {
  attempts: TestAttempt[];
  interviewSessions: InterviewSession[];
  bookmarkedIds: string[];
  readiness: ReadinessSnapshot;
  targetRole: string;
  onUpdateTargetRole: (role: string) => void;
  onReviewAttempt: (attempt: TestAttempt) => void;
  onToggleBookmark: (questionId: string) => void;
  onPracticeBookmarks: () => void;
  onDrillTopic: (track: TrackId, topic: string) => void;
  onExportData: () => string;
  onResetAll: () => void;
}

type TabId = 'attempts' | 'topics' | 'bookmarks' | 'interviews';

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  attempts,
  interviewSessions,
  bookmarkedIds,
  readiness,
  targetRole,
  onUpdateTargetRole,
  onReviewAttempt,
  onToggleBookmark,
  onPracticeBookmarks,
  onDrillTopic,
  onExportData,
  onResetAll,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('attempts');
  const [expandedInterviewId, setExpandedInterviewId] = useState<string | null>(
    null
  );
  const [expandedBookmarkId, setExpandedBookmarkId] = useState<string | null>(null);
  const [roleDraft, setRoleDraft] = useState(targetRole);
  const [confirmReset, setConfirmReset] = useState(false);

  const bookmarkedQuestions = useMemo(
    () => QUESTION_BANK.filter((q) => bookmarkedIds.includes(q.id)),
    [bookmarkedIds]
  );

  const handleDownloadJson = () => {
    const json = onExportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `preppulse-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Analytics, History &amp; Persistence
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            Test Logs, Weak Topics &amp; Saved Questions
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            All attempts, bookmarks, and interview transcripts are persisted locally via the repository layer.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-900/60 dark:bg-slate-900 dark:text-rose-400"
            >
              <Trash2 className="h-3.5 w-3.5" /> Reset Data
            </button>
          ) : (
            <div className="flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3 py-1.5 dark:border-rose-800 dark:bg-rose-950/50">
              <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                Clear all?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Target Role Setting */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold">Target Campus Placement Role</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Displayed in your workspace sidebar
          </p>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={roleDraft}
            onChange={(e) => setRoleDraft(e.target.value)}
            className="w-64 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <button
            type="button"
            onClick={() => onUpdateTargetRole(roleDraft.trim() || targetRole)}
            className="rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
          >
            Save
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {(
          [
            ['attempts', `Test Attempts (${attempts.length})`, FileText],
            ['topics', `Weak & Strong Topics`, TrendingDown],
            ['bookmarks', `Bookmarked (${bookmarkedQuestions.length})`, Bookmark],
            ['interviews', `Interview Logs (${interviewSessions.length})`, Mic],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === id
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab 1: Test Attempts */}
      {activeTab === 'attempts' && (
        <div className="space-y-3">
          {attempts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              No test attempts recorded yet. Launch a Timed or Practice test from the Exam Engine.
            </div>
          ) : (
            attempts.map((att) => (
              <div
                key={att.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold uppercase text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      {att.mode}
                    </span>
                    <h4 className="text-sm font-bold">{att.title}</h4>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {new Date(att.completedAt).toLocaleString()} · Score:{' '}
                    <strong>
                      {att.correctCount}/{att.totalQuestions}
                    </strong>{' '}
                    ({att.accuracy}%) · Time: {formatDuration(att.durationSeconds)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onReviewAttempt(att)}
                  className="self-start rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 sm:self-auto"
                >
                  Review Solutions
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Weak & Strong Topics */}
      {activeTab === 'topics' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-rose-600 dark:text-rose-400">
              Weak Topics (&lt; 65% Accuracy)
            </h3>
            {readiness.weakTopics.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                No weak topics detected yet.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {readiness.weakTopics.map((t) => (
                  <div
                    key={`${t.track}-${t.topic}`}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div>
                      <p className="text-xs font-bold">{t.topic}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {TRACK_META[t.track].label} · {t.accuracy}% ({t.correct}/{t.attempted})
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDrillTopic(t.track, t.topic)}
                      className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                    >
                      Practice
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
              Strong Topics (&ge; 75% Accuracy, 2+ Qs)
            </h3>
            {readiness.strongTopics.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Answer at least 2 questions in a topic with 75%+ accuracy to earn a Strong Topic badge.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {readiness.strongTopics.map((t) => (
                  <div
                    key={`${t.track}-${t.topic}`}
                    className="flex items-center justify-between rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/30"
                  >
                    <div>
                      <p className="text-xs font-bold">{t.topic}</p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {TRACK_META[t.track].label}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      {t.accuracy}% ({t.correct}/{t.attempted})
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Bookmarked Questions */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-3">
          {bookmarkedQuestions.length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onPracticeBookmarks}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <Play className="h-3.5 w-3.5" /> Practice All Bookmarked (
                {bookmarkedQuestions.length})
              </button>
            </div>
          )}

          {bookmarkedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              No bookmarked questions yet. Use the Bookmark button while solving tests to save tricky questions here.
            </div>
          ) : (
            bookmarkedQuestions.map((q) => {
              const isOpen = expandedBookmarkId === q.id;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {TRACK_META[q.track].label} · {q.topic}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedBookmarkId(isOpen ? null : q.id)
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300"
                      >
                        {isOpen ? (
                          <>
                            Hide Solution <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            View Solution <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(q.id)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-slate-700 dark:text-rose-400"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 text-sm font-medium">{q.prompt}</p>
                  {isOpen && (
                    <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/70">
                      <p className="font-bold text-emerald-700 dark:text-emerald-300">
                        Answer: {q.options[q.correctIndex]}
                      </p>
                      <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 4: Interview Logs */}
      {activeTab === 'interviews' && (
        <div className="space-y-3">
          {interviewSessions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              No interview sessions logged yet. Submit an answer in the Interview Studio to save transcripts and feedback.
            </div>
          ) : (
            interviewSessions.map((sess) => {
              const isOpen = expandedInterviewId === sess.id;
              return (
                <div
                  key={sess.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold uppercase text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                          {sess.mode}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {new Date(sess.updatedAt).toLocaleString()}
                        </span>
                      </div>
                      <h4 className="mt-1 truncate text-sm font-bold">
                        {sess.questionTitle}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3">
                      {sess.averageRubricScore !== null && (
                        <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                          {sess.averageRubricScore}/5 Avg
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedInterviewId(isOpen ? null : sess.id)
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                      >
                        {isOpen ? 'Collapse' : 'Transcript'}
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                      {sess.turns.map((turn) => (
                        <div
                          key={turn.id}
                          className={`rounded-xl p-3 text-xs ${
                            turn.role === 'interviewer'
                              ? 'bg-slate-50 text-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                              : 'bg-indigo-50/70 text-slate-900 dark:bg-indigo-950/40 dark:text-slate-100'
                          }`}
                        >
                          <p className="font-bold uppercase tracking-wider text-[10px] opacity-70">
                            {turn.role}
                          </p>
                          <p className="mt-1 leading-relaxed">{turn.content}</p>
                          {turn.evaluation && (
                            <p className="mt-2 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                              Feedback: {turn.evaluation.overallSummary} (
                              {turn.evaluation.dimensions
                                .map((d) => `${d.name} ${d.score}/5`)
                                .join(' · ')}
                              )
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
