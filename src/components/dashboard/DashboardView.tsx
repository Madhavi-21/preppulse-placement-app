import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpenCheck,
  Code2,
  Mic,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import type {
  InterviewSession,
  ReadinessSnapshot,
  TestAttempt,
  TrackId,
} from '../../types/placement';
import { TRACK_META } from '../../data/questionBank';

interface DashboardViewProps {
  readiness: ReadinessSnapshot;
  recentAttempts: TestAttempt[];
  recentInterviews: InterviewSession[];
  bookmarkCount: number;
  onLaunchAptitudeAndTech: () => void;
  onLaunchCodingAndCsDrill: () => void;
  onLaunchInterviewStudio: () => void;
  onDrillWeakTopic: (track: TrackId, topic: string) => void;
  onOpenAnalytics: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  readiness,
  recentAttempts,
  recentInterviews,
  bookmarkCount,
  onLaunchAptitudeAndTech,
  onLaunchCodingAndCsDrill,
  onLaunchInterviewStudio,
  onDrillWeakTopic,
  onOpenAnalytics,
}) => {
  const badgeStyle =
    readiness.readinessLabel === 'Placement Ready'
      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
      : readiness.readinessLabel === 'Developing'
        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
        : readiness.readinessLabel === 'Early Baseline'
          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
          : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Campus Placement Readiness
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Prepare for Online Tests &amp; Live Interviews
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Combine timed aptitude/CS screening tests with spoken HR, project defense, and GD drills.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAnalytics}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <TrendingUp className="h-4 w-4 text-indigo-500" />
          View Full History ({readiness.totalTestsCompleted + recentInterviews.length})
        </button>
      </div>

      {/* Top Readiness & KPI Grid */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Composite Readiness
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight">
                  {readiness.overallScore !== null ? `${readiness.overallScore}%` : '—'}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}>
                  {readiness.readinessLabel}
                </span>
              </div>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Award className="h-5 w-5" />
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {readiness.overallScore === null
              ? 'No tests or interviews completed yet. Complete your first mock test or spoken drill to compute a grounded readiness baseline.'
              : `Calculated transparently from Test Accuracy (55%), Track Coverage (${readiness.assessedTracksCount}/5 tracks, 25%), and Interview Rubric (20%).`}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Mock Tests</p>
              <p className="mt-0.5 text-lg font-bold">{readiness.totalTestsCompleted}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Test Accuracy</p>
              <p className="mt-0.5 text-lg font-bold">
                {readiness.overallTestAccuracy !== null
                  ? `${readiness.overallTestAccuracy}%`
                  : '—'}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Interview Avg</p>
              <p className="mt-0.5 text-lg font-bold">
                {readiness.averageInterviewRubric !== null
                  ? `${readiness.averageInterviewRubric}/5`
                  : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Topic-Wise Accuracy */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold">Track &amp; Topic Accuracy</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real accuracy across the five campus placement screening pillars
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {readiness.totalQuestionsAnswered} Qs answered · {bookmarkCount} bookmarked
            </span>
          </div>

          <div className="space-y-3.5">
            {readiness.trackStats.map((stat) => {
              const barWidth = stat.accuracy !== null ? stat.accuracy : 0;
              const barColor =
                stat.accuracy === null
                  ? 'bg-slate-300 dark:bg-slate-700'
                  : stat.accuracy >= 75
                    ? 'bg-emerald-500'
                    : stat.accuracy >= 55
                      ? 'bg-amber-500'
                      : 'bg-rose-500';

              return (
                <div key={stat.track}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {stat.label}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {stat.accuracy !== null
                        ? `${stat.accuracy}% (${stat.correct}/${stat.attempted})`
                        : 'Unassessed'}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick-Start Cards */}
      <div>
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Quick-Start Modules
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={onLaunchAptitudeAndTech}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                <BookOpenCheck className="h-5 w-5" />
              </div>
              <h4 className="mt-4 text-base font-bold">Aptitude &amp; Technical Tests</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Timed mock tests with question palette or untimed Practice Mode with hints across Quant, Logical, Verbal &amp; CS.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 group-hover:gap-2.5 dark:text-indigo-400">
              Configure &amp; Start <ArrowRight className="h-3.5 w-3.5 transition-all" />
            </span>
          </button>

          <button
            type="button"
            onClick={onLaunchCodingAndCsDrill}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <Code2 className="h-5 w-5" />
              </div>
              <h4 className="mt-4 text-base font-bold">Mock Coding &amp; CS Drills</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Jump straight into C/C++/Python/JS output tracing, bug-spotting, SQL queries, OS, DBMS, and DSA drills.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 group-hover:gap-2.5 dark:text-emerald-400">
              Launch CS &amp; Coding Drill <ArrowRight className="h-3.5 w-3.5 transition-all" />
            </span>
          </button>

          <button
            type="button"
            onClick={onLaunchInterviewStudio}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-700"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                <Mic className="h-5 w-5" />
              </div>
              <h4 className="mt-4 text-base font-bold">AI Interview &amp; Speech Studio</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Practice speaking aloud with voice input &amp; TTS across HR Behavioral (STAR), Project Defense, and 60s GD drills.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 group-hover:gap-2.5 dark:text-amber-400">
              Open Interview Studio <ArrowRight className="h-3.5 w-3.5 transition-all" />
            </span>
          </button>
        </div>
      </div>

      {/* Weak Topics + Recent Activity */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-bold">Priority Weak Topics (&lt; 65% Accuracy)</h3>
          </div>

          {readiness.weakTopics.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center dark:border-slate-800">
              <Target className="mx-auto h-6 w-6 text-slate-400" />
              <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                {readiness.totalQuestionsAnswered === 0
                  ? 'Take a diagnostic test to uncover weak placement topics.'
                  : 'No weak topics flagged below 65% yet — keep testing across new tracks!'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {readiness.weakTopics.slice(0, 4).map((topic) => (
                <div
                  key={`${topic.track}-${topic.topic}`}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div>
                    <p className="text-xs font-bold">{topic.topic}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {TRACK_META[topic.track].shortLabel} · {topic.accuracy}% ({topic.correct}/
                      {topic.attempted})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDrillWeakTopic(topic.track, topic.topic)}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Drill Topic
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-500" />
            <h3 className="text-sm font-bold">Recent Practice Sessions</h3>
          </div>

          {recentAttempts.length === 0 && recentInterviews.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your completed mock tests and interview roleplays will appear here and persist locally in your browser.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentAttempts.slice(0, 3).map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold">{attempt.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {attempt.mode === 'timed' ? 'Timed Exam' : 'Practice'} ·{' '}
                      {new Date(attempt.completedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                      attempt.accuracy >= 75
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : attempt.accuracy >= 50
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                    }`}
                  >
                    {attempt.accuracy}%
                  </span>
                </div>
              ))}

              {recentInterviews.slice(0, 2).map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="min-w-0 pr-3">
                    <p className="truncate text-xs font-bold">{session.questionTitle}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Interview ({session.mode.toUpperCase()}) ·{' '}
                      {new Date(session.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                    {session.averageRubricScore !== null
                      ? `${session.averageRubricScore}/5`
                      : 'Draft'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
