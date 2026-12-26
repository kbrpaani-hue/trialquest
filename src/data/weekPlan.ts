import type { PlanDay } from '../types';

export const WEEK_ONE_PLAN: PlanDay[] = [
  {
    day: 1,
    title: 'Orient: the CDM role & the trial lifecycle',
    focus: 'Foundations',
    tasks: [
      { id: 'd1t1', text: 'Read the lessons on the CDM role and the trial lifecycle; write a 5-step data journey in your own words', minutes: 25 },
      { id: 'd1t2', text: 'Complete the Phase 0 lessons and their quizzes (aim for ≥ 5/6 on each)', minutes: 20 },
      { id: 'd1t3', text: 'Open a public trial synopsis and note its phase, primary endpoint and visit schedule', minutes: 20 },
      { id: 'd1t4', text: 'Review 10 flashcards from the Clinical Research deck', minutes: 10 },
    ],
    lessonIds: ['cdm-role-trial-lifecycle', 'protocol-to-data-plan', 'clinical-data-fundamentals'],
  },
  {
    day: 2,
    title: 'Regulations: GCP, Part 11 & data integrity',
    focus: 'Regulations',
    tasks: [
      { id: 'd2t1', text: 'Read ICH-GCP Essentials and list the five principles you can explain without notes', minutes: 25 },
      { id: 'd2t2', text: 'Study 21 CFR Part 11, Annex 11 and ALCOA+; match each ALCOA+ letter to one EDC feature', minutes: 30 },
      { id: 'd2t3', text: 'Read Computer System Validation; define URS, IQ, OQ, PQ and UAT in one line each', minutes: 25 },
      { id: 'd2t4', text: 'Quiz: complete the Phase 1 lesson quizzes', minutes: 15 },
    ],
    lessonIds: ['ich-gcp-essentials', 'part11-annex11-alcoa', 'csv-system-validation'],
  },
  {
    day: 3,
    title: 'CDISC standards: CDASH, SDTM & ADaM',
    focus: 'Standards',
    tasks: [
      { id: 'd3t1', text: 'Read CDISC Overview & CDASH; write three CDASH → SDTM name pairs from memory', minutes: 25 },
      { id: 'd3t2', text: 'Study SDTM domains and the --DY rule; calculate study days in the Lab → Dates tab', minutes: 30 },
      { id: 'd3t3', text: 'Read ADaM & Define-XML; sketch ADSL, BDS and OCCDS on one page', minutes: 25 },
      { id: 'd3t4', text: 'Explore the Lab → CDISC tab: search 5 variables from your notes', minutes: 15 },
    ],
    lessonIds: ['cdisc-overview-cdash', 'sdtm-domains-variables', 'adam-define-xml'],
  },
  {
    day: 4,
    title: 'Study start-up: CRF design, EDC & the DVP',
    focus: 'Design',
    tasks: [
      { id: 'd4t1', text: 'Read CRF & eCRF Design; list five rules for good fields and three design mistakes', minutes: 25 },
      { id: 'd4t2', text: 'Read EDC, IRT & Study Start-Up; note what UAT must cover and three common start-up pain points', minutes: 25 },
      { id: 'd4t3', text: 'Sketch one CRF form (vitals or AEs) with fields, codelists, units and SDTM annotations', minutes: 30 },
      { id: 'd4t4', text: 'Read DMP, DVP & Edit Checks; write five edit checks in the template format', minutes: 25 },
    ],
    lessonIds: ['crf-design-edc', 'edc-irt-startup', 'dvp-dmp-edit-checks'],
  },
  {
    day: 5,
    title: 'Cleaning: query lifecycle, coding & reconciliation',
    focus: 'Operations',
    tasks: [
      { id: 'd5t1', text: 'Read the query lifecycle lesson; write one strong and one weak query for a lab outlier', minutes: 25 },
      { id: 'd5t2', text: 'Read Medical Coding (MedDRA & WHO Drug); code 5 mock verbatim AE terms to PT/SOC', minutes: 25 },
      { id: 'd5t3', text: 'Read External Data & Reconciliation; list four sources and one check for each', minutes: 25 },
      { id: 'd5t4', text: 'Open Lab → Snippets and read the SQL reconciliation example; explain it aloud', minutes: 20 },
    ],
    lessonIds: ['data-entry-query-lifecycle', 'medical-coding-meddra', 'external-data-reconciliation'],
  },
  {
    day: 6,
    title: 'Lock, tools & career foundations',
    focus: 'Lock & tools',
    tasks: [
      { id: 'd6t1', text: 'Read Blinded Data Review & Pre-Lock Review; write a five-point lock-readiness checklist', minutes: 25 },
      { id: 'd6t2', text: 'Read Database Lock; list the typical sign-offs and what you would do about a post-lock issue', minutes: 20 },
      { id: 'd6t3', text: 'Read Excel & SAS/SQL lessons; complete one snippet in the Lab or a spreadsheet', minutes: 30 },
      { id: 'd6t4', text: 'Read RBQM, Metrics & Automation; define KRI and QTL in your own words', minutes: 20 },
    ],
    lessonIds: ['pre-lock-review', 'database-lock-unlock', 'excel-data-review', 'sas-sql-for-cdm', 'rbqm-metrics-automation'],
  },
  {
    day: 7,
    title: 'Consolidate & plan your capstone',
    focus: 'Consolidation',
    tasks: [
      { id: 'd7t1', text: 'Redo every missed quiz question and review 20 flashcards', minutes: 25 },
      { id: 'd7t2', text: 'Read the résumé/portfolio and interview lessons; draft two STAR stories from this week', minutes: 30 },
      { id: 'd7t3', text: 'Take the Phase 7 quiz and re-check the Lab helpers you used', minutes: 20 },
      { id: 'd7t4', text: 'Start your capstone: choose the mock study and list the nine deliverables with dates', minutes: 25 },
    ],
    lessonIds: ['archiving-etmf-audit-trail', 'cdm-resume-portfolio', 'cdm-interview-qa', 'cdm-capstone'],
  },
];
