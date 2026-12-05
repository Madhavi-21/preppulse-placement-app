import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Clock,
  Filter,
  Lightbulb,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import { QUESTION_BANK, TRACK_META } from '../../data/questionBank';
import type {
  Difficulty,
  ExamConfig,
  ExamMode,
  Question,
  TrackId,
} from '../../types/placement';

interface ExamSetupProps {
  initialPreset?: {
    tracks?: TrackId[];
    topics?: string[];
    mode?: ExamMode;
    title?: string;
  } | null;
  bookmarkedIds: string[];
  onStartExam: (config: ExamConfig, questions: Question[]) => void;
}

const ALL_TRACKS: TrackId[] = ['aptitude', 'logical', 'verbal', 'core-cs', 'coding'];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const ExamSetup: React.FC<ExamSetupProps> = ({
  initialPreset,
  bookmarkedIds,
  onStartExam,
}) => {
  const [selectedTracks, setSelectedTracks] = useState<TrackId[]>(
    initialPreset?.tracks && initialPreset.tracks.length > 0
      ? initialPreset.tracks
      : ALL_TRACKS
  );
  const [selectedTopics, setSelectedTopics] = useState<string[]>(
    initialPreset?.topics ?? []
  );
  const [difficulty, setDifficulty] = useState<Difficulty | 'mixed'>('mixed');
  const [mode, setMode] = useState<ExamMode>(initialPreset?.mode ?? 'timed');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [durationMinutes, setDurationMinutes] = useState<number>(12);
  const [bookmarkedOnly, setBookmarkedOnly] = useState<boolean>(false);

  const availableTopics = useMemo(() => {
    const topics: string[] = [];
    for (const track of selectedTracks) {
      for (const t of TRACK_META[track].topics) {
        if (!topics.includes(t)) topics.push(t);
      }
    }
    return topics;
  }, [selectedTracks]);

  const matchingQuestions = useMemo(() => {
    return QUESTION_BANK.filter((q) => {
      if (!selectedTracks.includes(q.track)) return false;
      if (selectedTopics.length > 0 && !selectedTopics.includes(q.topic)) {
        return false;
      }
      if (difficulty !== 'mixed' && q.difficulty !== difficulty) return false;
      if (bookmarkedOnly && !bookmarkedIds.includes(q.id)) return false;
      return true;
    });
  }, [selectedTracks, selectedTopics, difficulty, bookmarkedOnly, bookmarkedIds]);

  const toggleTrack = (track: TrackId) => {
    setSelectedTracks((prev) => {
      const exists = prev.includes(track);
      const next = exists ? prev.filter((t) => t !== track) : [...prev, track];
      const allowedTopics = new Set(next.flatMap((t) => TRACK_META[t].topics));
      setSelectedTopics((curr) => curr.filter((topic) => allowedTopics.has(topic)));
      return next;
    });
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const applyQuickPreset = (
    tracks: TrackId[],
    presetMode: ExamMode,
    count: number,
    mins: number
  ) => {
    setSelectedTracks(tracks);
    setSelectedTopics([]);
    setBookmarkedOnly(false);
    setMode(presetMode);
    setQuestionCount(count);
    setDurationMinutes(mins);
  };

  const handleLaunch = () => {
    if (matchingQuestions.length === 0) return;
    const picked = shuffleArray(matchingQuestions).slice(
      0,
      Math.min(questionCount, matchingQuestions.length)
    );

    const trackSummary =
      selectedTracks.length === ALL_TRACKS.length
        ? 'Full Placement Mock'
        : selectedTracks.map((t) => TRACK_META[t].shortLabel).join(' + ');

    const title =
      selectedTopics.length === 1
        ? `${selectedTopics[0]} Drill`
        : bookmarkedOnly
          ? 'Bookmarked Questions Review'
          : `${trackSummary} (${mode === 'timed' ? 'Timed' : 'Practice'})`;

    const config: ExamConfig = {
      id: `cfg-${Date.now()}`,
      title,
      tracks: selectedTracks,
      topics: selectedTopics,
      difficulty,
      mode,
      questionCount: picked.length,
      durationMinutes,
      bookmarkedOnly,
    };

    onStartExam(config, picked);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Aptitude &amp; Technical Exam Engine
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            Configure Screening Test or Practice Drill
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Choose Timed Exam Mode (question palette + auto-submit) or Practice Mode (hints + step-by-step solutions).
          </p>
        </div>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => applyQuickPreset(ALL_TRACKS, 'timed', 15, 18)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          Full Campus Placement Mock (15 Qs · 18m)
        </button>
        <button
          type="button"
          onClick={() =>
            applyQuickPreset(['aptitude', 'logical', 'verbal'], 'timed', 10, 12)
          }
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          Aptitude + Logical &amp; Verbal (10 Qs · 12m)
        </button>
        <button
          type="button"
          onClick={() => applyQuickPreset(['core-cs', 'coding'], 'practice', 10, 15)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          Core CS &amp; Coding Output Practice (10 Qs)
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Filters */}
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          {/* Track Selection */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Filter className="h-3.5 w-3.5" /> 1. Select Tracks
              </label>
              <button
                type="button"
                onClick={() => {
                  setSelectedTracks(ALL_TRACKS);
                  setSelectedTopics([]);
                }}
                className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Select All
              </button>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {ALL_TRACKS.map((track) => {
                const active = selectedTracks.includes(track);
                const meta = TRACK_META[track];
                const count = QUESTION_BANK.filter((q) => q.track === track).length;
                return (
                  <button
                    key={track}
                    type="button"
                    onClick={() => toggleTrack(track)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/40'
                        : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">{meta.label}</span>
                      <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 shadow-2xs dark:bg-slate-900 dark:text-slate-300">
                        {count} Qs
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {meta.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topic Filter */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Narrow by Topic (optional)
              </label>
              {selectedTopics.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedTopics([])}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400"
                >
                  Clear topics ({selectedTopics.length})
                </button>
              )}
            </div>
            {availableTopics.length === 0 ? (
              <p className="text-xs text-slate-500">Select at least one track above.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {availableTopics.map((topic) => {
                  const active = selectedTopics.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleTopic(topic)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Difficulty & Bookmarks */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Difficulty
              </p>
              <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                {(['mixed', 'easy', 'medium', 'hard'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                      difficulty === level
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBookmarkedOnly((v) => !v)}
              disabled={bookmarkedIds.length === 0}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                bookmarkedOnly
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              Bookmarked Only ({bookmarkedIds.length})
            </button>
          </div>
        </div>

        {/* Right Launch Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
              <h3 className="text-sm font-bold">Mode &amp; Pacing</h3>
            </div>

            {/* Mode Cards */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setMode('timed')}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  mode === 'timed'
                    ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/40'
                    : 'border-slate-200 hover:border-slate-300 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  Timed Exam Mode
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Countdown timer, question status palette (Answered / Marked / Unvisited), and auto-submit.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('practice')}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  mode === 'practice'
                    ? 'border-emerald-500 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/40'
                    : 'border-slate-200 hover:border-slate-300 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Lightbulb className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Practice Mode
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Untimed learning with hints, instant answer check, step-by-step explanations, and bookmarking.
                </p>
              </button>
            </div>

            {/* Count & Duration */}
            <div className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <span>Questions</span>
                  <span>
                    {Math.min(questionCount, matchingQuestions.length)} of{' '}
                    {matchingQuestions.length} matching
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[5, 10, 15, 25].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => {
                        setQuestionCount(cnt);
                        setDurationMinutes(Math.max(5, Math.round(cnt * 1.2)));
                      }}
                      className={`rounded-lg border py-1.5 text-xs font-semibold transition ${
                        questionCount === cnt
                          ? 'border-indigo-500 bg-indigo-600 text-white'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>

              {mode === 'timed' && (
                <div>
                  <div className="mb-1 flex justify-between text-xs font-semibold">
                    <span>Duration (Minutes)</span>
                    <span>{durationMinutes} min</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[6, 12, 18, 30].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => setDurationMinutes(mins)}
                        className={`rounded-lg border py-1.5 text-xs font-semibold transition ${
                          durationMinutes === mins
                            ? 'border-indigo-500 bg-indigo-600 text-white'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              disabled={matchingQuestions.length === 0}
              onClick={handleLaunch}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              {matchingQuestions.length === 0
                ? 'No Matching Questions'
                : `Start ${mode === 'timed' ? 'Timed Exam' : 'Practice Session'}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
