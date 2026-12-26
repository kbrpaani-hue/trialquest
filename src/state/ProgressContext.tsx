import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Profile, ProgressState, QuizResult, ScheduleChoice } from '../types';
import { computeStats, type Stats } from '../lib/stats';
import { dateKey, daysBetween, isDateKey, uid } from '../lib/logic';
import { isNativeApp } from '../lib/native';
import { sanitizeAvatar, sanitizeName } from '../lib/profile';

export const STORAGE_KEY = 'trialquest:progress:v1';
export const DEFAULT_DAILY_GOAL = 60;
export const MIN_DAILY_GOAL = 15;
export const MAX_DAILY_GOAL = 480;

// Only the local desktop server (server.mjs on localhost) exposes /api/progress for disk sync.
// The public GitHub Pages site and the Android WebView (which also serves assets over
// 127.0.0.1, but has no disk API — it exposes window.TrialQuestAndroid instead) skip the probe
// entirely and save straight to browser/device storage.
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);
const API_URL: string | null =
  typeof window !== 'undefined' && LOCAL_HOSTS.has(window.location.hostname) && !isNativeApp()
    ? '/api/progress'
    : null;

export type SyncMode = 'checking' | 'disk' | 'browser';

/** Today's local date — the default plan start for a brand-new learner. */
export function defaultStartDate(now: Date = new Date()): string {
  return dateKey(now);
}

export function createDefaultProgress(): ProgressState {
  return {
    version: 1,
    startDate: defaultStartDate(),
    dailyGoalMinutes: DEFAULT_DAILY_GOAL,
    targetDate: null,
    theme: 'dark',
    profile: { name: '', avatar: 'clipboard', onboarded: false },
    lessons: {},
    quizzes: [],
    flashcards: {},
    sessions: [],
    tasks: {},
    updatedAt: new Date().toISOString(),
  };
}

export function clampDailyGoal(minutes: number): number {
  return Math.min(MAX_DAILY_GOAL, Math.max(MIN_DAILY_GOAL, Math.round(minutes)));
}

/** A target date is only kept when it is a real date after the start date. */
export function cleanTargetDate(targetDate: string | null | undefined, startDate: string): string | null {
  return isDateKey(targetDate) && daysBetween(startDate, targetDate) > 0 ? targetDate : null;
}

export function normalizeState(raw: unknown): ProgressState {
  const base = createDefaultProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Record<string, unknown>;
  const obj = (v: unknown): v is Record<string, never> => !!v && typeof v === 'object' && !Array.isArray(v);
  // Profiles added in v1.1: older saves have no `profile`, so treat them as already onboarded
  // (they should never be sent back to the welcome screen after an upgrade).
  const rp = obj(r.profile) ? (r.profile as unknown as Record<string, unknown>) : null;
  const legacyProfile = !rp || typeof rp.onboarded !== 'boolean';
  const savedName = sanitizeName(rp?.name);
  const profile: Profile = {
    name: savedName || (legacyProfile ? 'Learner' : ''),
    avatar: sanitizeAvatar(rp?.avatar),
    onboarded: typeof rp?.onboarded === 'boolean' ? (rp.onboarded as boolean) : true,
  };
  const startDate = isDateKey(r.startDate) ? r.startDate : base.startDate;
  return {
    version: 1,
    startDate,
    dailyGoalMinutes:
      typeof r.dailyGoalMinutes === 'number' && r.dailyGoalMinutes >= MIN_DAILY_GOAL && r.dailyGoalMinutes <= MAX_DAILY_GOAL
        ? clampDailyGoal(r.dailyGoalMinutes)
        : base.dailyGoalMinutes,
    targetDate: cleanTargetDate(typeof r.targetDate === 'string' ? r.targetDate : null, startDate),
    theme: r.theme === 'light' ? 'light' : 'dark',
    profile,
    lessons: obj(r.lessons) ? (r.lessons as ProgressState['lessons']) : {},
    quizzes: Array.isArray(r.quizzes) ? (r.quizzes as QuizResult[]).slice(-500) : [],
    flashcards: obj(r.flashcards) ? (r.flashcards as ProgressState['flashcards']) : {},
    sessions: Array.isArray(r.sessions) ? (r.sessions as ProgressState['sessions']).slice(-2000) : [],
    tasks: obj(r.tasks) ? (r.tasks as ProgressState['tasks']) : {},
    updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : base.updatedAt,
  };
}

function loadLocal(): ProgressState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normalizeState(JSON.parse(raw));
  } catch {
    return null;
  }
}

export interface ProgressContextValue {
  state: ProgressState;
  stats: Stats;
  syncMode: SyncMode;
  ready: boolean;
  toggleLessonComplete: (lessonId: string, completed?: boolean) => void;
  saveNotes: (lessonId: string, notes: string) => void;
  recordQuiz: (input: Omit<QuizResult, 'id' | 'at'>) => void;
  recordFlashcard: (cardId: string, gotIt: boolean) => void;
  logSession: (minutes: number, label: string) => void;
  toggleTask: (taskId: string) => void;
  setStartDate: (date: string) => void;
  setDailyGoal: (minutes: number) => void;
  setTargetDate: (date: string | null) => void;
  setSchedule: (schedule: ScheduleChoice) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  resetAll: () => void;
  importState: (json: string) => { ok: boolean; message: string };
  updateProfile: (patch: { name?: string; avatar?: string }) => void;
  completeOnboarding: (name: string, avatar: string, schedule: ScheduleChoice) => void;
  /** Replace the whole state without bumping updatedAt — used when newer cloud progress is pulled. */
  adoptState: (next: ProgressState) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => loadLocal() ?? createDefaultProgress());
  // Without a disk API (static web host, PWA, Android) progress is already in localStorage on the
  // very first render, so start "ready" — otherwise the loading card paints for one frame and the
  // real page pushes the footer down, registering as a large Cumulative Layout Shift.
  const [syncMode, setSyncMode] = useState<SyncMode>(() => (API_URL ? 'checking' : 'browser'));
  const [ready, setReady] = useState(() => !API_URL);
  const stateRef = useRef(state);
  stateRef.current = state;

  // On mount: try to load newer progress from the local disk API.
  useEffect(() => {
    if (!API_URL) return;
    const apiUrl = API_URL;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(apiUrl, { headers: { Accept: 'application/json' } });
        const type = res.headers.get('content-type') ?? '';
        if (!res.ok || !type.includes('application/json')) throw new Error('no-api');
        const data: unknown = await res.json();
        const progress = (data as { progress?: unknown } | null)?.progress;
        if (cancelled) return;
        if (progress) {
          const server = normalizeState(progress);
          const local = loadLocal();
          const serverTime = new Date(server.updatedAt).getTime();
          const localTime = local ? new Date(local.updatedAt).getTime() : -1;
          if (!local || serverTime >= localTime) setState(server);
        }
        if (!cancelled) {
          setSyncMode('disk');
          setReady(true);
        }
      } catch {
        if (!cancelled) {
          setSyncMode('browser');
          setReady(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Apply theme to <html>.
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.style.colorScheme = state.theme;
  }, [state.theme]);

  // Persist to localStorage and (when available) to the disk API.
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage may be unavailable — progress still lives in memory */
    }
    if (syncMode !== 'disk' || !API_URL) return;
    const apiUrl = API_URL;
    const timer = window.setTimeout(() => {
      fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress: state }),
      }).catch(() => {
        /* offline for a moment — localStorage still has the latest copy */
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [state, ready, syncMode]);

  const mutate = useCallback((fn: (prev: ProgressState) => ProgressState) => {
    setState((prev) => ({ ...fn(prev), updatedAt: new Date().toISOString() }));
  }, []);

  const toggleLessonComplete = useCallback(
    (lessonId: string, completed?: boolean) => {
      mutate((prev) => {
        const cur = prev.lessons[lessonId] ?? { completed: false };
        const nextCompleted = completed ?? !cur.completed;
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              ...cur,
              completed: nextCompleted,
              completedAt: nextCompleted ? cur.completedAt ?? new Date().toISOString() : undefined,
            },
          },
        };
      });
    },
    [mutate],
  );

  const saveNotes = useCallback(
    (lessonId: string, notes: string) => {
      mutate((prev) => {
        const cur = prev.lessons[lessonId] ?? { completed: false };
        return { ...prev, lessons: { ...prev.lessons, [lessonId]: { ...cur, notes } } };
      });
    },
    [mutate],
  );

  const recordQuiz = useCallback(
    (input: Omit<QuizResult, 'id' | 'at'>) => {
      const result: QuizResult = { ...input, id: uid('quiz'), at: new Date().toISOString() };
      mutate((prev) => {
        const lessons = { ...prev.lessons };
        if (input.lessonId) {
          const cur = lessons[input.lessonId] ?? { completed: false };
          lessons[input.lessonId] = { ...cur, lastScore: input.score, lastTotal: input.total };
        }
        return { ...prev, lessons, quizzes: [...prev.quizzes, result].slice(-500) };
      });
    },
    [mutate],
  );

  const recordFlashcard = useCallback(
    (cardId: string, gotIt: boolean) => {
      mutate((prev) => {
        const cur = prev.flashcards[cardId] ?? { box: 0 as const, lastSeen: '' };
        const box = (gotIt ? Math.min(3, cur.box + 1) : 0) as 0 | 1 | 2 | 3;
        return {
          ...prev,
          flashcards: {
            ...prev.flashcards,
            [cardId]: { box, lastSeen: new Date().toISOString() },
          },
        };
      });
    },
    [mutate],
  );

  const logSession = useCallback(
    (minutes: number, label: string) => {
      const mins = Math.max(1, Math.round(minutes));
      mutate((prev) => ({
        ...prev,
        sessions: [...prev.sessions, { id: uid('sess'), at: new Date().toISOString(), minutes: mins, label }].slice(-2000),
      }));
    },
    [mutate],
  );

  const toggleTask = useCallback(
    (taskId: string) => {
      mutate((prev) => {
        const tasks = { ...prev.tasks };
        if (tasks[taskId]) delete tasks[taskId];
        else tasks[taskId] = new Date().toISOString();
        return { ...prev, tasks };
      });
    },
    [mutate],
  );

  const setStartDate = useCallback(
    (date: string) => {
      if (!isDateKey(date)) return;
      mutate((prev) => ({ ...prev, startDate: date, targetDate: cleanTargetDate(prev.targetDate, date) }));
    },
    [mutate],
  );

  const setDailyGoal = useCallback(
    (minutes: number) => {
      if (!Number.isFinite(minutes)) return;
      mutate((prev) => ({ ...prev, dailyGoalMinutes: clampDailyGoal(minutes) }));
    },
    [mutate],
  );

  const setTargetDate = useCallback(
    (date: string | null) => {
      mutate((prev) => ({ ...prev, targetDate: cleanTargetDate(date, prev.startDate) }));
    },
    [mutate],
  );

  const setSchedule = useCallback(
    (schedule: ScheduleChoice) => {
      if (!isDateKey(schedule.startDate)) return;
      mutate((prev) => ({
        ...prev,
        startDate: schedule.startDate,
        dailyGoalMinutes: clampDailyGoal(schedule.dailyGoalMinutes),
        targetDate: cleanTargetDate(schedule.targetDate, schedule.startDate),
      }));
    },
    [mutate],
  );

  const setTheme = useCallback(
    (theme: 'light' | 'dark') => {
      mutate((prev) => ({ ...prev, theme }));
    },
    [mutate],
  );

  const toggleTheme = useCallback(() => {
    mutate((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, [mutate]);

  const resetAll = useCallback(() => {
    // Keep who you are (name, badge) — study progress and schedule are planned fresh.
    setState((prev) => ({ ...createDefaultProgress(), profile: prev.profile, theme: prev.theme }));
  }, []);

  const updateProfile = useCallback(
    (patch: { name?: string; avatar?: string }) => {
      mutate((prev) => {
        const nextName = patch.name !== undefined ? sanitizeName(patch.name) : prev.profile.name;
        return {
          ...prev,
          profile: {
            ...prev.profile,
            name: nextName || prev.profile.name || 'Learner',
            avatar: patch.avatar !== undefined ? sanitizeAvatar(patch.avatar) : prev.profile.avatar,
            onboarded: true,
          },
        };
      });
    },
    [mutate],
  );

  const completeOnboarding = useCallback((name: string, avatar: string, schedule: ScheduleChoice) => {
    const clean = sanitizeName(name) || 'Guest';
    const startDate = isDateKey(schedule.startDate) ? schedule.startDate : defaultStartDate();
    const goal = Number.isFinite(schedule.dailyGoalMinutes) ? clampDailyGoal(schedule.dailyGoalMinutes) : DEFAULT_DAILY_GOAL;
    mutate((prev) => ({
      ...prev,
      startDate,
      dailyGoalMinutes: goal,
      targetDate: cleanTargetDate(schedule.targetDate, startDate),
      profile: { name: clean, avatar: sanitizeAvatar(avatar), onboarded: true },
    }));
  }, [mutate]);

  const adoptState = useCallback((next: ProgressState) => {
    setState(normalizeState(next));
  }, []);

  const importState = useCallback((json: string) => {
    try {
      const parsed: unknown = JSON.parse(json);
      const raw = (parsed as { progress?: unknown })?.progress ?? parsed;
      if (!raw || typeof raw !== 'object' || !('lessons' in (raw as object))) {
        return { ok: false, message: 'That file does not look like a TrialQuest backup.' };
      }
      setState(() => ({ ...normalizeState(raw), updatedAt: new Date().toISOString() }));
      return { ok: true, message: 'Progress imported successfully.' };
    } catch {
      return { ok: false, message: 'Could not parse the file as JSON.' };
    }
  }, []);

  const stats = useMemo(() => computeStats(state), [state]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      stats,
      syncMode,
      ready,
      toggleLessonComplete,
      saveNotes,
      recordQuiz,
      recordFlashcard,
      logSession,
      toggleTask,
      setStartDate,
      setDailyGoal,
      setTargetDate,
      setSchedule,
      setTheme,
      toggleTheme,
      resetAll,
      importState,
      updateProfile,
      completeOnboarding,
      adoptState,
    }),
    [
      state,
      stats,
      syncMode,
      ready,
      toggleLessonComplete,
      saveNotes,
      recordQuiz,
      recordFlashcard,
      logSession,
      toggleTask,
      setStartDate,
      setDailyGoal,
      setTargetDate,
      setSchedule,
      setTheme,
      toggleTheme,
      resetAll,
      importState,
      updateProfile,
      completeOnboarding,
      adoptState,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>');
  return ctx;
}
