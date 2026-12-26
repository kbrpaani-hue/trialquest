import { describe, expect, it } from 'vitest';
import {
  CURRICULUM_MINUTES,
  FLASHCARDS,
  LESSONS,
  LESSON_MAP,
  PHASES,
  SDTM_DOMAINS,
  SNIPPETS,
  WEEK_ONE_PLAN,
  lessonsByPhase,
} from './index';

describe('curriculum content', () => {
  it('has 24 lessons numbered contiguously from 0 with unique ids', () => {
    expect(LESSONS).toHaveLength(24);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(24);
    expect(LESSONS.map((l) => l.order)).toEqual(LESSONS.map((_, i) => i));
  });

  it('has 8 phases with 3 lessons each', () => {
    expect(PHASES).toHaveLength(8);
    expect(PHASES.map((p) => p.order)).toEqual(PHASES.map((_, i) => i));
    for (const phase of PHASES) {
      expect(lessonsByPhase(phase.id)).toHaveLength(3);
      expect(phase.topics.length).toBeGreaterThanOrEqual(5);
      expect(phase.color).toMatch(/^#[0-9a-f]{6}$/i);
      expect(phase.colorInk).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it('has unique quiz ids and 6 questions per lesson', () => {
    const ids = new Set<string>();
    let total = 0;
    for (const lesson of LESSONS) {
      expect(lesson.quiz).toHaveLength(6);
      for (const q of lesson.quiz) {
        expect(ids.has(q.id)).toBe(false);
        ids.add(q.id);
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
        expect(q.explain.length).toBeGreaterThan(10);
        total++;
      }
    }
    expect(total).toBe(144);
  });

  it('has well-formed lesson content', () => {
    for (const lesson of LESSONS) {
      expect(lesson.title.length).toBeGreaterThan(3);
      expect(lesson.subtitle.length).toBeGreaterThan(3);
      expect(lesson.minutes).toBeGreaterThan(0);
      expect(lesson.tags.length).toBeGreaterThan(0);
      expect(lesson.blocks.length).toBeGreaterThanOrEqual(6);
      const calloutVariants = new Set(['tip', 'warn', 'key', 'info', 'success']);
      let hasKeyCallout = false;
      for (const block of lesson.blocks) {
        if (block.type === 'callout') {
          expect(calloutVariants.has(block.variant)).toBe(true);
          if (block.variant === 'key') hasKeyCallout = true;
        }
        if (block.type === 'table') {
          expect(block.headers.length).toBeGreaterThan(0);
          for (const row of block.rows) expect(row.length).toBe(block.headers.length);
        }
        if (block.type === 'compare') {
          expect(block.left.length).toBeGreaterThan(0);
          expect(block.right.length).toBe(block.left.length);
        }
        if (block.type === 'code') expect(block.code.trim().length).toBeGreaterThan(10);
      }
      expect(hasKeyCallout).toBe(true);
      expect(LESSON_MAP[lesson.id]).toBe(lesson);
    }
  });

  it('has a sensible total study time and unique lesson lookup', () => {
    expect(CURRICULUM_MINUTES).toBeGreaterThan(500);
    expect(CURRICULUM_MINUTES).toBeLessThan(900);
    expect(Object.keys(LESSON_MAP)).toHaveLength(24);
  });

  it('covers every phase and references only real lessons in the week plan', () => {
    for (const lesson of LESSONS) {
      expect(PHASES.some((p) => p.id === lesson.phaseId)).toBe(true);
    }
    expect(WEEK_ONE_PLAN).toHaveLength(7);
    expect(WEEK_ONE_PLAN.map((d) => d.day)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    const ids = new Set(LESSONS.map((l) => l.id));
    const taskIds = new Set<string>();
    let day1Covered = false;
    for (const day of WEEK_ONE_PLAN) {
      expect(day.tasks.length).toBeGreaterThanOrEqual(3);
      for (const t of day.tasks) {
        expect(taskIds.has(t.id)).toBe(false);
        taskIds.add(t.id);
        expect(t.text.length).toBeGreaterThan(10);
      }
      for (const id of day.lessonIds) {
        expect(ids.has(id)).toBe(true);
        if (day.day === 1) day1Covered = true;
      }
    }
    expect(day1Covered).toBe(true);
    // every lesson is referenced somewhere in the week plan
    const referenced = new Set(WEEK_ONE_PLAN.flatMap((d) => d.lessonIds));
    for (const lesson of LESSONS) expect(referenced.has(lesson.id)).toBe(true);
  });

  it('has 80 valid flashcards with unique ids, 10 per phase', () => {
    expect(FLASHCARDS).toHaveLength(80);
    expect(new Set(FLASHCARDS.map((c) => c.id)).size).toBe(80);
    for (const phase of PHASES) {
      expect(FLASHCARDS.filter((c) => c.phaseId === phase.id)).toHaveLength(10);
    }
    for (const card of FLASHCARDS) {
      expect(card.front.length).toBeGreaterThan(3);
      expect(card.back.length).toBeGreaterThan(20);
    }
  });

  it('has 18 snippets with unique ids, varied languages and real code', () => {
    expect(SNIPPETS).toHaveLength(18);
    expect(new Set(SNIPPETS.map((s) => s.id)).size).toBe(18);
    const langs = new Set(SNIPPETS.map((s) => s.lang));
    for (const lang of ['sql', 'sas', 'excel', 'text', 'xml']) expect(langs.has(lang)).toBe(true);
    for (const snippet of SNIPPETS) {
      expect(snippet.title.length).toBeGreaterThan(3);
      expect(snippet.description.length).toBeGreaterThan(20);
      expect(snippet.tags.length).toBeGreaterThan(0);
      expect(snippet.code.trim().length).toBeGreaterThan(40);
    }
  });

  it('has a searchable SDTM/ADaM reference with unique domain codes and named variables', () => {
    expect(SDTM_DOMAINS.length).toBeGreaterThanOrEqual(25);
    expect(new Set(SDTM_DOMAINS.map((d) => d.code)).size).toBe(SDTM_DOMAINS.length);
    const classes = new Set(SDTM_DOMAINS.map((d) => d.cls));
    for (const cls of ['Special-Purpose', 'Interventions', 'Events', 'Findings', 'Relationship', 'ADaM']) {
      expect(classes.has(cls as never)).toBe(true);
    }
    for (const domain of SDTM_DOMAINS) {
      expect(domain.vars.length).toBeGreaterThanOrEqual(4);
      for (const variable of domain.vars) {
        expect(variable.name).toMatch(/^[A-Z][A-Z0-9-]*$/);
        expect(variable.label.length).toBeGreaterThanOrEqual(3);
      }
    }
    const lb = SDTM_DOMAINS.find((d) => d.code === 'LB');
    expect(lb?.vars.some((x) => x.name === 'LBORRES')).toBe(true);
    const ae = SDTM_DOMAINS.find((d) => d.code === 'AE');
    expect(ae?.vars.some((x) => x.name === 'AEDECOD')).toBe(true);
  });
});
