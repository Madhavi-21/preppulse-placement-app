import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUESTION_BANK, TRACK_META } from '../../data/questionBank';
import type { TestAttempt } from '../../types/placement';
import { formatDuration } from '../../utils/analytics';

interface ExamSummaryProps {
  attempt: TestAttempt;
  bookmarkedIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onNewTest: () => void;
  onBackDashboard: () => void;
}

export const ExamSummary: React.FC<ExamSummaryProps> = ({
  attempt,
  bookmarkedIds,
  onToggleBookmark,
  onNewTest,
  onBackDashboard,
}) => {
  const [filter, setFilter] = useState<'all' | 'incorrect' | 'unattempted'>('all');

  const questionMap = useMemo(() => {
    const map = new Map(QUESTION_BANK.map((q) => [q.id, q]));
    return map;
  }, []);

  const filteredResults = attempt.results.filter((r) => {
    if (filter === 'incorrect') return r.selectedIndex !== null && !r.isCorrect;
    if (filter === 'unattempted') return r.selectedIndex === null;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Summary Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                {attempt.mode === 'timed' ? 'Timed Exam Result' : 'Practice Summary'}
              </span>
              {attempt.autoSubmitted && (
                <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  Auto-Submitted on Timeout
                </span>
              )}
            </div>
            <h2 className="mt-2 text-2xl font-bold">{attempt.title}</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Completed {new Date(attempt.completedAt).toLocaleString()}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onBackDashboard}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Dashboard
            </button>
            <button
              type="button"
              onClick={onNewTest}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Configure Another Test
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Overall Score</p>
            <p className="mt-1 text-2xl font-bold">
              {attempt.correctCount} / {attempt.totalQuestions}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Accuracy</p>
            <p className="mt-1 text-2xl font-bold">{attempt.accuracy}%</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Attempted</p>
            <p className="mt-1 text-2xl font-bold">
              {attempt.attemptedCount} / {attempt.totalQuestions}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Time Taken</p>
            <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold">
              <Clock className="h-5 w-5 text-slate-400" />
              {formatDuration(attempt.durationSeconds)}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-bold">Detailed Solution Review</h3>
        <div className="inline-flex rounded-xl bg-white p-1 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          {(
            [
              ['all', `All (${attempt.results.length})`],
              [
                'incorrect',
                `Incorrect (${attempt.results.filter((r) => r.selectedIndex !== null && !r.isCorrect).length})`,
              ],
              [
                'unattempted',
                `Skipped (${attempt.results.filter((r) => r.selectedIndex === null).length})`,
              ],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === key
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Questions Review List */}
      <div className="space-y-4">
        {filteredResults.map((res, i) => {
          const q = questionMap.get(res.questionId);
          if (!q) return null;
          const isBookmarked = bookmarkedIds.includes(q.id);

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {res.selectedIndex === null ? (
                    <span className="rounded-lg bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      Skipped
                    </span>
                  ) : res.isCorrect ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                      <XCircle className="h-3.5 w-3.5" /> Incorrect
                    </span>
                  )}

                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    #{i + 1} · {TRACK_META[q.track].shortLabel} · {q.topic}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(q.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                    isBookmarked
                      ? 'border-amber-400 bg-amber-50 text-amber-700 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300'
                      : 'border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400'
                  }`}
                >
                  <Bookmark className={`h-3 w-3 ${isBookmarked ? 'fill-current' : ''}`} />
                  {isBookmarked ? 'Bookmarked' : 'Save'}
                </button>
              </div>

              <p className="mt-3 text-sm font-semibold">{q.prompt}</p>

              {q.codeSnippet && (
                <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-slate-100">
                  <code>{q.codeSnippet}</code>
                </pre>
              )}

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, idx) => {
                  const isCorrect = idx === q.correctIndex;
                  const isUserPick = idx === res.selectedIndex;
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl border px-3 py-2 text-xs ${
                        isCorrect
                          ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : isUserPick
                            ? 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                            : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                      }`}
                    >
                      <span className="mr-1.5 font-bold">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                      {isCorrect && ' (Correct)'}
                      {isUserPick && !isCorrect && ' (Your choice)'}
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                <span className="font-bold">Explanation: </span>
                {q.explanation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
