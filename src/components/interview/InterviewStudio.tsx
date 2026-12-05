import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { INTERVIEW_MODE_META, INTERVIEW_PROMPTS } from '../../data/interviewPrompts';
import { useSpeech } from '../../hooks/useSpeech';
import type {
  InterviewMode,
  InterviewPrompt,
  InterviewSession,
  InterviewTurn,
} from '../../types/placement';
import { formatDuration } from '../../utils/analytics';
import { evaluateInterviewAnswer } from '../../utils/interviewEvaluator';

interface InterviewStudioProps {
  speechRate: number;
  autoSpeakPrompts: boolean;
  onUpdateSpeechPrefs: (patch: { speechRate?: number; autoSpeakPrompts?: boolean }) => void;
  onSaveSession: (session: InterviewSession) => void;
}

const MODES: InterviewMode[] = ['hr', 'technical', 'gd-rapid'];

function buildInitialSession(prompt: InterviewPrompt): InterviewSession {
  const now = new Date().toISOString();
  return {
    id: `int-${Date.now()}`,
    promptId: prompt.id,
    mode: prompt.mode,
    questionTitle: prompt.question,
    startedAt: now,
    updatedAt: now,
    averageRubricScore: null,
    turns: [
      {
        id: `turn-init-${Date.now()}`,
        role: 'interviewer',
        content: prompt.question,
        timestamp: now,
      },
    ],
  };
}

export const InterviewStudio: React.FC<InterviewStudioProps> = ({
  speechRate,
  autoSpeakPrompts,
  onUpdateSpeechPrefs,
  onSaveSession,
}) => {
  const [selectedMode, setSelectedMode] = useState<InterviewMode>('hr');
  const modePrompts = useMemo(
    () => INTERVIEW_PROMPTS.filter((p) => p.mode === selectedMode),
    [selectedMode]
  );

  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    () => INTERVIEW_PROMPTS.find((p) => p.mode === 'hr')?.id ?? INTERVIEW_PROMPTS[0].id
  );

  const activePrompt = useMemo(
    () =>
      INTERVIEW_PROMPTS.find((p) => p.id === selectedPromptId) ??
      modePrompts[0] ??
      INTERVIEW_PROMPTS[0],
    [selectedPromptId, modePrompts]
  );

  const [session, setSession] = useState<InterviewSession>(() =>
    buildInitialSession(activePrompt)
  );
  const [draft, setDraft] = useState('');
  const [usedVoiceInTurn, setUsedVoiceInTurn] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [showTips, setShowTips] = useState(true);
  const [turnElapsed, setTurnElapsed] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const {
    sttSupported,
    ttsSupported,
    isListening,
    interimTranscript,
    speechError,
    isSpeaking,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    clearSpeechError,
  } = useSpeech(speechRate);

  const startFreshPrompt = (prompt: InterviewPrompt) => {
    stopListening();
    stopSpeaking();
    const fresh = buildInitialSession(prompt);
    setSession(fresh);
    setDraft('');
    setUsedVoiceInTurn(false);
    setShowSample(false);
    setTurnElapsed(0);
    setTimerActive(false);

    if (autoSpeakPrompts && ttsSupported) {
      speak(prompt.question);
    }
  };

  const handleModeChange = (mode: InterviewMode) => {
    setSelectedMode(mode);
    const first = INTERVIEW_PROMPTS.find((p) => p.mode === mode);
    if (first) {
      setSelectedPromptId(first.id);
      startFreshPrompt(first);
    }
  };

  const handlePromptSelect = (prompt: InterviewPrompt) => {
    setSelectedPromptId(prompt.id);
    startFreshPrompt(prompt);
  };

  // Speaking / rapid-response timer
  useEffect(() => {
    if (!timerActive) return;
    const id = window.setInterval(() => {
      setTurnElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.turns.length]);

  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
      return;
    }
    setTimerActive(true);
    setUsedVoiceInTurn(true);
    startListening((chunk) => {
      setDraft((prev) => (prev ? `${prev.trim()} ${chunk}` : chunk));
    });
  };

  const handleDraftChange = (val: string) => {
    if (!timerActive && val.trim().length > 0) {
      setTimerActive(true);
    }
    setDraft(val);
  };

  const handleSubmitResponse = () => {
    const cleanText = draft.trim();
    if (!cleanText) return;

    stopListening();
    setTimerActive(false);

    const priorCandidateTurns = session.turns.filter(
      (t) => t.role === 'candidate'
    ).length;

    const evaluation = evaluateInterviewAnswer(
      cleanText,
      activePrompt,
      priorCandidateTurns
    );

    const now = new Date().toISOString();
    const candidateTurn: InterviewTurn = {
      id: `turn-cand-${Date.now()}`,
      role: 'candidate',
      content: cleanText,
      timestamp: now,
      inputMethod: usedVoiceInTurn ? 'voice' : 'text',
      responseSeconds: turnElapsed,
      evaluation,
    };

    const followUpTurn: InterviewTurn = {
      id: `turn-int-${Date.now() + 1}`,
      role: 'interviewer',
      content: evaluation.followUpQuestion,
      timestamp: new Date(Date.now() + 50).toISOString(),
    };

    const updatedTurns = [...session.turns, candidateTurn, followUpTurn];

    // Compute honest average rubric across candidate turns
    const turnAverages = updatedTurns
      .filter((t) => t.evaluation)
      .map((t) => {
        const dims = t.evaluation!.dimensions;
        return dims.reduce((sum, d) => sum + d.score, 0) / dims.length;
      });

    const avgRubric =
      turnAverages.length > 0
        ? Number(
            (
              turnAverages.reduce((a, b) => a + b, 0) / turnAverages.length
            ).toFixed(1)
          )
        : null;

    const updatedSession: InterviewSession = {
      ...session,
      updatedAt: now,
      turns: updatedTurns,
      averageRubricScore: avgRubric,
    };

    setSession(updatedSession);
    onSaveSession(updatedSession);

    setDraft('');
    setUsedVoiceInTurn(false);
    setTurnElapsed(0);

    if (autoSpeakPrompts && ttsSupported) {
      speak(`${evaluation.overallSummary} Next follow-up: ${evaluation.followUpQuestion}`);
    }
  };

  const timeProgressPct = Math.min(
    100,
    Math.round((turnElapsed / activePrompt.recommendedSeconds) * 100)
  );
  const isOverTime = turnElapsed > activePrompt.recommendedSeconds;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Conversation &amp; Interview Practice Studio
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            Speak Clearly, Defend Projects &amp; Structure Answers
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Practice out loud via Web Speech voice dictation or text chat with grounded STAR, technical, and conciseness feedback.
          </p>
        </div>

        {/* Speech Preferences */}
        <div className="flex flex-wrap items-center gap-2">
          {ttsSupported && (
            <>
              <button
                type="button"
                onClick={() =>
                  onUpdateSpeechPrefs({ autoSpeakPrompts: !autoSpeakPrompts })
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  autoSpeakPrompts
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {autoSpeakPrompts ? (
                  <Volume2 className="h-3.5 w-3.5" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
                Auto-Speak: {autoSpeakPrompts ? 'On' : 'Off'}
              </button>

              <select
                aria-label="Speech playback speed"
                value={speechRate}
                onChange={(e) =>
                  onUpdateSpeechPrefs({ speechRate: Number(e.target.value) })
                }
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value={0.9}>0.9x Voice</option>
                <option value={1}>1.0x Voice</option>
                <option value={1.15}>1.15x Voice</option>
              </select>
            </>
          )}
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="grid gap-3 md:grid-cols-3">
        {MODES.map((mode) => {
          const meta = INTERVIEW_MODE_META[mode];
          const active = selectedMode === mode;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => handleModeChange(mode)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-indigo-500 bg-indigo-50/70 shadow-xs dark:border-indigo-500 dark:bg-indigo-950/40'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <p className="text-sm font-bold">{meta.label}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {meta.description}
              </p>
              <p className="mt-2 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                Framework: {meta.structureName}
              </p>
            </button>
          );
        })}
      </div>

      {/* Browser Speech Capability Notice */}
      {(!sttSupported || !ttsSupported) && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            {!sttSupported &&
              'Speech-to-Text microphone dictation is not supported in this browser environment (Chrome/Edge provide best Web Speech support). '}
            {!ttsSupported &&
              'Text-to-Speech audio playback is unavailable here. '}
            Full text-based interview simulation, pacing timer, and structured feedback work seamlessly.
          </p>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Scenario Selector & Tips */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Select Prompt ({modePrompts.length})
            </h3>
            <div className="mt-3 space-y-2">
              {modePrompts.map((p) => {
                const isSelected = p.id === activePrompt.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePromptSelect(p)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/60 dark:border-indigo-500 dark:bg-indigo-950/40'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                        {p.category}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        ~{p.recommendedSeconds}s
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {p.question}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Coaching Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setShowTips((v) => !v)}
              className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              <span className="flex items-center gap-1.5">
                <HelpCircle className="h-3.5 w-3.5 text-indigo-500" />
                Interviewer Expectations
              </span>
              <span>{showTips ? 'Hide' : 'Show'}</span>
            </button>

            {showTips && (
              <div className="mt-3 space-y-3 text-xs">
                <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                  {activePrompt.contextTip}
                </p>

                <div>
                  <p className="font-bold text-slate-700 dark:text-slate-200">
                    Key Points Evaluated:
                  </p>
                  <ul className="mt-1.5 space-y-1 text-slate-600 dark:text-slate-400">
                    {activePrompt.keyPoints.map((kp) => (
                      <li key={kp.label} className="flex items-start gap-1.5">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                        <span>{kp.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowSample((v) => !v)}
                    className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {showSample ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Hide Sample Framing
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Peek Sample Strong Framing
                      </>
                    )}
                  </button>
                  {showSample && (
                    <p className="mt-2 rounded-xl bg-slate-50 p-3 leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      {activePrompt.sampleStrongStructure}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Simulator Conversation & Feedback */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          {/* Session Top Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-indigo-500" />
              <span className="text-xs font-bold">
                {activePrompt.category} · {activePrompt.companyStyle}
              </span>
              {session.averageRubricScore !== null && (
                <span className="rounded-lg bg-indigo-100 px-2 py-0.5 text-xs font-bold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                  Session Avg: {session.averageRubricScore}/5
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {isSpeaking && (
                <button
                  type="button"
                  onClick={stopSpeaking}
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
                >
                  <VolumeX className="h-3.5 w-3.5" /> Stop Audio
                </button>
              )}
              <button
                type="button"
                onClick={() => startFreshPrompt(activePrompt)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Turn
              </button>
            </div>
          </div>

          {/* Transcript & Evaluations */}
          <div className="max-h-[520px] flex-1 space-y-4 overflow-y-auto p-5">
            {session.turns.map((turn) => {
              if (turn.role === 'interviewer') {
                return (
                  <div key={turn.id} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-xs font-bold text-white">
                      AI
                    </div>
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          Interviewer
                        </span>
                        {ttsSupported && (
                          <button
                            type="button"
                            onClick={() => speak(turn.content)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400"
                          >
                            <Volume2 className="h-3.5 w-3.5" /> Listen
                          </button>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                        {turn.content}
                      </p>
                    </div>
                  </div>
                );
              }

              const ev = turn.evaluation;
              return (
                <div key={turn.id} className="space-y-3">
                  {/* Candidate Bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-indigo-600 p-4 text-white shadow-xs">
                      <div className="flex items-center justify-between gap-3 text-[11px] text-indigo-100">
                        <span className="font-semibold uppercase tracking-wider">
                          Your Answer ({turn.inputMethod === 'voice' ? 'Voice + Text' : 'Text'})
                        </span>
                        {typeof turn.responseSeconds === 'number' && turn.responseSeconds > 0 && (
                          <span>{formatDuration(turn.responseSeconds)}</span>
                        )}
                      </div>
                      <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">
                        {turn.content}
                      </p>
                    </div>
                  </div>

                  {/* Structured Post-Answer Evaluation */}
                  {ev && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-amber-500" />
                          <span className="text-xs font-bold">
                            Structured Communication &amp; Content Feedback
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span>{ev.wordCount} words</span>
                          <span>·</span>
                          <span>{ev.fillerWordCount} filler(s)</span>
                          {ttsSupported && (
                            <button
                              type="button"
                              onClick={() =>
                                speak(
                                  `${ev.overallSummary} Improvements: ${ev.improvements.join(' ')}`
                                )
                              }
                              className="ml-1 inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                            >
                              <Volume2 className="h-3.5 w-3.5" /> Read Feedback
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                        {ev.overallSummary}
                      </p>

                      {/* 4 Rubric Dimensions */}
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {ev.dimensions.map((dim) => {
                          const color =
                            dim.score >= 4
                              ? 'text-emerald-700 bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/60'
                              : dim.score === 3
                                ? 'text-amber-700 bg-amber-100 dark:text-amber-300 dark:bg-amber-950/60'
                                : 'text-rose-700 bg-rose-100 dark:text-rose-300 dark:bg-rose-950/60';
                          return (
                            <div
                              key={dim.name}
                              className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold">{dim.name}</span>
                                <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${color}`}>
                                  {dim.score}/{dim.maxScore}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                                {dim.observation}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Covered vs Missed Points */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {ev.coveredPoints.map((pt) => (
                          <span
                            key={pt}
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          >
                            <CheckCircle2 className="h-3 w-3" /> {pt}
                          </span>
                        ))}
                        {ev.missedPoints.map((pt) => (
                          <span
                            key={pt}
                            className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                          >
                            Missed: {pt}
                          </span>
                        ))}
                      </div>

                      {/* Concrete Improvements */}
                      <div className="mt-3 border-t border-slate-200 pt-2.5 dark:border-slate-700">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Actionable Next Steps
                        </p>
                        <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                          {ev.improvements.map((imp, idx) => (
                            <li key={idx}>• {imp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          {/* Input Composer */}
          <div className="border-t border-slate-200 p-4 dark:border-slate-800">
            {/* Pacing / Rapid-Response Timer Strip */}
            <div className="mb-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Clock
                  className={`h-3.5 w-3.5 ${
                    isOverTime ? 'text-rose-500' : 'text-slate-400'
                  }`}
                />
                <span
                  className={`font-mono font-semibold ${
                    isOverTime
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {formatDuration(turnElapsed)} / {formatDuration(activePrompt.recommendedSeconds)}
                </span>
                {selectedMode === 'gd-rapid' && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    RAPID PACE
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {draft.trim() ? `${draft.trim().split(/\s+/).length} words` : '0 words'}
              </span>
            </div>

            <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-full transition-all duration-300 ${
                  isOverTime ? 'bg-rose-500' : 'bg-indigo-500'
                }`}
                style={{ width: `${timeProgressPct}%` }}
              />
            </div>

            {speechError && (
              <div className="mb-2.5 flex items-center justify-between rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                <span>{speechError}</span>
                <button
                  type="button"
                  onClick={clearSpeechError}
                  className="font-semibold underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            {isListening && (
              <div className="mb-2.5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
                <span className="font-semibold">Listening...</span>
                <span className="truncate italic opacity-80">
                  {interimTranscript || 'Speak your answer clearly into your microphone'}
                </span>
              </div>
            )}

            <textarea
              rows={4}
              value={draft}
              onChange={(e) => handleDraftChange(e.target.value)}
              placeholder="Type your response here, or click 'Speak Answer' to dictate aloud..."
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:bg-slate-900"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!sttSupported}
                  onClick={handleToggleMic}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    isListening
                      ? 'border-rose-500 bg-rose-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {isListening ? (
                    <>
                      <MicOff className="h-4 w-4" /> Stop Mic
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />{' '}
                      Speak Answer
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                disabled={!draft.trim()}
                onClick={handleSubmitResponse}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" /> Submit &amp; Get Feedback
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
