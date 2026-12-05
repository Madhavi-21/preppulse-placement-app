import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  Clock,
  Code2,
  ExternalLink,
  FileEdit,
  Lightbulb,
  PlayCircle,
  Save,
  Search,
  Sparkles,
  StickyNote,
  Video,
} from 'lucide-react';
import { QUESTION_BANK, TRACK_META } from '../../data/questionBank';
import { STUDY_GUIDES } from '../../data/studyGuides';
import type { StudyGuide, TrackId } from '../../types/placement';

interface LearnHubViewProps {
  revisedGuideIds: string[];
  personalNotes: Record<string, string>;
  onToggleRevised: (guideId: string) => void;
  onSavePersonalNote: (guideId: string, note: string) => void;
  onPracticeTopic: (track: TrackId, topic: string) => void;
}

const ALL_TRACKS: TrackId[] = ['aptitude', 'logical', 'verbal', 'core-cs', 'coding'];

export const LearnHubView: React.FC<LearnHubViewProps> = ({
  revisedGuideIds,
  personalNotes,
  onToggleRevised,
  onSavePersonalNote,
  onPracticeTopic,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<TrackId | 'all'>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'revised'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickExpandedIds, setQuickExpandedIds] = useState<Record<string, boolean>>({});
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);

  // Lesson view states
  const [activeEmbedVideoId, setActiveEmbedVideoId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const questionCountByTopic = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of QUESTION_BANK) {
      const key = `${q.track}::${q.topic}`;
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, []);

  const availableTopics = useMemo(() => {
    if (selectedTrack === 'all') return [];
    return TRACK_META[selectedTrack].topics;
  }, [selectedTrack]);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDY_GUIDES.filter((guide) => {
      if (selectedTrack !== 'all' && guide.track !== selectedTrack) return false;
      if (selectedTopic !== 'all' && guide.topic !== selectedTopic) return false;

      const isRevised = revisedGuideIds.includes(guide.id);
      if (statusFilter === 'revised' && !isRevised) return false;
      if (statusFilter === 'pending' && isRevised) return false;

      if (!q) return true;
      const savedNote = personalNotes[guide.id] ?? '';
      const searchable = [
        guide.title,
        guide.topic,
        TRACK_META[guide.track].label,
        guide.summary,
        guide.overviewAndIntuition,
        ...guide.stepByStepExplanation,
        ...guide.keyFormulasOrRules.flatMap((r) => [r.label, r.detail]),
        ...guide.shortcutsOrTraps,
        savedNote,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(q);
    });
  }, [
    selectedTrack,
    selectedTopic,
    statusFilter,
    searchQuery,
    revisedGuideIds,
    personalNotes,
  ]);

  const activeGuide: StudyGuide | null = useMemo(
    () => STUDY_GUIDES.find((g) => g.id === activeGuideId) ?? null,
    [activeGuideId]
  );

  // Sync personal note draft & reset embed state when switching active topic
  useEffect(() => {
    if (activeGuideId) {
      setNoteDraft(personalNotes[activeGuideId] ?? '');
      setNoteSavedFeedback(false);
      setActiveEmbedVideoId(null);
    }
  }, [activeGuideId, personalNotes]);

  const revisedCount = revisedGuideIds.filter((id) =>
    STUDY_GUIDES.some((g) => g.id === id)
  ).length;
  const revisionPct = Math.round((revisedCount / STUDY_GUIDES.length) * 100);

  const handleSelectTrack = (track: TrackId | 'all') => {
    setSelectedTrack(track);
    setSelectedTopic('all');
  };

  const toggleQuickExpand = (id: string) => {
    setQuickExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSaveNote = () => {
    if (!activeGuide) return;
    onSavePersonalNote(activeGuide.id, noteDraft);
    setNoteSavedFeedback(true);
    window.setTimeout(() => setNoteSavedFeedback(false), 2000);
  };

  // ==================== FULL LESSON VIEW ====================
  if (activeGuide) {
    const isRevised = revisedGuideIds.includes(activeGuide.id);
    const matchingQs =
      questionCountByTopic.get(`${activeGuide.track}::${activeGuide.topic}`) ?? 0;
    const currentIndex = STUDY_GUIDES.findIndex((g) => g.id === activeGuide.id);
    const prevGuide = currentIndex > 0 ? STUDY_GUIDES[currentIndex - 1] : null;
    const nextGuide =
      currentIndex >= 0 && currentIndex < STUDY_GUIDES.length - 1
        ? STUDY_GUIDES[currentIndex + 1]
        : null;

    return (
      <div className="space-y-6">
        {/* Top Lesson Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setActiveGuideId(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Topics
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleRevised(activeGuide.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
                isRevised
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isRevised ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" /> Marked as Revised
                </>
              ) : (
                <>
                  <Circle className="h-3.5 w-3.5" /> Mark as Revised
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onPracticeTopic(activeGuide.track, activeGuide.topic)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
            >
              Practice Topic{matchingQs > 0 ? ` (${matchingQs} Qs)` : ''}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Lesson Header Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              {TRACK_META[activeGuide.track].label}
            </span>
            <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {activeGuide.topic}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5" /> {activeGuide.estimatedReadMinutes} min lesson
            </span>
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            {activeGuide.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {activeGuide.summary}
          </p>
        </div>

        {/* 1. Overview & Intuition + 2. Step-by-Step Explanation */}
        <div className="grid gap-5 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <BookOpen className="h-4 w-4" />
              1. Overview &amp; Intuition
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeGuide.overviewAndIntuition}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-4 w-4" />
              2. Step-by-Step Explanation
            </h3>
            <ol className="mt-3 space-y-3">
              {activeGuide.stepByStepExplanation.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* 3. Key Rules / Formulas */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            3. Key Rules &amp; Formulas
          </h3>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {activeGuide.keyFormulasOrRules.map((rule) => (
              <div
                key={rule.label}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                  {rule.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {rule.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Common Mistakes */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-900/60 dark:bg-amber-950/25">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4" />
            4. Common Mistakes &amp; Placement Traps
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-amber-950 dark:text-amber-100">
            {activeGuide.shortcutsOrTraps.map((trap, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{trap}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Worked Examples & Optional Code Trace */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Lightbulb className="h-4 w-4" />
            5. Worked Examples ({activeGuide.workedExamples.length})
          </h3>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {activeGuide.workedExamples.map((ex, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Example {idx + 1}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {ex.problem}
                  </p>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {ex.steps.map((s, sIdx) => (
                      <li key={sIdx}>{s}</li>
                    ))}
                  </ol>
                </div>
                <div className="mt-4">
                  <span className="inline-block rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    Answer: {ex.answer}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {activeGuide.codeExample && (
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5" />
                  {activeGuide.codeExample.language} Trace Walkthrough
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
                <code>{activeGuide.codeExample.snippet}</code>
              </pre>
              <div className="border-t border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs text-slate-300">
                <span className="font-bold text-emerald-400">Takeaway: </span>
                {activeGuide.codeExample.takeaway}
              </div>
            </div>
          )}
        </section>

        {/* 6. Curated Video Lectures */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Video className="h-4 w-4" />
                6. Curated Video Lectures
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Watch directly on YouTube or preview inside the optional inline player.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {activeGuide.videoLectures.map((vid) => {
              const isPlayerOpen = activeEmbedVideoId === vid.id;
              return (
                <div
                  key={vid.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      <span className="rounded-md bg-white px-2 py-0.5 text-indigo-700 shadow-2xs dark:bg-slate-900 dark:text-indigo-300">
                        {vid.channel}
                      </span>
                      <span>{vid.duration}</span>
                    </div>
                    <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                      {vid.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      <span className="font-semibold">Focus: </span>
                      {vid.focusArea}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={vid.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-rose-700"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Watch on YouTube
                    </a>

                    {vid.embedUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveEmbedVideoId(isPlayerOpen ? null : vid.id)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <PlayCircle className="h-3.5 w-3.5 text-indigo-500" />
                        {isPlayerOpen ? 'Hide Player' : 'Embed Player'}
                      </button>
                    )}
                  </div>

                  {isPlayerOpen && vid.embedUrl && (
                    <div className="mt-4 space-y-2">
                      <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-black dark:border-slate-700">
                        <iframe
                          src={vid.embedUrl}
                          title={vid.title}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        If embedding is blocked by your network or video owner,{' '}
                        <a
                          href={vid.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-indigo-600 underline dark:text-indigo-400"
                        >
                          open directly on YouTube
                        </a>
                        .
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. Personal Notes (localStorage persisted) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                <FileEdit className="h-4 w-4 text-indigo-500" />
                7. My Personal Notes ({activeGuide.topic})
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Jot down your own shortcuts, mistakes from mock tests, or interview talking points. Saved automatically in your browser.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {noteSavedFeedback && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Check className="h-3.5 w-3.5" /> Saved
                </span>
              )}
              <button
                type="button"
                onClick={handleSaveNote}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                <Save className="h-3.5 w-3.5" /> Save Notes
              </button>
            </div>
          </div>

          <textarea
            rows={4}
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            onBlur={handleSaveNote}
            placeholder={`Write your personal notes or edge cases for ${activeGuide.topic}...`}
            className="mt-3 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:bg-slate-900"
          />
        </section>

        {/* Bottom Prev / Next Navigation */}
        <div className="flex items-center justify-between gap-3 pt-2">
          {prevGuide ? (
            <button
              type="button"
              onClick={() => setActiveGuideId(prevGuide.id)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="truncate max-w-[180px] sm:max-w-xs">
                Prev: {prevGuide.topic}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextGuide && (
            <button
              type="button"
              onClick={() => setActiveGuideId(nextGuide.id)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <span className="truncate max-w-[180px] sm:max-w-xs">
                Next: {nextGuide.topic}
              </span>
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // ==================== BROWSE & QUICK REVISION VIEW ====================
  return (
    <div className="space-y-6">
      {/* Header & Revision Progress */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Learn &amp; Revision Hub
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Learn From Scratch, Watch Lectures &amp; Revise
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Open any topic for step-by-step explanations, worked examples, video lectures, and personal notes — or expand quick revision cards.
          </p>
        </div>

        <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:w-72">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-300">Revision Progress</span>
            <span className="text-indigo-600 dark:text-indigo-400">
              {revisedCount} / {STUDY_GUIDES.length} ({revisionPct}%)
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${revisionPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts, formulas, DBMS, deadlocks, binary search, or your notes..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>

          <div className="inline-flex self-start rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['all', 'All'],
                ['pending', 'To Revise'],
                ['revised', 'Revised'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setStatusFilter(id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Track Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleSelectTrack('all')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
              selectedTrack === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            All Pillars ({STUDY_GUIDES.length})
          </button>

          {ALL_TRACKS.map((track) => {
            const guidesInTrack = STUDY_GUIDES.filter((g) => g.track === track);
            const revisedInTrack = guidesInTrack.filter((g) =>
              revisedGuideIds.includes(g.id)
            ).length;
            const active = selectedTrack === track;

            return (
              <button
                key={track}
                type="button"
                onClick={() => handleSelectTrack(track)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {TRACK_META[track].label} ({revisedInTrack}/{guidesInTrack.length})
              </button>
            );
          })}
        </div>

        {/* Topic Sub-Filters */}
        {availableTopics.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Topics:
            </span>
            <button
              type="button"
              onClick={() => setSelectedTopic('all')}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                selectedTopic === 'all'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              All
            </button>
            {availableTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                  selectedTopic === topic
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Study Cards */}
      {filteredGuides.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <BookOpen className="mx-auto h-7 w-7 text-slate-400" />
          <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            No study topics match your filters.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try clearing the search query or switching back to All Pillars.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredGuides.map((guide) => {
            const isRevised = revisedGuideIds.includes(guide.id);
            const hasPersonalNote = Boolean(personalNotes[guide.id]?.trim());
            const isQuickOpen = Boolean(quickExpandedIds[guide.id]);
            const matchingQs =
              questionCountByTopic.get(`${guide.track}::${guide.topic}`) ?? 0;

            return (
              <article
                key={guide.id}
                className={`rounded-2xl border bg-white shadow-xs transition dark:bg-slate-900 ${
                  isRevised
                    ? 'border-emerald-200 dark:border-emerald-900/60'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="p-5">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          {TRACK_META[guide.track].shortLabel}
                        </span>
                        <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {guide.topic}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Clock className="h-3 w-3" /> {guide.estimatedReadMinutes} min
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Video className="h-3 w-3" /> {guide.videoLectures.length} video(s)
                        </span>
                        {hasPersonalNote && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                            <StickyNote className="h-3 w-3" /> Notes saved
                          </span>
                        )}
                        {isRevised && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" /> Revised
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-lg font-bold tracking-tight">
                        <button
                          type="button"
                          onClick={() => setActiveGuideId(guide.id)}
                          className="text-left hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          {guide.title}
                        </button>
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                        {guide.summary}
                      </p>
                    </div>

                    {/* Card Actions */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveGuideId(guide.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Open Full Lesson
                      </button>

                      <button
                        type="button"
                        onClick={() => onPracticeTopic(guide.track, guide.topic)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-indigo-700"
                      >
                        Practice Topic{matchingQs > 0 ? ` (${matchingQs})` : ''}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleRevised(guide.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          isRevised
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {isRevised ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Revised
                          </>
                        ) : (
                          <>
                            <Circle className="h-3.5 w-3.5" /> Mark as Revised
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleQuickExpand(guide.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {isQuickOpen ? (
                          <>
                            Hide Cheat Sheet <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            Cheat Sheet <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Inline Quick Revision Sheet */}
                {isQuickOpen && (
                  <div className="space-y-3 border-t border-slate-100 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-800/30">
                    <div className="grid gap-2.5 md:grid-cols-3">
                      {guide.keyFormulasOrRules.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/25">
                      <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
                        Key Traps:
                      </p>
                      <ul className="mt-1 space-y-1 text-xs text-amber-950 dark:text-amber-100">
                        {guide.shortcutsOrTraps.map((trap, i) => (
                          <li key={i}>• {trap}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

