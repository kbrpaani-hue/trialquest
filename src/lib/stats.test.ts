import { describe, expect, it } from 'vitest';
import { FLASHCARDS, LESSONS } from '../data';
import type { ProgressState } from '../types';
import { ACHIEVEMENTS, unlockedAchievements } from './achievements';
import { computeStats } from './stats';

function emptyState(): ProgressState {
  return {
    version: 1,
    startDate: '2026-01-05',
    dailyGoalMinutes: 60,
    targetDate: null,
    theme: 'dark',
    profile: { name: 'Data Manager', avatar: 'clipboard', onboarded: true },
    lessons: {},
    quizzes: [],
    flashcards: {},
    sessions: [],
    tasks: {},
    updatedAt: '2026-12-20T00:00:00.000Z',
  };
}

describe('computeStats', () => {
  it('starts at zero with no progress', () => {
    const s = computeStats(emptyState(), '2026-01-05');
    expect(s.completedLessons).toBe(0);
    expect(s.totalLessons).toBe(24);
    expect(s.overallPercent).toBe(0);
    expect(s.streak).toBe(0);
    expect(s.quizzesTaken).toBe(0);
    expect(s.totalFlashcards).toBe(FLASHCARDS.length);
    expect(s.totalFlashcards).toBe(80);
  });

  it('computes lesson, phase and coverage progress', () => {
    const state = emptyState();
    state.lessons['cdm-role-trial-lifecycle'] = {
      completed: true,
      completedAt: '2026-01-05T10:00:00',
    };
    state.lessons['protocol-to-data-plan'] = {
      completed: true,
      completedAt: '2026-01-06T10:00:00',
    };
    const s = computeStats(state, '2026-01-06');
    expect(s.completedLessons).toBe(2);
    expect(s.phaseProgress.p0.completed).toBe(2);
    expect(s.phaseProgress.p0.total).toBe(3);
    expect(s.phaseProgress.p0.percent).toBe(67);
    expect(s.phaseProgress.p1.total).toBe(3);
    expect(s.streak).toBe(2);
  });

  it('aggregates quiz accuracy over all attempts', () => {
    const state = emptyState();
    state.quizzes.push(
      { id: 'a', quizId: 'lesson:x', lessonId: 'x', title: 'X', score: 4, total: 6, at: '2026-01-05T10:00:00', mode: 'lesson' },
      { id: 'b', quizId: 'phase:p1', title: 'P1', score: 8, total: 10, at: '2026-01-06T10:00:00', mode: 'practice' },
    );
    const s = computeStats(state, '2026-01-06');
    expect(s.quizzesTaken).toBe(2);
    expect(s.quizAccuracy).toBe(75);
  });

  it('counts today minutes and active days from sessions, lessons and quizzes', () => {
    const state = emptyState();
    state.sessions.push(
      { id: 's1', at: '2026-01-07T09:00:00', minutes: 50, label: 'Focus' },
      { id: 's2', at: '2026-01-07T18:00:00', minutes: 25, label: 'Focus' },
    );
    state.lessons['ich-gcp-essentials'] = { completed: true, completedAt: '2026-01-05T12:00:00' };
    state.quizzes.push({
      id: 'q', quizId: 'lesson:ich-gcp-essentials', lessonId: 'ich-gcp-essentials',
      title: 'GCP', score: 5, total: 6, at: '2026-01-06T12:00:00', mode: 'lesson',
    });
    const s = computeStats(state, '2026-01-07');
    expect(s.todayMinutes).toBe(75);
    expect(s.totalMinutes).toBe(75);
    expect(s.activeDates).toEqual(['2026-01-05', '2026-01-06', '2026-01-07']);
    expect(s.streak).toBe(3);
  });

  it('counts mastered flashcards (box >= 2)', () => {
    const state = emptyState();
    const [c1, c2, c3] = FLASHCARDS;
    state.flashcards[c1.id] = { box: 3, lastSeen: '2026-01-05T10:00:00' };
    state.flashcards[c2.id] = { box: 2, lastSeen: '2026-01-05T10:00:00' };
    state.flashcards[c3.id] = { box: 1, lastSeen: '2026-01-05T10:00:00' };
    const s = computeStats(state, '2026-01-05');
    expect(s.flashcardsMastered).toBe(2);
  });

  it('every lesson has a valid phase id and quiz answers in range', () => {
    const phaseIds = new Set(['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7']);
    const ids = new Set<string>();
    for (const lesson of LESSONS) {
      expect(ids.has(lesson.id)).toBe(false);
      ids.add(lesson.id);
      expect(phaseIds.has(lesson.phaseId)).toBe(true);
      expect(lesson.quiz).toHaveLength(6);
      for (const q of lesson.quiz) {
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
      }
    }
  });
});

describe('achievements', () => {
  it('offers 12 unique achievements with distinct icons and descriptions', () => {
    expect(ACHIEVEMENTS).toHaveLength(12);
    expect(new Set(ACHIEVEMENTS.map((a) => a.id)).size).toBe(12);
    for (const a of ACHIEVEMENTS) {
      expect(a.title.length).toBeGreaterThan(2);
      expect(a.description.length).toBeGreaterThan(5);
    }
    expect(new Set(ACHIEVEMENTS.map((a) => a.icon)).size).toBeGreaterThanOrEqual(8);
  });

  it('unlocks nothing on a fresh profile and unlocks the first steps after one lesson', () => {
    const fresh = computeStats(emptyState(), '2026-01-05');
    expect(unlockedAchievements(fresh)).toHaveLength(0);

    const state = emptyState();
    state.lessons['cdm-role-trial-lifecycle'] = { completed: true, completedAt: '2026-01-05T10:00:00' };
    state.sessions.push({ id: 's', at: '2026-01-05T10:00:00', minutes: 130, label: 'Focus' });
    const basic = unlockedAchievements(computeStats(state, '2026-01-05')).map((a) => a.id);
    expect(basic).toEqual(expect.arrayContaining(['first-steps', 'getting-serious']));
  });

  it('unlocks phase achievements when all three lessons of that phase are complete', () => {
    const state = emptyState();
    for (const id of ['ich-gcp-essentials', 'part11-annex11-alcoa', 'csv-system-validation']) {
      state.lessons[id] = { completed: true, completedAt: '2026-01-05T10:00:00' };
    }
    const ids = unlockedAchievements(computeStats(state, '2026-01-05')).map((a) => a.id);
    expect(ids).toContain('regs-ready');
    expect(ids).not.toContain('cdisc-champion');
  });

  it('unlocks sharpshooter only with 3+ quizzes at 90%+ accuracy', () => {
    const state = emptyState();
    const push = (score: number, i: number) =>
      state.quizzes.push({
        id: `q${i}`, quizId: `lesson:l${i}`, title: `Quiz ${i}`, score, total: 10,
        at: `2026-01-0${i + 1}T10:00:00`, mode: 'lesson',
      });
    push(9, 0);
    push(10, 1);
    expect(unlockedAchievements(computeStats(state, '2026-01-05')).map((a) => a.id)).not.toContain('sharpshooter');
    push(9, 2);
    const ids = unlockedAchievements(computeStats(state, '2026-01-05')).map((a) => a.id);
    expect(ids).toEqual(expect.arrayContaining(['quiz-rookie', 'sharpshooter']));
  });
});
