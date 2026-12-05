import type {
  InterviewSession,
  PlacementStoreData,
  TestAttempt,
  UserPreferences,
} from '../types/placement';

const STORAGE_KEY = 'preppulse_placement_store_v1';

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'light',
  speechRate: 1.0,
  autoSpeakPrompts: false,
  targetRole: 'Software Development Engineer (Campus)',
};

export function createEmptyStore(): PlacementStoreData {
  return {
    version: 1,
    attempts: [],
    bookmarkedQuestionIds: [],
    revisedGuideIds: [],
    personalNotes: {},
    interviewSessions: [],
    preferences: { ...DEFAULT_PREFERENCES },
  };
}

/**
 * Repository abstraction so localStorage can later be replaced by a REST/GraphQL client
 * without modifying UI components.
 */
export interface PlacementRepository {
  load(): PlacementStoreData;
  save(data: PlacementStoreData): void;
  addTestAttempt(attempt: TestAttempt): PlacementStoreData;
  toggleBookmark(questionId: string): PlacementStoreData;
  toggleRevisedGuide(guideId: string): PlacementStoreData;
  savePersonalNote(guideId: string, note: string): PlacementStoreData;
  upsertInterviewSession(session: InterviewSession): PlacementStoreData;
  updatePreferences(patch: Partial<UserPreferences>): PlacementStoreData;
  exportJson(): string;
  importJson(raw: string): PlacementStoreData;
  resetAll(): PlacementStoreData;
}

class LocalStoragePlacementRepository implements PlacementRepository {
  private memoryFallback: PlacementStoreData = createEmptyStore();

  private isStorageAvailable(): boolean {
    try {
      const testKey = '__preppulse_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  load(): PlacementStoreData {
    if (!this.isStorageAvailable()) {
      return this.memoryFallback;
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const empty = createEmptyStore();
        this.save(empty);
        return empty;
      }
      const parsed = JSON.parse(raw) as Partial<PlacementStoreData>;
      return {
        version: 1,
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
        bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
          ? parsed.bookmarkedQuestionIds
          : [],
        revisedGuideIds: Array.isArray(parsed.revisedGuideIds)
          ? parsed.revisedGuideIds
          : [],
        personalNotes:
          parsed.personalNotes && typeof parsed.personalNotes === 'object'
            ? parsed.personalNotes
            : {},
        interviewSessions: Array.isArray(parsed.interviewSessions)
          ? parsed.interviewSessions
          : [],
        preferences: {
          ...DEFAULT_PREFERENCES,
          ...(parsed.preferences ?? {}),
        },
      };
    } catch {
      return createEmptyStore();
    }
  }

  save(data: PlacementStoreData): void {
    this.memoryFallback = data;
    if (!this.isStorageAvailable()) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors while keeping in-memory state intact
    }
  }

  addTestAttempt(attempt: TestAttempt): PlacementStoreData {
    const current = this.load();
    const next: PlacementStoreData = {
      ...current,
      attempts: [attempt, ...current.attempts],
    };
    this.save(next);
    return next;
  }

  toggleBookmark(questionId: string): PlacementStoreData {
    const current = this.load();
    const exists = current.bookmarkedQuestionIds.includes(questionId);
    const nextIds = exists
      ? current.bookmarkedQuestionIds.filter((id) => id !== questionId)
      : [...current.bookmarkedQuestionIds, questionId];

    const next: PlacementStoreData = {
      ...current,
      bookmarkedQuestionIds: nextIds,
    };
    this.save(next);
    return next;
  }

  toggleRevisedGuide(guideId: string): PlacementStoreData {
    const current = this.load();
    const exists = current.revisedGuideIds.includes(guideId);
    const nextIds = exists
      ? current.revisedGuideIds.filter((id) => id !== guideId)
      : [...current.revisedGuideIds, guideId];

    const next: PlacementStoreData = {
      ...current,
      revisedGuideIds: nextIds,
    };
    this.save(next);
    return next;
  }

  savePersonalNote(guideId: string, note: string): PlacementStoreData {
    const current = this.load();
    const nextNotes = { ...current.personalNotes };
    if (note.trim() === '') {
      delete nextNotes[guideId];
    } else {
      nextNotes[guideId] = note;
    }

    const next: PlacementStoreData = {
      ...current,
      personalNotes: nextNotes,
    };
    this.save(next);
    return next;
  }

  upsertInterviewSession(session: InterviewSession): PlacementStoreData {
    const current = this.load();
    const exists = current.interviewSessions.some((s) => s.id === session.id);
    const nextSessions = exists
      ? current.interviewSessions.map((s) => (s.id === session.id ? session : s))
      : [session, ...current.interviewSessions];

    const next: PlacementStoreData = {
      ...current,
      interviewSessions: nextSessions,
    };
    this.save(next);
    return next;
  }

  updatePreferences(patch: Partial<UserPreferences>): PlacementStoreData {
    const current = this.load();
    const next: PlacementStoreData = {
      ...current,
      preferences: {
        ...current.preferences,
        ...patch,
      },
    };
    this.save(next);
    return next;
  }

  exportJson(): string {
    return JSON.stringify(this.load(), null, 2);
  }

  importJson(raw: string): PlacementStoreData {
    const parsed = JSON.parse(raw) as Partial<PlacementStoreData>;
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid JSON backup payload.');
    }
    const sanitized: PlacementStoreData = {
      version: 1,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
        ? parsed.bookmarkedQuestionIds
        : [],
      revisedGuideIds: Array.isArray(parsed.revisedGuideIds)
        ? parsed.revisedGuideIds
        : [],
      personalNotes:
        parsed.personalNotes && typeof parsed.personalNotes === 'object'
          ? parsed.personalNotes
          : {},
      interviewSessions: Array.isArray(parsed.interviewSessions)
        ? parsed.interviewSessions
        : [],
      preferences: {
        ...DEFAULT_PREFERENCES,
        ...(parsed.preferences ?? {}),
      },
    };
    this.save(sanitized);
    return sanitized;
  }

  resetAll(): PlacementStoreData {
    const empty = createEmptyStore();
    this.save(empty);
    return empty;
  }
}

export const placementRepository: PlacementRepository =
  new LocalStoragePlacementRepository();
