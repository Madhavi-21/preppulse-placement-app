import { TRACK_META } from '../data/questionBank';
import type {
  PlacementStoreData,
  ReadinessSnapshot,
  TopicAccuracyStat,
  TrackAccuracyStat,
  TrackId,
} from '../types/placement';

const ALL_TRACKS: TrackId[] = ['aptitude', 'logical', 'verbal', 'core-cs', 'coding'];

export function computeReadinessSnapshot(
  store: PlacementStoreData
): ReadinessSnapshot {
  const trackCounts: Record<TrackId, { attempted: number; correct: number }> = {
    aptitude: { attempted: 0, correct: 0 },
    logical: { attempted: 0, correct: 0 },
    verbal: { attempted: 0, correct: 0 },
    'core-cs': { attempted: 0, correct: 0 },
    coding: { attempted: 0, correct: 0 },
  };

  const topicMap = new Map<
    string,
    { track: TrackId; topic: string; attempted: number; correct: number }
  >();

  let totalQuestionsAnswered = 0;
  let totalCorrect = 0;

  for (const attempt of store.attempts) {
    for (const res of attempt.results) {
      if (res.selectedIndex === null) continue;
      totalQuestionsAnswered += 1;
      if (res.isCorrect) totalCorrect += 1;

      trackCounts[res.track].attempted += 1;
      if (res.isCorrect) trackCounts[res.track].correct += 1;

      const key = `${res.track}::${res.topic}`;
      const existing = topicMap.get(key) ?? {
        track: res.track,
        topic: res.topic,
        attempted: 0,
        correct: 0,
      };
      existing.attempted += 1;
      if (res.isCorrect) existing.correct += 1;
      topicMap.set(key, existing);
    }
  }

  const trackStats: TrackAccuracyStat[] = ALL_TRACKS.map((track) => {
    const { attempted, correct } = trackCounts[track];
    return {
      track,
      label: TRACK_META[track].label,
      attempted,
      correct,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : null,
    };
  });

  const topicStats: TopicAccuracyStat[] = Array.from(topicMap.values()).map(
    (item) => ({
      track: item.track,
      topic: item.topic,
      attempted: item.attempted,
      correct: item.correct,
      accuracy: Math.round((item.correct / item.attempted) * 100),
    })
  );

  const weakTopics = topicStats
    .filter((t) => t.accuracy < 65)
    .sort((a, b) => a.accuracy - b.accuracy || b.attempted - a.attempted);

  const strongTopics = topicStats
    .filter((t) => t.attempted >= 2 && t.accuracy >= 75)
    .sort((a, b) => b.accuracy - a.accuracy);

  const assessedTracksCount = trackStats.filter((t) => t.attempted > 0).length;

  const overallTestAccuracy =
    totalQuestionsAnswered > 0
      ? Math.round((totalCorrect / totalQuestionsAnswered) * 100)
      : null;

  const scoredInterviews = store.interviewSessions.filter(
    (s) => s.averageRubricScore !== null
  );
  const averageInterviewRubric =
    scoredInterviews.length > 0
      ? Number(
          (
            scoredInterviews.reduce(
              (sum, s) => sum + (s.averageRubricScore ?? 0),
              0
            ) / scoredInterviews.length
          ).toFixed(1)
        )
      : null;

  // Transparent composite readiness (never inflated):
  // - 55% from overall test accuracy
  // - 25% from track breadth (assessed tracks out of 5)
  // - 20% from interview articulation rubric (out of 5)
  let overallScore: number | null = null;
  if (overallTestAccuracy !== null || averageInterviewRubric !== null) {
    const accPart = (overallTestAccuracy ?? 0) * 0.55;
    const breadthPart = (assessedTracksCount / ALL_TRACKS.length) * 25;
    const interviewPart =
      averageInterviewRubric !== null ? (averageInterviewRubric / 5) * 20 : 0;
    overallScore = Math.round(accPart + breadthPart + interviewPart);
  }

  let readinessLabel: ReadinessSnapshot['readinessLabel'] = 'Not Yet Assessed';
  if (overallScore !== null) {
    if (overallScore < 45) readinessLabel = 'Early Baseline';
    else if (overallScore < 75) readinessLabel = 'Developing';
    else readinessLabel = 'Placement Ready';
  }

  return {
    overallScore,
    readinessLabel,
    assessedTracksCount,
    totalTestsCompleted: store.attempts.length,
    totalQuestionsAnswered,
    overallTestAccuracy,
    totalInterviewSessions: scoredInterviews.length,
    averageInterviewRubric,
    trackStats,
    weakTopics,
    strongTopics,
  };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
