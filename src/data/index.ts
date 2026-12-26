import type { Lesson, LessonProgress, Phase } from '../types';
import { PHASES, PHASE_MAP } from './phases';
import { LESSONS_PHASE_0 } from './lessons/phase0';
import { LESSONS_PHASE_1 } from './lessons/phase1';
import { LESSONS_PHASE_2 } from './lessons/phase2';
import { LESSONS_PHASE_3 } from './lessons/phase3';
import { LESSONS_PHASE_4 } from './lessons/phase4';
import { LESSONS_PHASE_5 } from './lessons/phase5';
import { LESSONS_PHASE_6 } from './lessons/phase6';
import { LESSONS_PHASE_7 } from './lessons/phase7';

export { PHASES, PHASE_MAP };
export { FLASHCARDS } from './flashcards';
export { SNIPPETS } from './snippets';
export { WEEK_ONE_PLAN } from './weekPlan';
export { SDTM_DOMAINS, SDTM_STUDY_DAY_NOTE } from './sdtm';
export type { SdtmDomain } from './sdtm';

export const LESSONS: Lesson[] = [
  ...LESSONS_PHASE_0,
  ...LESSONS_PHASE_1,
  ...LESSONS_PHASE_2,
  ...LESSONS_PHASE_3,
  ...LESSONS_PHASE_4,
  ...LESSONS_PHASE_5,
  ...LESSONS_PHASE_6,
  ...LESSONS_PHASE_7,
].sort((a, b) => a.order - b.order);

export const LESSON_MAP: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.id, l]),
);

/** Estimated total study minutes: lesson reading time plus two minutes per quiz question. */
export const CURRICULUM_MINUTES: number = LESSONS.reduce(
  (sum, l) => sum + l.minutes + l.quiz.length * 2,
  0,
);

export function lessonsByPhase(phaseId: string): Lesson[] {
  return LESSONS.filter((l) => l.phaseId === phaseId);
}

export function phaseForLesson(lesson: Lesson): Phase {
  return PHASE_MAP[lesson.phaseId];
}

export function nextLessonId(progress: Record<string, LessonProgress>): string | null {
  const next = LESSONS.find((l) => !progress[l.id]?.completed);
  return next ? next.id : null;
}

export function allQuestionsForPhase(phaseId: string) {
  return lessonsByPhase(phaseId).flatMap((l) => l.quiz.map((q) => ({ ...q, lessonId: l.id })));
}

export function allQuestions() {
  return LESSONS.flatMap((l) => l.quiz.map((q) => ({ ...q, lessonId: l.id, phaseId: l.phaseId })));
}
