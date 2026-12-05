import type {
  AnswerEvaluation,
  InterviewPrompt,
  RubricDimension,
} from '../types/placement';

const FILLER_PHRASES = [
  'um',
  'uh',
  'like',
  'basically',
  'actually',
  'you know',
  'kind of',
  'sort of',
  'literally',
  'stuff like that',
];

function countMatches(text: string, patterns: string[]): number {
  let count = 0;
  for (const p of patterns) {
    const escaped = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(text)) count += 1;
  }
  return count;
}

export function evaluateInterviewAnswer(
  answerText: string,
  prompt: InterviewPrompt,
  previousFollowUpCount = 0
): AnswerEvaluation {
  const trimmed = answerText.trim();
  const lower = trimmed.toLowerCase();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const sentences = trimmed
    ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 3)
    : [];

  // Detect filler words
  const fillerWordsFound: string[] = [];
  let fillerWordCount = 0;
  for (const filler of FILLER_PHRASES) {
    const escaped = filler.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
    const matches = lower.match(regex);
    if (matches && matches.length > 0) {
      fillerWordCount += matches.length;
      fillerWordsFound.push(`${filler} (${matches.length})`);
    }
  }

  // Evaluate expected key points
  const coveredPoints: string[] = [];
  const missedPoints: string[] = [];
  for (const kp of prompt.keyPoints) {
    const matched = kp.keywords.some((kw) => lower.includes(kw.toLowerCase()));
    if (matched) {
      coveredPoints.push(kp.label);
    } else {
      missedPoints.push(kp.label);
    }
  }

  // 1. Clarity score (1..5)
  let clarityScore = 1;
  let clarityObs = '';
  const fillerRatio = wordCount > 0 ? fillerWordCount / wordCount : 0;

  if (wordCount < 20) {
    clarityScore = 1;
    clarityObs = `Only ${wordCount} words — too brief for an interviewer to evaluate reasoning or communication clarity.`;
  } else if (wordCount < 45) {
    clarityScore = 2;
    clarityObs = `Short response (${wordCount} words). Clearer multi-sentence pacing is needed.`;
  } else {
    clarityScore = 3;
    if (sentences.length >= 3) clarityScore += 1;
    if (fillerRatio <= 0.03 && wordCount >= 55) clarityScore += 1;
    if (fillerRatio > 0.06) clarityScore = Math.max(2, clarityScore - 1);
    clarityObs =
      fillerWordCount > 0
        ? `${sentences.length} structured sentence(s), ${fillerWordCount} filler phrase(s) detected (${fillerWordsFound.join(', ')}).`
        : `${sentences.length} clear sentence(s) with zero verbal fillers detected.`;
  }

  // 2. Structure score (1..5)
  let structureScore = 1;
  let structureObs = '';
  let suggestedFrameworkTip = '';

  if (prompt.expectedStructure === 'STAR') {
    const hasS =
      countMatches(lower, [
        'when',
        'during',
        'while',
        'project',
        'internship',
        'college',
        'hackathon',
        'semester',
        'team',
      ]) > 0;
    const hasT =
      countMatches(lower, [
        'responsible',
        'goal',
        'task',
        'needed to',
        'had to',
        'challenge',
        'role',
        'problem',
      ]) > 0;
    const hasA =
      countMatches(lower, [
        'built',
        'designed',
        'implemented',
        'discussed',
        'tested',
        'debugged',
        'created',
        'proposed',
        'compared',
        'adopted',
        'started',
        'analyzed',
      ]) > 0;
    const hasR =
      countMatches(lower, [
        'result',
        'improved',
        'reduced',
        'increased',
        'delivered',
        'learned',
        'outcome',
        'achieved',
        'dropped',
        'saved',
        'on time',
        'success',
      ]) > 0;

    const partsPresent = [hasS, hasT, hasA, hasR].filter(Boolean).length;
    structureScore = wordCount < 25 ? 1 : Math.min(5, partsPresent + 1);
    const missingStar: string[] = [];
    if (!hasS) missingStar.push('Situation');
    if (!hasT) missingStar.push('Task/Goal');
    if (!hasA) missingStar.push('Specific Action');
    if (!hasR) missingStar.push('Result/Learning');

    structureObs =
      missingStar.length === 0
        ? 'All four STAR components (Situation, Task, Action, Result) are clearly signaled.'
        : `STAR check: missing explicit ${missingStar.join(', ')} cue(s).`;
    suggestedFrameworkTip =
      'Anchor behavioral answers in STAR: 1 sentence Context/Task → 2 sentences Your Action → 1 sentence Measurable Result or Lesson.';
  } else if (prompt.expectedStructure === 'TECH-DEFENSE') {
    const hasContext =
      countMatches(lower, [
        'problem',
        'built',
        'system',
        'api',
        'database',
        'query',
        'architecture',
        'feature',
        'bug',
      ]) > 0;
    const hasTradeoff =
      countMatches(lower, [
        'because',
        'trade-off',
        'tradeoff',
        'instead',
        'versus',
        'vs',
        'latency',
        'overhead',
        'complexity',
        'root cause',
        'isolated',
      ]) > 0;
    const hasVerify =
      countMatches(lower, [
        'test',
        'verified',
        'scale',
        'bottleneck',
        'edge case',
        'metric',
        'benchmark',
        'monitor',
        'prevent',
        'write',
      ]) > 0;

    const hits = [hasContext, hasTradeoff, hasVerify].filter(Boolean).length;
    structureScore =
      wordCount < 25 ? 1 : hits === 3 ? 5 : hits === 2 ? 4 : hits === 1 ? 2 : 1;
    const missingTech: string[] = [];
    if (!hasContext) missingTech.push('Problem/System Context');
    if (!hasTradeoff) missingTech.push('Trade-off or Root-Cause Reasoning');
    if (!hasVerify) missingTech.push('Verification / Scale / Downsides');

    structureObs =
      missingTech.length === 0
        ? 'Strong technical defense flow: context, reasoning/trade-offs, and verification/limits are all addressed.'
        : `Missing technical defense pillar(s): ${missingTech.join(', ')}.`;
    suggestedFrameworkTip =
      'Structure technical answers as: Problem & Flow → Design Choice / Trade-off ("why A over B") → Bottleneck / Verification.';
  } else {
    // GD-RAPID
    const hasStance =
      countMatches(lower, [
        'believe',
        'think',
        'both',
        'balanced',
        'agree',
        'disagree',
        'first',
        'priority',
        'primarily',
      ]) > 0;
    const hasEvidence =
      countMatches(lower, [
        'because',
        'for example',
        'second',
        'however',
        'while',
        'on the other hand',
        'therefore',
      ]) > 0;
    const hasWrap =
      countMatches(lower, [
        'therefore',
        'overall',
        'summary',
        'conclude',
        'ultimately',
        'third',
        'verify',
      ]) > 0;

    const hits = [hasStance, hasEvidence, hasWrap].filter(Boolean).length;
    structureScore =
      wordCount < 20 ? 1 : hits === 3 ? 5 : hits === 2 ? 4 : hits === 1 ? 2 : 1;
    structureObs =
      hits === 3
        ? 'Well-paced rapid argument with opening stance, supporting reasoning, and wrap-up.'
        : 'Rapid answers work best with an explicit opening stance, 2 crisp reasons, and a 1-line conclusion.';
    suggestedFrameworkTip =
      'In 60-second GD/rapid turns, state your stance in sentence 1, give 2 concrete points, and close with a balanced conclusion.';
  }

  // 3. Key Points Coverage (1..5)
  const totalPts = prompt.keyPoints.length || 1;
  const coverageRatio = coveredPoints.length / totalPts;
  let keyPointsScore = 1;
  if (coverageRatio >= 0.99 && wordCount >= 40) keyPointsScore = 5;
  else if (coverageRatio >= 0.66) keyPointsScore = 4;
  else if (coverageRatio >= 0.33) keyPointsScore = 2;
  else keyPointsScore = 1;

  const keyPointsObs = `${coveredPoints.length} of ${totalPts} expected concept(s) addressed.${
    missedPoints.length > 0 ? ` Missed: ${missedPoints.join('; ')}.` : ''
  }`;

  // 4. Conciseness & Pacing (1..5)
  const targetMin = prompt.expectedStructure === 'GD-RAPID' ? 45 : 55;
  const targetMax = prompt.expectedStructure === 'GD-RAPID' ? 145 : 220;
  let concisenessScore = 3;
  let concisenessObs = '';

  if (wordCount < 25) {
    concisenessScore = 1;
    concisenessObs = `Too sparse (${wordCount} words). Aim for ${targetMin}–${targetMax} words to avoid sounding unprepared.`;
  } else if (wordCount < targetMin) {
    concisenessScore = 2;
    concisenessObs = `Slightly under-explained (${wordCount} words vs target ${targetMin}–${targetMax}). Add one concrete example or metric.`;
  } else if (wordCount <= targetMax) {
    concisenessScore = fillerWordCount <= 2 ? 5 : 4;
    concisenessObs = `Well-paced length (${wordCount} words) for a ~${prompt.recommendedSeconds}s spoken turn.`;
  } else {
    concisenessScore = 3;
    concisenessObs = `Long response (${wordCount} words). Trim repetition to stay crisp within ${prompt.recommendedSeconds}s.`;
  }

  const dimensions: RubricDimension[] = [
    {
      name: 'Clarity',
      score: clarityScore,
      maxScore: 5,
      observation: clarityObs,
    },
    {
      name: 'Structure',
      score: structureScore,
      maxScore: 5,
      observation: structureObs,
    },
    {
      name: 'Key Points',
      score: keyPointsScore,
      maxScore: 5,
      observation: keyPointsObs,
    },
    {
      name: 'Conciseness',
      score: concisenessScore,
      maxScore: 5,
      observation: concisenessObs,
    },
  ];

  // Actionable improvements
  const improvements: string[] = [];
  if (wordCount < targetMin) {
    improvements.push(
      `Expand with concrete detail (target ${targetMin}–${targetMax} words); right now it reads like an outline rather than a spoken answer.`
    );
  }
  if (missedPoints.length > 0) {
    improvements.push(
      `Explicitly cover: ${missedPoints.join(', ')}.`
    );
  }
  if (fillerWordCount > 0) {
    improvements.push(
      `Replace filler phrases (${fillerWordsFound.join(', ')}) with a brief 1-second pause when speaking aloud.`
    );
  }
  if (structureScore < 4) {
    improvements.push(suggestedFrameworkTip);
  }
  if (wordCount > targetMax) {
    improvements.push(
      `Tighten phrasing by ~25% so interviewers don’t lose the main takeaway.`
    );
  }
  if (improvements.length === 0) {
    improvements.push(
      'Strong response. Next, test your delivery aloud without reading notes and prepare for the follow-up probe below.'
    );
  }

  const avg =
    dimensions.reduce((sum, d) => sum + d.score, 0) / dimensions.length;
  let overallSummary = '';
  if (avg >= 4.2) {
    overallSummary =
      'Clear, well-structured answer that hits the key placement expectations.';
  } else if (avg >= 3.0) {
    overallSummary =
      'Solid foundation, though tightening structure or adding missed points will make it much more convincing.';
  } else {
    overallSummary =
      'Needs more substance and explicit structure — treat the feedback points below as your rewrite checklist.';
  }

  // Pick follow-up question
  let followUpQuestion =
    prompt.followUpPrompts[
      previousFollowUpCount % Math.max(1, prompt.followUpPrompts.length)
    ] ?? 'Can you give a concrete metric or example to back up your main point?';

  if (missedPoints.length > 0 && previousFollowUpCount === 0) {
    followUpQuestion = `You didn't touch much on "${missedPoints[0]}" yet — how would you address that part directly?`;
  }

  return {
    wordCount,
    fillerWordCount,
    fillerWordsFound,
    coveredPoints,
    missedPoints,
    dimensions,
    overallSummary,
    improvements,
    suggestedFrameworkTip,
    followUpQuestion,
  };
}
