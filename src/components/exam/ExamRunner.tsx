import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Lightbulb,
  Send,
  XCircle,
} from 'lucide-react';
import { TRACK_META } from '../../data/questionBank';
import type {
  ExamConfig,
  Question,
  QuestionPaletteStatus,
  QuestionResult,
  TestAttempt,
} from '../../types/placement';
import { formatDuration } from '../../utils/analytics';

interface ExamRunnerProps {
  config: ExamConfig;
  questions: Question[];
  bookmarkedIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onComplete: (attempt: TestAttempt) => void;
  onCancel: () => void;
}

export const ExamRunner: React.FC<ExamRunnerProps> = ({
  config,
  questions,
  bookmarkedIds,
  onToggleBookmark,
  onComplete,
  onCancel,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>(() =>
    questions[0] ? { [questions[0].id]: true } : {}
  );
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [checkedPractice, setCheckedPractice] = useState<Record<string, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(config.durationMinutes * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  const startedAtRef = useRef<string>(new Date().toISOString());
  const perQuestionTimeRef = useRef<Record<string, number>>({});
  const hasSubmittedRef = useRef(false);

  const currentQuestion = questions[currentIdx];

  const buildAndSubmit = useCallback(
    (autoSubmitted: boolean) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;

      const results: QuestionResult[] = questions.map((q) => {
        const selected = answers[q.id] ?? null;
        const isCorrect = selected !== null && selected === q.correctIndex;
        return {
          questionId: q.id,
          track: q.track,
          topic: q.topic,
          selectedIndex: selected,
          correctIndex: q.correctIndex,
          isCorrect,
          markedForReview: Boolean(marked[q.id]),
          timeSpentSeconds: perQuestionTimeRef.current[q.id] ?? 0,
        };
      });

      const attemptedCount = results.filter((r) => r.selectedIndex !== null).length;
      const correctCount = results.filter((r) => r.isCorrect).length;
      const accuracy =
        questions.length > 0
          ? Math.round((correctCount / questions.length) * 100)
          : 0;

      const attempt: TestAttempt = {
        id: `att-${Date.now()}`,
        title: config.title,
        mode: config.mode,
        tracks: config.tracks,
        startedAt: startedAtRef.current,
        completedAt: new Date().toISOString(),
        durationSeconds: elapsedSeconds,
        totalQuestions: questions.length,
        attemptedCount,
        correctCount,
        accuracy,
        autoSubmitted,
        results,
      };

      onComplete(attempt);
    },
    [answers, config, elapsedSeconds, marked, onComplete, questions]
  );

  // Timer tick
  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (currentQuestion) {
        perQuestionTimeRef.current[currentQuestion.id] =
          (perQuestionTimeRef.current[currentQuestion.id] ?? 0) + 1;
      }

      if (config.mode === 'timed') {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [config.mode, currentQuestion]);

  // Trigger auto-submit cleanly when countdown hits 0
  useEffect(() => {
    if (config.mode === 'timed' && timeLeft === 0 && !hasSubmittedRef.current) {
      buildAndSubmit(true);
    }
  }, [config.mode, timeLeft, buildAndSubmit]);

  const goToIndex = (index: number) => {
    const target = questions[index];
    if (!target) return;
    setCurrentIdx(index);
    setVisited((prev) => ({ ...prev, [target.id]: true }));
  };

  const getStatus = (q: Question): QuestionPaletteStatus => {
    const isAnswered = answers[q.id] !== undefined && answers[q.id] !== null;
    const isMarked = Boolean(marked[q.id]);
    const isVisited = Boolean(visited[q.id]);

    if (isAnswered && isMarked) return 'answered-marked';
    if (isMarked) return 'marked';
    if (isAnswered) return 'answered';
    if (isVisited) return 'not-answered';
    return 'not-visited';
  };

  const paletteCounts = useMemo(() => {
    const counts = {
      answered: 0,
      marked: 0,
      answeredMarked: 0,
      notAnswered: 0,
      notVisited: 0,
    };
    for (const q of questions) {
      const s = getStatus(q);
      if (s === 'answered') counts.answered += 1;
      else if (s === 'marked') counts.marked += 1;
      else if (s === 'answered-marked') counts.answeredMarked += 1;
      else if (s === 'not-answered') counts.notAnswered += 1;
      else counts.notVisited += 1;
    }
    return counts;
  }, [answers, marked, questions, visited]);

  if (!currentQuestion) {
    return null;
  }

  const selectedOption = answers[currentQuestion.id] ?? null;
  const isPracticeChecked =
    config.mode === 'practice' && Boolean(checkedPractice[currentQuestion.id]);
  const isHintShown = Boolean(revealedHints[currentQuestion.id]);
  const isBookmarked = bookmarkedIds.includes(currentQuestion.id);

  const selectOption = (optIndex: number) => {
    if (isPracticeChecked) return; // Lock after checking in practice mode
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIndex }));
  };

  const handleMarkAndNext = () => {
    setMarked((prev) => ({ ...prev, [currentQuestion.id]: true }));
    if (currentIdx < questions.length - 1) {
      goToIndex(currentIdx + 1);
    }
  };

  const timerColor =
    config.mode === 'timed'
      ? timeLeft <= 30
        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
        : timeLeft <= 120
          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
          : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
      : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300';

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            {config.mode === 'timed' ? 'TIMED EXAM MODE' : 'PRACTICE MODE'}
          </p>
          <h2 className="text-sm font-bold sm:text-base">{config.title}</h2>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold ${timerColor}`}
          >
            <Clock className="h-4 w-4" />
            {config.mode === 'timed'
              ? formatDuration(timeLeft)
              : formatDuration(elapsedSeconds)}
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Exit
          </button>

          <button
            type="button"
            onClick={() => setShowSubmitConfirm(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Send className="h-3.5 w-3.5" />
            {config.mode === 'timed' ? 'Submit Test' : 'Finish & Save'}
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Question Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          <div>
            {/* Meta Row */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Q {currentIdx + 1} / {questions.length}
                </span>
                <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                  {TRACK_META[currentQuestion.track].shortLabel} · {currentQuestion.topic}
                </span>
                <span className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold capitalize text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  {currentQuestion.difficulty}
                </span>
                {currentQuestion.companyTag && (
                  <span className="rounded-lg border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    {currentQuestion.companyTag}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleBookmark(currentQuestion.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  isBookmarked
                    ? 'border-amber-400 bg-amber-50 text-amber-700 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                {isBookmarked ? 'Saved' : 'Bookmark'}
              </button>
            </div>

            {/* Prompt */}
            <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
              {currentQuestion.prompt}
            </p>

            {/* Code Snippet */}
            {currentQuestion.codeSnippet && (
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100">
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <span>{currentQuestion.codeLanguage ?? 'code'}</span>
                  <span>Trace carefully</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
                  <code>{currentQuestion.codeSnippet}</code>
                </pre>
              </div>
            )}

            {/* Options */}
            <div className="mt-5 space-y-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === currentQuestion.correctIndex;

                let optionClasses =
                  'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700 dark:hover:bg-slate-800/60';

                if (isPracticeChecked) {
                  if (isCorrectOpt) {
                    optionClasses =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100';
                  } else if (isSelected && !isCorrectOpt) {
                    optionClasses =
                      'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-100';
                  }
                } else if (isSelected) {
                  optionClasses =
                    'border-indigo-600 bg-indigo-50 text-indigo-950 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-indigo-100';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectOption(idx)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${optionClasses}`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 text-sm leading-snug">{option}</span>
                    {isPracticeChecked && isCorrectOpt && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {isPracticeChecked && isSelected && !isCorrectOpt && (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Practice Mode Hint & Explanation */}
            {config.mode === 'practice' && (
              <div className="mt-5 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedHints((prev) => ({
                        ...prev,
                        [currentQuestion.id]: !prev[currentQuestion.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    {isHintShown ? 'Hide Hint' : 'Show Hint'}
                  </button>

                  <button
                    type="button"
                    disabled={selectedOption === null || isPracticeChecked}
                    onClick={() =>
                      setCheckedPractice((prev) => ({
                        ...prev,
                        [currentQuestion.id]: true,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Check Answer
                  </button>
                </div>

                {isHintShown && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
                    <span className="font-bold">Hint: </span>
                    {currentQuestion.hint}
                  </div>
                )}

                {isPracticeChecked && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-relaxed text-slate-800 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-slate-200">
                    <p className="font-bold text-emerald-800 dark:text-emerald-300">
                      Step-by-Step Explanation
                    </p>
                    <p className="mt-1">{currentQuestion.explanation}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap gap-2">
              {!isPracticeChecked && (
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: null }))
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Clear Response
                </button>
              )}

              {config.mode === 'timed' && (
                <button
                  type="button"
                  onClick={handleMarkAndNext}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-purple-300 bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-800 hover:bg-purple-100 dark:border-purple-700 dark:bg-purple-950/40 dark:text-purple-300"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Mark for Review &amp; Next
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => goToIndex(currentIdx - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <button
                type="button"
                disabled={currentIdx === questions.length - 1}
                onClick={() => goToIndex(currentIdx + 1)}
                className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Question Palette */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <h3 className="text-sm font-bold">Question Palette</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Jump to any question directly
          </p>

          <div className="mt-4 grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const status = getStatus(q);
              const isCurrent = idx === currentIdx;

              let style =
                'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300';
              if (status === 'answered') {
                style =
                  'border-emerald-500 bg-emerald-500 text-white';
              } else if (status === 'marked') {
                style =
                  'border-purple-500 bg-purple-500 text-white';
              } else if (status === 'answered-marked') {
                style =
                  'border-indigo-600 bg-indigo-600 text-white ring-2 ring-purple-300 dark:ring-purple-700';
              } else if (status === 'not-answered') {
                style =
                  'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  className={`relative flex h-10 items-center justify-center rounded-xl border text-xs font-bold transition ${style} ${
                    isCurrent ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-[11px] dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-emerald-500" />
              <span>Answered ({paletteCounts.answered})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-purple-500" />
              <span>Marked ({paletteCounts.marked})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-indigo-600" />
              <span>Ans + Marked ({paletteCounts.answeredMarked})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm border border-rose-300 bg-rose-100 dark:border-rose-800 dark:bg-rose-950" />
              <span>Skipped ({paletteCounts.notAnswered})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm border border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800" />
              <span>Unvisited ({paletteCounts.notVisited})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
              <div>
                <h3 className="text-base font-bold">Submit Assessment?</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Answered:{' '}
                  <strong>
                    {paletteCounts.answered + paletteCounts.answeredMarked} /{' '}
                    {questions.length}
                  </strong>
                  {' · '}Marked for Review:{' '}
                  <strong>{paletteCounts.marked + paletteCounts.answeredMarked}</strong>
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Continue Test
              </button>
              <button
                type="button"
                onClick={() => buildAndSubmit(false)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                Confirm &amp; View Solutions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
