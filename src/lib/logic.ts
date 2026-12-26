// Pure, testable helpers shared across the app.

// ---------- Dates ----------

/** Local-time date key in YYYY-MM-DD form (never UTC-shifts across midnight). */
export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** True for a real calendar date written as YYYY-MM-DD (rejects 2024-02-30 and friends). */
export function isDateKey(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

/** Parse YYYY-MM-DD into a local-midnight Date. */
export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function addDaysKey(key: string, delta: number): string {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + delta);
  return dateKey(d);
}

/** Whole days from a → b (can be negative). */
export function daysBetween(aKey: string, bKey: string): number {
  const MS = 24 * 60 * 60 * 1000;
  const a = parseDateKey(aKey).getTime();
  const b = parseDateKey(bKey).getTime();
  return Math.round((b - a) / MS);
}

/** 1-based day number of the study program (0 when before the start date). */
export function programDay(startDate: string, todayKey: string): number {
  const diff = daysBetween(startDate, todayKey);
  return diff < 0 ? 0 : diff + 1;
}

/** Days remaining until the start date (0 once started). */
export function daysUntilStart(startDate: string, todayKey: string): number {
  return Math.max(0, daysBetween(todayKey, startDate));
}

/** e.g. "Monday, 5 January 2026" — date-only keys are parsed as local dates, never UTC. */
export function formatDateLong(key: string): string {
  return parseDateKey(key).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** e.g. "5 Jan 2026". */
export function formatDateShort(key: string): string {
  return parseDateKey(key).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/**
 * Current streak of consecutive active days.
 * Today counts if active; otherwise a streak ending yesterday is still alive.
 */
export function currentStreak(activeDates: Iterable<string>, todayKey = dateKey(new Date())): number {
  const set = new Set(activeDates);
  let cursor = set.has(todayKey) ? todayKey : addDaysKey(todayKey, -1);
  let streak = 0;
  while (set.has(cursor)) {
    streak += 1;
    cursor = addDaysKey(cursor, -1);
  }
  return streak;
}

/** Longest run of consecutive active days ever recorded. */
export function longestStreak(activeDates: Iterable<string>): number {
  const sorted = [...new Set(activeDates)].sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sorted) {
    if (prev !== null && daysBetween(prev, d) === 1) run += 1;
    else run = 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

// ---------- Study time ----------

export function formatMinutes(total: number): string {
  const mins = Math.max(0, Math.round(total));
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function minutesOnDate(sessions: Array<{ at: string; minutes: number }>, key: string): number {
  return sessions.reduce((sum, s) => {
    const d = new Date(s.at);
    return Number.isNaN(d.getTime()) ? sum : dateKey(d) === key ? sum + s.minutes : sum;
  }, 0);
}

// ---------- Schedule planning ----------

export type PaceStatus = 'no-target' | 'on-pace' | 'behind' | 'done' | 'target-passed';

export interface SchedulePlanInput {
  startDate: string;
  dailyGoalMinutes: number;
  targetDate: string | null;
  todayKey: string;
  /** Total study minutes in the curriculum (reading + quizzes + practice). */
  totalMinutes: number;
  /** Study minutes already logged (default 0). */
  completedMinutes?: number;
}

export interface SchedulePlan {
  hasTarget: boolean;
  /** Whole days from today to the target date (negative once the target has passed). */
  daysToTarget: number | null;
  /** Days until the plan starts (0 once underway). */
  daysUntilStart: number;
  /** Minutes per day needed to finish the remaining curriculum by the target date. */
  requiredPerDay: number | null;
  /** Days needed to finish the remaining curriculum at the daily goal. */
  daysNeededAtGoal: number;
  /** Date the curriculum is projected to finish at the current daily goal. */
  projectedFinish: string;
  /** Days of slack versus the target (positive = ahead, negative = behind). */
  deltaDays: number | null;
  pace: PaceStatus;
}

/**
 * Compare the learner's chosen daily goal with an optional target date.
 * The projection starts on whichever is later: today or the plan's start date.
 */
export function planSchedule(input: SchedulePlanInput): SchedulePlan {
  const { startDate, dailyGoalMinutes, targetDate, todayKey, totalMinutes } = input;
  const goal = Math.max(1, Math.round(dailyGoalMinutes));
  const completed = Math.max(0, input.completedMinutes ?? 0);
  const remaining = Math.max(0, totalMinutes - completed);
  const hasTarget = isDateKey(targetDate);
  const daysToTarget = hasTarget ? daysBetween(todayKey, targetDate as string) : null;
  const untilStart = daysUntilStart(startDate, todayKey);
  const anchor = daysBetween(todayKey, startDate) > 0 ? startDate : todayKey;
  const daysNeededAtGoal = remaining === 0 ? 0 : Math.ceil(remaining / goal);
  const projectedFinish = addDaysKey(anchor, Math.max(0, daysNeededAtGoal - 1));

  if (remaining === 0) {
    return {
      hasTarget,
      daysToTarget,
      daysUntilStart: untilStart,
      requiredPerDay: 0,
      daysNeededAtGoal: 0,
      projectedFinish,
      deltaDays: hasTarget ? daysBetween(projectedFinish, targetDate as string) : null,
      pace: 'done',
    };
  }

  if (!hasTarget) {
    return {
      hasTarget: false,
      daysToTarget: null,
      daysUntilStart: untilStart,
      requiredPerDay: null,
      daysNeededAtGoal,
      projectedFinish,
      deltaDays: null,
      pace: 'no-target',
    };
  }

  const target = targetDate as string;
  const availableDays = daysBetween(anchor, target) + 1; // inclusive of both anchor day and target day
  if (availableDays <= 0) {
    return {
      hasTarget: true,
      daysToTarget,
      daysUntilStart: untilStart,
      requiredPerDay: null,
      daysNeededAtGoal,
      projectedFinish,
      deltaDays: daysBetween(projectedFinish, target),
      pace: 'target-passed',
    };
  }

  const deltaDays = daysBetween(projectedFinish, target);
  return {
    hasTarget: true,
    daysToTarget,
    daysUntilStart: untilStart,
    requiredPerDay: Math.ceil(remaining / availableDays),
    daysNeededAtGoal,
    projectedFinish,
    deltaDays,
    pace: deltaDays >= 0 ? 'on-pace' : 'behind',
  };
}

// ---------- Clinical data calculators ----------

/**
 * SDTM study day (--DY) relative to the subject reference start date (RFSTDTC).
 * There is no Day 0: the reference date is Day 1, the day before it is Day -1,
 * and the day after it is Day 2.
 */
export function sdtmStudyDay(refDateKey: string, eventDateKey: string): number {
  const diff = daysBetween(refDateKey, eventDateKey);
  return diff >= 0 ? diff + 1 : diff;
}

export interface VisitWindow {
  targetDay: number;
  minusDays: number;
  plusDays: number;
  /** First acceptable study day. */
  firstDay: number;
  /** Last acceptable study day. */
  lastDay: number;
}

/** Acceptable study-day range for a nominal visit (e.g. Day 29 with a -2/+3 day window). */
export function visitWindow(targetDay: number, minusDays: number, plusDays: number): VisitWindow {
  const t = Math.round(targetDay);
  const minus = Math.max(0, Math.round(minusDays));
  const plus = Math.max(0, Math.round(plusDays));
  return { targetDay: t, minusDays: minus, plusDays: plus, firstDay: t - minus, lastDay: t + plus };
}

export type VisitStatus = 'in-window' | 'early' | 'late';

export interface VisitEvaluation extends VisitWindow {
  /** Study day of the actual visit (1 = reference date, no Day 0). */
  studyDay: number;
  /** Study day minus the nominal target day (negative = before target). */
  deltaFromTarget: number;
  /** How many days before the window opened / after it closed (0 when in window). */
  daysOutOfWindow: number;
  status: VisitStatus;
}

/** Evaluate an actual visit date against a nominal study day and its window. */
export function evaluateVisit(
  targetDay: number,
  minusDays: number,
  plusDays: number,
  refDateKey: string,
  visitDateKey: string,
): VisitEvaluation {
  const win = visitWindow(targetDay, minusDays, plusDays);
  const studyDay = sdtmStudyDay(refDateKey, visitDateKey);
  let status: VisitStatus = 'in-window';
  let daysOutOfWindow = 0;
  if (studyDay < win.firstDay) {
    status = 'early';
    daysOutOfWindow = win.firstDay - studyDay;
  } else if (studyDay > win.lastDay) {
    status = 'late';
    daysOutOfWindow = studyDay - win.lastDay;
  }
  return {
    ...win,
    studyDay,
    deltaFromTarget: studyDay - win.targetDay,
    daysOutOfWindow,
    status,
  };
}

export interface IsoDurationParts {
  years?: number;
  months?: number;
  weeks?: number;
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
}

/**
 * Format a duration as an ISO 8601 duration, e.g. P1Y6M2DT4H30M.
 * Weeks cannot be combined with other date parts in ISO 8601, so weeks are converted
 * to days whenever any other date component is present. An empty duration is PT0S.
 */
export function isoDuration(parts: IsoDurationParts): string {
  const int = (v: number | undefined) => (Number.isFinite(v) ? Math.max(0, Math.floor(v as number)) : 0);
  const years = int(parts.years);
  const months = int(parts.months);
  const weeks = int(parts.weeks);
  const daysIn = int(parts.days);
  const hours = int(parts.hours);
  const minutes = int(parts.minutes);
  const seconds = int(parts.seconds);

  const useWeeks = weeks > 0 && years === 0 && months === 0 && daysIn === 0;
  const days = useWeeks ? 0 : daysIn + weeks * 7;

  let out = 'P';
  if (years) out += `${years}Y`;
  if (months) out += `${months}M`;
  if (useWeeks) out += `${weeks}W`;
  if (days) out += `${days}D`;
  if (hours || minutes || seconds) {
    out += 'T';
    if (hours) out += `${hours}H`;
    if (minutes) out += `${minutes}M`;
    if (seconds) out += `${seconds}S`;
  }
  return out === 'P' ? 'PT0S' : out;
}

export interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

/** Add whole years to a date, clamping 29 Feb to 28 Feb in non-leap years. */
function addYearsClamped(d: Date, years: number): Date {
  const y = d.getFullYear() + years;
  const m = d.getMonth();
  const lastDay = new Date(y, m + 1, 0).getDate();
  return new Date(y, m, Math.min(d.getDate(), lastDay));
}

/** Add whole months to a date, clamping to the last day of the target month. */
function addMonthsClamped(d: Date, months: number): Date {
  const y = d.getFullYear();
  const m = d.getMonth();
  const target = new Date(y, m + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), lastDay));
}

/**
 * Age in completed years, months and days on a reference date (e.g. date of consent).
 * Returns null for invalid dates or a reference date before the date of birth.
 */
export function ageAt(dobKey: string, onKey: string): AgeBreakdown | null {
  if (!isDateKey(dobKey) || !isDateKey(onKey)) return null;
  if (daysBetween(dobKey, onKey) < 0) return null;
  const dob = parseDateKey(dobKey);
  const on = parseDateKey(onKey);

  let years = on.getFullYear() - dob.getFullYear();
  let anniversary = addYearsClamped(dob, years);
  if (anniversary.getTime() > on.getTime()) {
    years -= 1;
    anniversary = addYearsClamped(dob, years);
  }
  let months = 0;
  while (addMonthsClamped(anniversary, months + 1).getTime() <= on.getTime()) months += 1;
  const cursor = addMonthsClamped(anniversary, months);
  const days = daysBetween(dateKey(cursor), onKey);
  return { years, months, days, totalDays: daysBetween(dobKey, onKey) };
}

// ---------- Misc ----------

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function percent(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 100);
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
