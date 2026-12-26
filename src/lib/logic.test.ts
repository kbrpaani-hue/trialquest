import { describe, expect, it } from 'vitest';
import {
  addDaysKey,
  ageAt,
  currentStreak,
  dateKey,
  daysBetween,
  daysUntilStart,
  evaluateVisit,
  formatDateLong,
  formatMinutes,
  formatDateShort,
  isDateKey,
  isoDuration,
  longestStreak,
  minutesOnDate,
  percent,
  planSchedule,
  programDay,
  sdtmStudyDay,
  shuffle,
  uid,
  visitWindow,
} from './logic';

describe('date keys', () => {
  it('formats local dates as YYYY-MM-DD', () => {
    expect(dateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(dateKey(new Date(2026, 11, 31))).toBe('2026-12-31');
  });

  it('validates real calendar dates only', () => {
    expect(isDateKey('2024-02-29')).toBe(true);
    expect(isDateKey('2026-02-29')).toBe(false);
    expect(isDateKey('2024-02-30')).toBe(false);
    expect(isDateKey('2026-13-01')).toBe(false);
    expect(isDateKey('2026-1-1')).toBe(false);
    expect(isDateKey('')).toBe(false);
    expect(isDateKey(20260101)).toBe(false);
    expect(isDateKey(null)).toBe(false);
  });

  it('adds days across month, year and leap boundaries', () => {
    expect(addDaysKey('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDaysKey('2028-03-01', -1)).toBe('2028-02-29');
    expect(addDaysKey('2026-03-01', -1)).toBe('2026-02-28');
    expect(daysBetween('2026-12-20', '2027-01-01')).toBe(12);
    expect(daysBetween('2026-01-10', '2026-01-01')).toBe(-9);
  });

  it('computes program day and countdown from a chosen start date', () => {
    expect(programDay('2026-01-05', '2026-01-01')).toBe(0);
    expect(daysUntilStart('2026-01-05', '2026-01-01')).toBe(4);
    expect(programDay('2026-01-05', '2026-01-05')).toBe(1);
    expect(programDay('2026-01-05', '2026-01-11')).toBe(7);
    expect(daysUntilStart('2026-01-05', '2026-01-11')).toBe(0);
  });

  it('formats dates long and short without UTC drift', () => {
    expect(formatDateLong('2026-01-05')).toBe('Monday, 5 January 2026');
    expect(formatDateShort('2026-01-05')).toBe('5 Jan 2026');
  });
});

describe('streaks and study time', () => {
  it('counts a streak that includes today', () => {
    expect(currentStreak(['2026-01-01', '2026-01-02', '2026-01-03'], '2026-01-03')).toBe(3);
  });
  it('keeps a streak alive if yesterday was active but today is not yet', () => {
    expect(currentStreak(['2026-01-01', '2026-01-02'], '2026-01-03')).toBe(2);
  });
  it('breaks a streak after a missed day', () => {
    expect(currentStreak(['2026-01-01', '2026-01-02'], '2026-01-04')).toBe(0);
  });
  it('finds the longest streak', () => {
    expect(longestStreak(['2026-01-01', '2026-01-02', '2026-01-03', '2026-01-06', '2026-01-07'])).toBe(3);
  });
  it('formats minutes as hours and minutes', () => {
    expect(formatMinutes(0)).toBe('0m');
    expect(formatMinutes(45)).toBe('45m');
    expect(formatMinutes(60)).toBe('1h');
    expect(formatMinutes(135)).toBe('2h 15m');
  });
  it('sums the minutes on a local calendar date', () => {
    const sessions = [
      { at: '2026-01-02T09:00:00', minutes: 30 },
      { at: '2026-01-02T20:00:00', minutes: 45 },
      { at: '2026-01-03T09:00:00', minutes: 25 },
    ];
    expect(minutesOnDate(sessions, '2026-01-02')).toBe(75);
  });
});

describe('planSchedule', () => {
  const base = { startDate: '2026-01-01', dailyGoalMinutes: 60, totalMinutes: 600 };

  it('reports no target when targetDate is null or invalid', () => {
    const plan = planSchedule({ ...base, targetDate: null, todayKey: '2026-01-01' });
    expect(plan.hasTarget).toBe(false);
    expect(plan.pace).toBe('no-target');
    expect(plan.requiredPerDay).toBeNull();
    expect(plan.deltaDays).toBeNull();
    expect(plan.daysNeededAtGoal).toBe(10);
    expect(plan.projectedFinish).toBe('2026-01-10');
    expect(planSchedule({ ...base, targetDate: 'soon', todayKey: '2026-01-01' }).hasTarget).toBe(false);
  });

  it('marks an exact fit as on pace', () => {
    const plan = planSchedule({ ...base, targetDate: '2026-01-10', todayKey: '2026-01-01' });
    expect(plan).toMatchObject({
      hasTarget: true,
      daysToTarget: 9,
      daysUntilStart: 0,
      requiredPerDay: 60,
      daysNeededAtGoal: 10,
      projectedFinish: '2026-01-10',
      deltaDays: 0,
      pace: 'on-pace',
    });
  });

  it('marks a tight target as behind and calculates the required daily pace', () => {
    const plan = planSchedule({ ...base, targetDate: '2026-01-08', todayKey: '2026-01-01' });
    expect(plan.requiredPerDay).toBe(75); // 600 min over 8 days (1–8 Jan inclusive)
    expect(plan.deltaDays).toBe(-2);
    expect(plan.pace).toBe('behind');
  });

  it('marks a generous target as on pace with slack', () => {
    const plan = planSchedule({ ...base, dailyGoalMinutes: 30, targetDate: '2026-02-01', todayKey: '2026-01-01' });
    expect(plan.daysNeededAtGoal).toBe(20);
    expect(plan.projectedFinish).toBe('2026-01-20');
    expect(plan.deltaDays).toBe(12);
    expect(plan.requiredPerDay).toBe(19); // ceil(600 / 32)
    expect(plan.pace).toBe('on-pace');
  });

  it('projects from a future start date and counts days until it begins', () => {
    const plan = planSchedule({
      startDate: '2026-01-05',
      dailyGoalMinutes: 60,
      targetDate: '2026-01-14',
      todayKey: '2026-01-01',
      totalMinutes: 600,
    });
    expect(plan.daysUntilStart).toBe(4);
    expect(plan.projectedFinish).toBe('2026-01-14');
    expect(plan.requiredPerDay).toBe(60);
    expect(plan.pace).toBe('on-pace');
  });

  it('subtracts completed minutes from the remaining workload', () => {
    const plan = planSchedule({ ...base, targetDate: null, todayKey: '2026-01-01', completedMinutes: 300 });
    expect(plan.daysNeededAtGoal).toBe(5);
    expect(plan.projectedFinish).toBe('2026-01-05');
    const met = planSchedule({ ...base, targetDate: '2026-01-10', todayKey: '2026-01-03', completedMinutes: 900 });
    expect(met.pace).toBe('done');
    expect(met.daysNeededAtGoal).toBe(0);
    expect(met.requiredPerDay).toBe(0);
    expect(met.projectedFinish).toBe('2026-01-03');
    expect(met.deltaDays).toBe(7);
  });

  it('flags a target that has already passed', () => {
    const plan = planSchedule({ ...base, targetDate: '2026-01-08', todayKey: '2026-01-10' });
    expect(plan.daysToTarget).toBe(-2);
    expect(plan.pace).toBe('target-passed');
    expect(plan.requiredPerDay).toBeNull();
    expect(plan.projectedFinish).toBe('2026-01-19');
    expect(plan.deltaDays).toBe(-11);
  });

  it('never divides by zero with a tiny daily goal', () => {
    const plan = planSchedule({ ...base, dailyGoalMinutes: 0, targetDate: null, todayKey: '2026-01-01' });
    expect(plan.daysNeededAtGoal).toBe(600);
    expect(plan.projectedFinish).toBe(addDaysKey('2026-01-01', 599));
  });
});

describe('SDTM study day and visit windows', () => {
  const ref = '2026-03-10';

  it('calculates --DY with no Day 0', () => {
    expect(sdtmStudyDay(ref, '2026-03-09')).toBe(-1);
    expect(sdtmStudyDay(ref, '2026-03-08')).toBe(-2);
    expect(sdtmStudyDay(ref, '2026-03-10')).toBe(1);
    expect(sdtmStudyDay(ref, '2026-03-11')).toBe(2);
    expect(sdtmStudyDay(ref, '2026-04-08')).toBe(30);
    for (const offset of [-30, -2, -1, 0, 1, 2, 30]) {
      expect(sdtmStudyDay(ref, addDaysKey(ref, offset))).not.toBe(0);
    }
  });

  it('builds a visit window', () => {
    expect(visitWindow(29, 2, 3)).toEqual({ targetDay: 29, minusDays: 2, plusDays: 3, firstDay: 27, lastDay: 32 });
    expect(visitWindow(1, -2, -1)).toEqual({ targetDay: 1, minusDays: 0, plusDays: 0, firstDay: 1, lastDay: 1 });
  });

  it('evaluates visits as early, in window or late', () => {
    // Day 29 is 2026-04-07 for RFSTDTC = 2026-03-10
    const inWin = evaluateVisit(29, 2, 3, ref, '2026-04-07');
    expect(inWin.studyDay).toBe(29);
    expect(inWin.deltaFromTarget).toBe(0);
    expect(inWin.status).toBe('in-window');
    expect(inWin.daysOutOfWindow).toBe(0);

    const first = evaluateVisit(29, 2, 3, ref, '2026-04-05'); // study day 27
    expect(first.studyDay).toBe(27);
    expect(first.deltaFromTarget).toBe(-2);
    expect(first.status).toBe('in-window');

    const last = evaluateVisit(29, 2, 3, ref, '2026-04-10'); // study day 32
    expect(last.studyDay).toBe(32);
    expect(last.status).toBe('in-window');

    const late = evaluateVisit(29, 2, 3, ref, '2026-04-11'); // study day 33
    expect(late.studyDay).toBe(33);
    expect(late.status).toBe('late');
    expect(late.daysOutOfWindow).toBe(1);
    expect(late.deltaFromTarget).toBe(4);

    const early = evaluateVisit(29, 2, 3, ref, '2026-03-08'); // study day -2
    expect(early.studyDay).toBe(-2);
    expect(early.status).toBe('early');
    expect(early.daysOutOfWindow).toBe(29);
    expect(early.deltaFromTarget).toBe(-31);
  });
});

describe('ISO 8601 durations and age', () => {
  it('formats ISO 8601 durations', () => {
    expect(isoDuration({ years: 1, months: 6, days: 2, hours: 4, minutes: 30 })).toBe('P1Y6M2DT4H30M');
    expect(isoDuration({ weeks: 2 })).toBe('P2W');
    expect(isoDuration({ weeks: 2, days: 3 })).toBe('P17D');
    expect(isoDuration({ months: 3, weeks: 1 })).toBe('P3M7D');
    expect(isoDuration({ hours: 2 })).toBe('PT2H');
    expect(isoDuration({ seconds: 45 })).toBe('PT45S');
    expect(isoDuration({})).toBe('PT0S');
    expect(isoDuration({ days: -3, minutes: 5.9 })).toBe('PT5M');
  });

  it('calculates completed years, months and days', () => {
    expect(ageAt('1990-01-31', '2026-03-01')).toEqual({ years: 36, months: 1, days: 1, totalDays: daysBetween('1990-01-31', '2026-03-01') });
    expect(ageAt('2000-02-29', '2026-02-28')).toMatchObject({ years: 26, months: 0, days: 0 });
    expect(ageAt('2000-02-29', '2026-03-01')).toMatchObject({ years: 26, months: 0, days: 1 });
    // 29 Feb birthdays are clamped to 28 Feb in non-leap years (anniversary convention).
    expect(ageAt('2000-02-29', '2025-02-28')).toMatchObject({ years: 25, months: 0, days: 0 });
    // Day after the 24th anniversary (29 Feb 2024) to 27 Feb 2025: 11 whole months to 29 Jan, then 29 days.
    expect(ageAt('2000-02-29', '2025-02-27')).toMatchObject({ years: 24, months: 11, days: 29 });
    expect(ageAt('2026-01-01', '2026-01-01')).toEqual({ years: 0, months: 0, days: 0, totalDays: 0 });
    expect(ageAt('2026-02-30', '2026-03-01')).toBeNull();
    expect(ageAt('2026-01-02', '2026-01-01')).toBeNull();
  });
});

describe('misc helpers', () => {
  it('shuffles deterministically with a seeded rng and does not mutate input', () => {
    const input = [1, 2, 3, 4, 5];
    const out = shuffle(input, () => 0.42);
    expect(input).toEqual([1, 2, 3, 4, 5]);
    expect(out).not.toEqual(input);
    expect([...out].sort()).toEqual([1, 2, 3, 4, 5]);
  });
  it('calculates percentages safely', () => {
    expect(percent(1, 4)).toBe(25);
    expect(percent(2, 3)).toBe(67);
    expect(percent(5, 0)).toBe(0);
  });
  it('generates prefixed unique ids', () => {
    const a = uid('quiz');
    const b = uid('quiz');
    expect(a).toMatch(/^quiz_/);
    expect(a).not.toBe(b);
  });
});
