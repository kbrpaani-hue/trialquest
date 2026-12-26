// Desktop smoke test: boots server.mjs on a free port with a throwaway data folder,
// then drives the production build in headless Chrome via raw CDP.
import fs from 'node:fs';
import { createChecker, launchChrome, PAGE_HELPERS as IN_PAGE_HELPERS, removeDir, sleep, startLocalServer } from './lib.mjs';

const STORAGE_KEY = 'trialquest:progress:v1';

const pad = (n) => String(n).padStart(2, '0');
const localKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (key, n) => {
  const [y, m, d] = key.split('-').map(Number);
  return localKey(new Date(y, m - 1, d + n));
};
const TODAY = localKey(new Date());

const { check, finish } = createChecker();
const server = await startLocalServer();
let chrome;

async function runTest(name, fn) {
  try {
    await fn();
  } catch (err) {
    check(name + ' (threw)', false, String(err.message || err).slice(0, 240));
  }
}

try {
  chrome = await launchChrome({ width: 1440, height: 1000 });
  const { send, evaluate, issues } = chrome;
  await send('Page.navigate', { url: server.url + '/#/' });
  await sleep(1500);

  await runTest('first run: welcome wizard captures profile and a user-chosen schedule', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      await waitFor(() => document.querySelector('.welcome-card'), 8000);
      const title = document.querySelector('.welcome-title')?.textContent || '';
      const options = document.querySelectorAll('.avatar-option').length;
      const checkedBefore = document.querySelector('.avatar-option[aria-checked="true"]')?.getAttribute('aria-label') || '';
      const stepDots = document.querySelectorAll('.wizard-steps li.current .wizard-dot').length;
      setInput(document.getElementById('welcome-name'), 'Ananya Rao');
      document.querySelector('.avatar-option[aria-label="DNA helix"]')?.click();
      await sleep(150);
      byText('.welcome-form button', 'Next: choose your schedule')?.click();
      await waitFor(() => document.getElementById('welcome-start-date'), 4000);
      await sleep(150);
      const step2Title = document.querySelector('.welcome-title')?.textContent || '';
      const defaultStart = document.getElementById('welcome-start-date')?.value || '';
      const defaultGoal = document.getElementById('welcome-goal')?.value || '';
      // make an explicit choice: 1h 30m goal and a suggested target date
      [...document.querySelectorAll('.welcome-form .chip')].find((c) => c.textContent.trim() === '1h 30m')?.click();
      await sleep(150);
      byText('.welcome-form button', 'Suggest')?.click();
      await sleep(200);
      const target = document.getElementById('welcome-target-date')?.value || '';
      const goalAfter = document.getElementById('welcome-goal')?.value || '';
      const stats = [...document.querySelectorAll('.schedule-preview .schedule-stat strong')].map((el) => el.textContent.trim());
      const verdict = document.querySelector('.schedule-verdict')?.textContent || '';
      byText('.welcome-form button', 'Start learning')?.click();
      await waitFor(() => document.querySelector('.hero-title'), 8000);
      await sleep(350);
      const stored = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');
      return {
        title, options, checkedBefore, stepDots, step2Title, defaultStart, defaultGoal,
        target, goalAfter, stats, verdict,
        hero: !!document.querySelector('.hero-title'),
        welcomeGone: !document.querySelector('.welcome-card'),
        profile: stored.profile,
        startDate: stored.startDate,
        dailyGoalMinutes: stored.dailyGoalMinutes,
        targetDate: stored.targetDate,
        chipName: document.querySelector('.profile-chip-name')?.textContent || '',
        avatar: document.querySelector('.profile-chip .vq-avatar')?.dataset.avatar || '',
      };
    `);
    check('welcome screen appears on a brand-new profile', /clinical data bench is ready/i.test(r.title), r.title);
    check('welcome offers 8 badges with Clipboard selected by default', r.options === 8 && r.checkedBefore === 'Clipboard', `${r.options} options, default=${r.checkedBefore}`);
    check('wizard advances to the study-plan step', r.stepDots === 1 && /Choose your own study schedule/i.test(r.step2Title), r.step2Title);
    check('schedule step defaults to today and a 60 min goal', r.defaultStart === TODAY && r.defaultGoal === '60', `${r.defaultStart} / ${r.defaultGoal}`);
    check('choosing 1h 30m + Suggest updates the preview', r.goalAfter === '90' && !!r.target && r.target > TODAY && r.stats.length === 2, `target=${r.target} stats=${r.stats.join(' | ')}`);
    check('preview explains the pace for the chosen goal', /comfortable|tight|lovely/i.test(r.verdict), r.verdict.trim().slice(0, 80));
    check(
      'wizard saves name, badge and the chosen schedule',
      r.hero && r.welcomeGone && r.profile?.name === 'Ananya Rao' && r.profile?.avatar === 'dna' && r.profile?.onboarded === true,
      JSON.stringify(r.profile),
    );
    check(
      'chosen schedule is stored (start today, 90 min/day, target date)',
      r.startDate === TODAY && r.dailyGoalMinutes === 90 && r.targetDate === r.target,
      `${r.startDate} / ${r.dailyGoalMinutes} / ${r.targetDate}`,
    );
    check('sidebar profile chip shows the new profile', r.chipName === 'Ananya Rao' && r.avatar === 'dna', `${r.chipName}/${r.avatar}`);
  });

  await runTest('dashboard: hero, schedule card, disk sync and server progress', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      await waitFor(() => document.querySelector('.hero-title'), 8000);
      await waitFor(() => /Saved/.test(document.querySelector('.sync-line')?.textContent || ''), 8000);
      await sleep(300);
      const tileLabels = [...document.querySelectorAll('.schedule-card .schedule-summary-label')].map((el) => el.textContent.trim());
      const tileValues = [...document.querySelectorAll('.schedule-card .schedule-summary-tile strong')].map((el) => el.textContent.trim());
      return {
        hero: document.querySelector('.hero-title')?.textContent || '',
        sync: document.querySelector('.sync-line')?.textContent || '',
        title: document.title,
        rootChildren: document.getElementById('root').children.length,
        hasSchedule: !!document.querySelector('.schedule-card'),
        pill: document.querySelector('.schedule-card .pace-pill')?.textContent.trim() || '',
        tileLabels, tileValues,
        heroChips: [...document.querySelectorAll('.hero-chip')].map((el) => el.textContent.trim()),
        adjustHref: document.querySelector('.schedule-card-actions a')?.getAttribute('href') || '',
      };
    `);
    check('dashboard hero renders the day plan or countdown', /^(Day \d+|Your journey starts in \d+ day)/i.test(r.hero.trim()), r.hero.trim().replace(/\s+/g, ' ').slice(0, 80));
    check('sync line says Saved to disk', /Saved to disk/i.test(r.sync), r.sync.trim().replace(/\s+/g, ' '));
    check('root is mounted', r.rootChildren > 0);
    check('schedule card shows the four schedule tiles', r.hasSchedule && ['Start date', 'Daily goal', 'Target date', 'Projected finish'].every((l) => r.tileLabels.includes(l)), r.tileLabels.join(', '));
    check('schedule card reflects the user-chosen goal and target', r.tileValues.includes('1h 30m') && !r.tileValues.includes('No deadline'), r.tileValues.join(' | '));
    check('schedule card shows a pace pill and Adjust schedule link', r.pill.length > 0 && r.adjustHref === '#/settings', `${r.pill} → ${r.adjustHref}`);
    check('hero chips include current phase and target', r.heroChips.some((c) => /Current phase:/.test(c)) && r.heroChips.some((c) => c.startsWith('Target ')), r.heroChips.join(' | '));
    check('document title is the TrialQuest base title', /TrialQuest/.test(r.title) && /Clinical Data Management/i.test(r.title), r.title);
  });

  await runTest('lessons list shows the full clinical data management curriculum', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/lessons';
      await sleep(700);
      const text = document.body.innerText;
      return {
        cards: document.querySelectorAll('.lesson-card').length,
        has24: /24 lessons/.test(text),
        has144: /144 quiz questions/.test(text),
        phasePills: document.querySelectorAll('.chip-row .chip').length,
      };
    `);
    check('24 lesson cards render', r.cards === 24, `${r.cards} cards`);
    check('header shows 24 lessons and 144 quiz questions', r.has24 && r.has144);
    check('phase filter renders all 8 phases plus All', r.phasePills === 9, `${r.phasePills} chips`);
  });

  await runTest('lesson: quiz answering, notes autosave, mark complete', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/lessons/cdm-role-trial-lifecycle';
      await sleep(600);
      const title = document.querySelector('.lesson-title')?.textContent || '';
      const qs = [...document.querySelectorAll('.quiz-q')];
      for (const q of qs) {
        const opt = q.querySelector('.quiz-opt');
        opt.click();
        await sleep(30);
      }
      await sleep(300);
      const summary = document.querySelector('.quiz-summary')?.textContent || '';
      const explains = document.querySelectorAll('.quiz-explain').length;
      const ta = document.querySelector('.notes-area');
      setInput(ta, 'My notes: SDV compares source documents with the CRF/eCRF.');
      await sleep(900);
      const mark = byText('.lesson-aside button', 'Mark lesson complete');
      mark?.click();
      await sleep(300);
      const doneBadge = byText('.lesson-header .badge', 'Completed') !== undefined;
      const stored = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');
      return {
        title, count: qs.length, explains, summary,
        notes: stored.lessons?.['cdm-role-trial-lifecycle']?.notes || '',
        completed: stored.lessons?.['cdm-role-trial-lifecycle']?.completed,
        lastScore: stored.lessons?.['cdm-role-trial-lifecycle']?.lastScore,
        quizzes: stored.quizzes?.length || 0,
        doneBadge,
      };
    `);
    check('lesson page title', r.title === 'The CDM Role & Trial Lifecycle', r.title);
    check('all 6 quiz questions answered with explanations', r.count === 6 && r.explains === r.count, `${r.explains}/${r.count}`);
    check('quiz summary appears with score', /%/.test(r.summary), r.summary.replace(/\s+/g, ' ').slice(0, 90));
    check('notes autosaved to localStorage', r.notes === 'My notes: SDV compares source documents with the CRF/eCRF.', r.notes);
    check('quiz recorded', r.quizzes >= 1 && typeof r.lastScore === 'number', `quizzes=${r.quizzes} lastScore=${r.lastScore}`);
    check('lesson marked complete', r.completed === true && r.doneBadge);
  });

  await runTest('lab: visit window calculator flags in-window, late and early visits', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/lab?tab=window';
      await sleep(600);
      const ref = document.getElementById('vw-ref')?.value || '';
      const initial = {
        pill: document.querySelector('.status-pill')?.textContent.trim() || '',
        day: document.querySelector('.result-big')?.textContent.trim() || '',
        pills: [...document.querySelectorAll('.lab-result-actions button')].map((b) => b.textContent.trim()),
      };
      setInput(document.getElementById('vw-visit'), '${addDays(TODAY, 40)}');
      await sleep(200);
      const late = {
        pill: document.querySelector('.status-pill')?.textContent.trim() || '',
        day: document.querySelector('.result-big')?.textContent.trim() || '',
        heroClass: document.querySelector('.lab-result-hero')?.className || '',
      };
      setInput(document.getElementById('vw-visit'), '${addDays(TODAY, 1)}');
      await sleep(200);
      const early = {
        pill: document.querySelector('.status-pill')?.textContent.trim() || '',
        day: document.querySelector('.result-big')?.textContent.trim() || '',
      };
      // day before reference start has no Day 0
      setInput(document.getElementById('vw-target'), '1');
      setInput(document.getElementById('vw-minus'), '0');
      setInput(document.getElementById('vw-plus'), '2');
      setInput(document.getElementById('vw-visit'), '${addDays(TODAY, -1)}');
      await sleep(200);
      const pre = {
        pill: document.querySelector('.status-pill')?.textContent.trim() || '',
        day: document.querySelector('.result-big')?.textContent.trim() || '',
      };
      // nominal day below 1 is clamped with a warning
      setInput(document.getElementById('vw-target'), '0');
      await sleep(200);
      const warn = document.querySelector('.schedule-warn')?.textContent || '';
      const note = document.querySelector('.lab-note')?.textContent || '';
      return { ref, initial, late, early, pre, warn, note };
    `);
    check('defaults use today as RFSTDTC and Day 30 in window', r.ref === TODAY && r.initial.pill === 'In window' && r.initial.day === 'Day 30', `${r.ref} / ${r.initial.pill} / ${r.initial.day}`);
    check('late visit is flagged late by 9 days on Day 41', r.late.pill === 'Late by 9 days' && r.late.day === 'Day 41' && /status-late/.test(r.late.heroClass), `${r.late.pill} / ${r.late.day}`);
    check('early visit is flagged early by 25 days on Day 2', r.early.pill === 'Early by 25 days' && r.early.day === 'Day 2', `${r.early.pill} / ${r.early.day}`);
    check('the day before RFSTDTC is Day -1, two days before a Day 1 window', r.pre.day === 'Day -1' && r.pre.pill === 'Early by 2 days', `${r.pre.day} / ${r.pre.pill}`);
    check('nominal day below 1 is clamped with a warning', /must be 1 or later/.test(r.warn), r.warn.trim().slice(0, 70));
    check('window note names the acceptable study days', /Day 1 to Day 3/.test(r.note), r.note.replace(/\s+/g, ' ').trim().slice(0, 80));
  });

  await runTest('lab: SDTM study day, ISO 8601 duration builder and age calculator', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/lab?tab=dates';
      await sleep(600);
      const inline = () => [...document.querySelectorAll('.lab-inline-result .result-big')].map((el) => el.textContent.trim());
      const iso = () => document.querySelector('.iso-code')?.textContent.trim() || '';
      const defaultIso = iso();
      const defaultDay = inline()[0];
      // study day: ref 2026-03-01
      setInput(document.getElementById('sd-ref'), '2026-03-01');
      await sleep(150);
      setInput(document.getElementById('sd-event'), '2026-03-01');
      await sleep(150);
      const day1 = inline()[0];
      setInput(document.getElementById('sd-event'), '2026-03-02');
      await sleep(150);
      const day2 = inline()[0];
      setInput(document.getElementById('sd-event'), '2026-02-28');
      await sleep(150);
      const dayMinus1 = inline()[0];
      // ISO duration builder
      setInput(document.getElementById('iso-months'), '0');
      setInput(document.getElementById('iso-days'), '0');
      setInput(document.getElementById('iso-weeks'), '2');
      await sleep(150);
      const isoWeeks = iso();
      setInput(document.getElementById('iso-days'), '3');
      await sleep(150);
      const isoDays = iso();
      setInput(document.getElementById('iso-hours'), '4');
      setInput(document.getElementById('iso-minutes'), '30');
      await sleep(150);
      const isoTime = iso();
      // age calculator
      setInput(document.getElementById('age-dob'), '1995-06-15');
      setInput(document.getElementById('age-on'), '2024-06-15');
      await sleep(150);
      const age1 = inline()[1];
      setInput(document.getElementById('age-dob'), '2000-02-29');
      setInput(document.getElementById('age-on'), '2025-02-28');
      await sleep(150);
      const ageLeap = inline()[1];
      setInput(document.getElementById('age-dob'), '1995-06-15');
      setInput(document.getElementById('age-on'), '1995-06-14');
      await sleep(150);
      const beforeBirth = document.querySelector('.schedule-warn')?.textContent || '';
      return { defaultIso, defaultDay, day1, day2, dayMinus1, isoWeeks, isoDays, isoTime, age1, ageLeap, beforeBirth };
    `);
    check('defaults show today as Day 1 and P6M15D duration', r.defaultDay === 'Day 1' && r.defaultIso === 'P6M15D', `${r.defaultDay} / ${r.defaultIso}`);
    check('SDTM study day: RFSTDTC is Day 1, next day is Day 2', r.day1 === 'Day 1' && r.day2 === 'Day 2', `${r.day1} / ${r.day2}`);
    check('SDTM study day: day before RFSTDTC is Day −1', r.dayMinus1 === 'Day −1', r.dayMinus1);
    check('ISO duration: 2 weeks alone is P2W', r.isoWeeks === 'P2W', r.isoWeeks);
    check('ISO duration: weeks convert to days when combined', r.isoDays === 'P17D' && r.isoTime === 'P17DT4H30M', `${r.isoDays} / ${r.isoTime}`);
    check('age at reference date counts completed years/months/days', r.age1 === '29y 0m 0d', r.age1);
    check('29 February birthday is clamped to 28 February', r.ageLeap === '25y 0m 0d', r.ageLeap);
    check('reference date before birth shows a warning', /before the date of birth/i.test(r.beforeBirth), r.beforeBirth.slice(0, 60));
  });

  await runTest('lab: SDTM / ADaM domain explorer search, class filter and variables', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/lab?tab=domains';
      await sleep(600);
      const itemCodes = () => [...document.querySelectorAll('.domain-item-code')].map((el) => el.textContent.trim());
      const initialCount = itemCodes().length;
      const initialHead = document.querySelector('.domain-list-head')?.textContent || '';
      const initialDetail = {
        code: document.querySelector('.domain-code-big')?.textContent.trim() || '',
        classPill: document.querySelector('.domain-class-pill')?.textContent.trim() || '',
        rows: document.querySelectorAll('.var-table tbody tr').length,
        vars: [...document.querySelectorAll('.var-name')].map((el) => el.textContent.trim()),
        hasStudyNote: !!document.querySelector('.domain-studyday'),
      };
      // class filter -> ADaM
      [...document.querySelectorAll('.snippet-toolbar .chip')].find((c) => c.textContent.includes('ADaM'))?.click();
      await sleep(200);
      const adamCodes = itemCodes();
      // pick the first ADaM domain
      document.querySelector('.domain-item')?.click();
      await sleep(200);
      const selectedCode = document.querySelector('.domain-code-big')?.textContent.trim() || '';
      const selectedClass = document.querySelector('.domain-class-pill')?.textContent.trim() || '';
      // clear filters via button
      byText('.domain-list-head button', 'Clear filters')?.click();
      await sleep(200);
      const clearedCount = itemCodes().length;
      // search by variable name
      const search = document.querySelector('.snippet-toolbar input[type="search"]');
      setInput(search, 'RFSTDTC');
      await sleep(250);
      const searchCodes = itemCodes();
      // search by domain code LB and select it
      setInput(search, 'LB');
      await sleep(250);
      const lbCodes = itemCodes();
      document.querySelector('.domain-item')?.click();
      await sleep(200);
      const lbDetail = document.querySelector('.domain-code-big')?.textContent.trim() || '';
      // no results state
      setInput(search, 'zzzz');
      await sleep(250);
      const emptyText = document.querySelector('.lab-empty')?.textContent || '';
      byText('.lab-empty button', 'Clear filters')?.click();
      await sleep(200);
      const restoredCount = itemCodes().length;
      return { initialCount, initialHead, initialDetail, adamCodes, selectedCode, selectedClass, clearedCount, searchCodes, lbCodes, lbDetail, emptyText, restoredCount };
    `);
    check('explorer lists 33 domains and opens DM by default', r.initialCount === 33 && /33\s*domains/.test(r.initialHead) && r.initialDetail.code === 'DM' && r.initialDetail.classPill === 'Special-Purpose', `${r.initialCount} / ${r.initialDetail.code} / ${r.initialDetail.classPill}`);
    check('DM variable table includes RFSTDTC and study-day note', r.initialDetail.rows >= 6 && r.initialDetail.vars.includes('RFSTDTC') && r.initialDetail.hasStudyNote, `${r.initialDetail.rows} rows`);
    check('ADaM class filter narrows the list to 4 ADaM datasets', r.adamCodes.length === 4 && r.selectedClass === 'ADaM' && r.adamCodes.includes(r.selectedCode), r.adamCodes.join(', '));
    check('clearing filters restores the full list', r.clearedCount === 33, `${r.clearedCount}`);
    check('searching RFSTDTC finds the DM domain', r.searchCodes.length === 1 && r.searchCodes[0] === 'DM', r.searchCodes.join(', '));
    check('searching LB finds and opens the LB domain', r.lbCodes[0] === 'LB' && r.lbDetail === 'LB', `${r.lbCodes.join(', ')} → ${r.lbDetail}`);
    check('no-match search shows an empty state that can be cleared', /No domains match/.test(r.emptyText) && r.restoredCount === 33, r.emptyText.replace(/\s+/g, ' ').trim().slice(0, 60));
  });

  await runTest('lab: snippet library lists 18 clinical snippets and filters', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/lab?tab=snippets';
      await sleep(600);
      const count = document.querySelectorAll('.snippet-card').length;
      const hero = document.querySelector('.snippets-hero')?.textContent || '';
      const search = document.querySelector('.snippet-toolbar input[type="search"]');
      setInput(search, 'SDTM');
      await sleep(250);
      const sdtmCount = document.querySelectorAll('.snippet-card').length;
      const firstTitle = document.querySelector('.snippet-title')?.textContent || '';
      setInput(search, 'zzzz');
      await sleep(250);
      const empty = !!document.querySelector('.empty-state');
      byText('.empty-state button', 'Clear filters')?.click();
      await sleep(200);
      const restored = document.querySelectorAll('.snippet-card').length;
      return { count, hero: hero.replace(/\\s+/g, ' ').trim(), sdtmCount, firstTitle, empty, restored };
    `);
    check('snippet library shows 18 cards with a SQL/SAS/Excel/CDISC hero', r.count === 18 && /SQL, SAS, Excel & CDISC Snippets/.test(r.hero), `${r.count} cards`);
    check('searching SDTM narrows the list', r.sdtmCount > 0 && r.sdtmCount < 18 && r.firstTitle.length > 0, `${r.sdtmCount} cards, first=${r.firstTitle}`);
    check('no-match search shows an empty state that can be cleared', r.empty && r.restored === 18, `restored=${r.restored}`);
  });

  await runTest('flashcards: 80-card deck, reveal, rate, advance, persistence', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/practice?tab=flashcards';
      await sleep(500);
      const startProgress = document.querySelector('.flash-progress-row')?.textContent || '';
      const front1 = document.querySelector('.flash-front')?.textContent || '';
      const hasBackBefore = !!document.querySelector('.flash-back');
      byText('.flash-actions button', 'Show answer').click();
      await sleep(200);
      const hasBack = !!document.querySelector('.flash-back');
      byText('.flash-actions button', 'Got it').click();
      await sleep(300);
      const front2 = document.querySelector('.flash-front')?.textContent || '';
      const stored = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');
      const boxes = Object.values(stored.flashcards || {}).map((c) => c.box);
      const progressText = document.querySelector('.flash-progress-row')?.textContent || '';
      return { startProgress, front1, hasBackBefore, hasBack, front2, boxes, progressText };
    `);
    check('deck starts at Card 1 of 80', /Card 1 of 80/.test(r.startProgress), r.startProgress.replace(/\s+/g, ' ').trim());
    check('answer hidden before reveal', r.hasBackBefore === false);
    check('answer shown after reveal', r.hasBack === true);
    check('card advances after rating', r.front1 !== r.front2 && /Card 2 of 80/.test(r.progressText), r.progressText.replace(/\s+/g, ' ').trim());
    check('card box promoted to 1', r.boxes.includes(1), JSON.stringify(r.boxes));
  });

  await runTest('practice: mixed challenge 10 random questions', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/practice?tab=quizzes';
      await sleep(500);
      byText('.quiz-hero-cta button', 'Start Mixed Challenge').click();
      await sleep(400);
      const title = document.querySelector('.quiz-title')?.textContent || '';
      const qs = [...document.querySelectorAll('.quiz-q')];
      for (const q of qs) { q.querySelectorAll('.quiz-opt')[1].click(); await sleep(15); }
      await sleep(350);
      const summary = document.querySelector('.quiz-summary')?.textContent || '';
      const stored = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');
      const mixed = (stored.quizzes || []).filter((q) => q.quizId === 'mixed');
      return { title, count: qs.length, hasSummary: !!summary, mixedCount: mixed.length, mixedTotal: mixed[0]?.total };
    `);
    check('mixed challenge starts', /Mixed Challenge/i.test(r.title), r.title);
    check('10 questions in mixed quiz', r.count === 10, String(r.count));
    check('mixed quiz summary appears', r.hasSummary);
    check('mixed quiz recorded with total 10', r.mixedCount >= 1 && r.mixedTotal === 10, `count=${r.mixedCount} total=${r.mixedTotal}`);
  });

  await runTest('focus timer: start, tick, pause, reset', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/focus';
      await sleep(500);
      const initial = document.querySelector('.focus-time')?.textContent;
      byText('.focus-actions button', 'Start focus').click();
      await sleep(1600);
      const running = { time: document.querySelector('.focus-time')?.textContent, title: document.title, label: document.querySelector('.focus-mode-label')?.textContent };
      byText('.focus-actions button', 'Pause').click();
      await sleep(250);
      const pausedLabel = document.querySelector('.focus-mode-label')?.textContent;
      const pausedTime = document.querySelector('.focus-time')?.textContent;
      await sleep(700);
      const stillPaused = document.querySelector('.focus-time')?.textContent;
      byText('.focus-actions button', 'Reset').click();
      await sleep(200);
      const reset = document.querySelector('.focus-time')?.textContent;
      return { initial, running, pausedLabel, pausedTime, stillPaused, reset };
    `);
    check('timer starts at 25:00', r.initial === '25:00', r.initial);
    check('timer counts down while running', r.running.time !== '25:00' && /^(24:5[0-9])$/.test(r.running.time || ''), r.running.time);
    check('tab title shows countdown', (r.running.title || '').endsWith('Focus · TrialQuest'), r.running.title);
    check('timer pauses', r.pausedLabel === 'Paused' && r.stillPaused === r.pausedTime, `${r.pausedTime} → ${r.stillPaused}`);
    check('timer resets to 25:00', r.reset === '25:00', r.reset);
  });

  await runTest('settings: schedule editing, theme toggle, copy/paste backup handoff', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/settings';
      await sleep(500);
      const date = document.getElementById('start-date')?.value;
      const goal = document.getElementById('daily-goal')?.value;
      const initialTheme = document.documentElement.dataset.theme;
      document.querySelector('.topbar button.icon-btn[aria-label="Toggle light or dark theme"]').click();
      await sleep(300);
      const newTheme = document.documentElement.dataset.theme;

      // pick a different start date -> Day 1 label + stored state follow it
      const future = '${addDays(TODAY, 7)}';
      setInput(document.getElementById('start-date'), future);
      await sleep(250);
      const afterStart = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');
      const todayBtn = byText('.settings-inline button', 'Today');
      const hasTodayBtn = !!todayBtn;
      todayBtn?.click();
      await sleep(250);
      const restoredStart = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}').startDate;

      // daily goal preset 2h sets 120 minutes
      byText('.settings-field .chip', '2h').click();
      await sleep(250);
      const goalText = document.getElementById('daily-goal')?.value;

      // target date must be after start date
      setInput(document.getElementById('target-date'), '${addDays(TODAY, -2)}');
      await sleep(250);
      const tooEarlyWarn = document.querySelector('.schedule-warn')?.textContent || '';
      const targetAfterBad = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}').targetDate;
      byText('.schedule-target-field button', 'Suggest')?.click();
      await sleep(300);
      const suggested = document.getElementById('target-date')?.value || '';
      const targetAfterSuggest = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}').targetDate;
      const previewStats = [...document.querySelectorAll('.schedule-preview .schedule-stat strong')].map((el) => el.textContent.trim());

      const hasCopy = !!byText('.settings-actions button', 'Copy backup');
      const hasPaste = !!byText('.settings-actions button', 'Import from text');

      // Copy the current backup, tweak it like another device would, and paste it back.
      const backup = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');
      backup.dailyGoalMinutes = 200;
      backup.lessons = backup.lessons || {};
      backup.lessons['cdm-capstone'] = { completed: true, completedAt: new Date().toISOString(), notes: 'pasted from device B' };
      byText('.settings-actions button', 'Import from text').click();
      await sleep(200);
      const panelOpen = !!document.getElementById('paste-backup-panel');
      setInput(document.getElementById('paste-backup'), JSON.stringify(backup));
      await sleep(150);
      byText('#paste-backup-panel button', 'Import pasted backup').click();
      await sleep(400);
      const okMsg = document.querySelector('.inline-msg-box.ok')?.textContent || '';
      const stored = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');

      // Invalid pasted text shows an error and leaves progress untouched.
      byText('.settings-actions button', 'Import from text').click();
      await sleep(200);
      setInput(document.getElementById('paste-backup'), 'not a backup');
      await sleep(150);
      byText('#paste-backup-panel button', 'Import pasted backup').click();
      await sleep(300);
      const badMsg = document.querySelector('.inline-msg-box.bad')?.textContent || '';
      const afterBad = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');

      return {
        date, goal, initialTheme, newTheme, afterStartDate: afterStart.startDate, hasTodayBtn, restoredStart,
        goalText, tooEarlyWarn, targetAfterBad, suggested, targetAfterSuggest, previewStats,
        hasCopy, hasPaste, panelOpen, okMsg, badMsg,
        storedGoalAfterImport: stored.dailyGoalMinutes,
        capstoneDone: stored.lessons?.['cdm-capstone']?.completed,
        capstoneNotes: stored.lessons?.['cdm-capstone']?.notes,
        keptFirst: stored.lessons?.['cdm-role-trial-lifecycle']?.completed,
        goalAfterBad: afterBad.dailyGoalMinutes,
      };
    `);
    check('start date reflects the onboarding choice (today)', r.date === TODAY && r.goal === '90', `${r.date} / goal=${r.goal}`);
    check('theme toggles light/dark', r.initialTheme !== r.newTheme && ['light', 'dark'].includes(r.newTheme), `${r.initialTheme} → ${r.newTheme}`);
    check('changing start date updates state; Today button restores it', r.afterStartDate === addDays(TODAY, 7) && r.hasTodayBtn && r.restoredStart === TODAY, `${r.afterStartDate} → ${r.restoredStart}`);
    check('daily goal preset 2h sets 120 minutes', r.goalText === '120', `slider=${r.goalText}`);
    check('target date before start is rejected with a warning', /must be after your start date/i.test(r.tooEarlyWarn) && r.targetAfterBad === null, r.tooEarlyWarn.slice(0, 70));
    check('Suggest sets a valid target date and refreshes the preview', !!r.suggested && r.targetAfterSuggest === r.suggested && r.previewStats.length === 2, `target=${r.suggested} stats=${r.previewStats.join(' | ')}`);
    check('copy backup + import from text buttons exist', r.hasCopy && r.hasPaste);
    check('paste panel opens', r.panelOpen === true);
    check('pasted backup imports successfully', /imported successfully/i.test(r.okMsg) && r.storedGoalAfterImport === 200, r.okMsg.trim());
    check('imported progress merges from other device', r.capstoneDone === true && r.capstoneNotes === 'pasted from device B' && r.keptFirst === true);
    check('invalid pasted backup is rejected with a message', /could not parse/i.test(r.badMsg) && r.goalAfterBad === 200, r.badMsg.trim());
  });

  await runTest('persistence: reload keeps progress and theme; disk file written', async () => {
    await sleep(900); // let the debounced disk save finish
    await send('Page.reload', { ignoreCache: true });
    await sleep(1500);
    const r = await evaluate(`${IN_PAGE_HELPERS}
      await waitFor(() => document.querySelector('.hero-title'), 8000);
      await waitFor(() => /Saved/.test(document.querySelector('.sync-line')?.textContent || ''), 8000);
      const theme = document.documentElement.dataset.theme;
      const stored = JSON.parse(localStorage.getItem('${STORAGE_KEY}') || '{}');
      location.hash = '#/lessons/cdm-role-trial-lifecycle';
      await sleep(700);
      const done = byText('.lesson-header .badge', 'Completed') !== undefined;
      const ta = document.querySelector('.notes-area')?.value || '';
      return { done, ta, theme, goal: stored.dailyGoalMinutes, target: stored.targetDate, capstone: stored.lessons?.['cdm-capstone']?.completed };
    `);
    check('lesson completion survives reload', r.done === true);
    check('notes survive reload', /SDV compares source/.test(r.ta), r.ta);
    check('imported capstone + goal + target survive reload', r.capstone === true && r.goal === 200 && !!r.target, `goal=${r.goal} target=${r.target}`);
    check('theme survives reload', r.theme === 'light' || r.theme === 'dark', r.theme);
    await sleep(600);
    const disk = fs.existsSync(server.dataFile) ? JSON.parse(fs.readFileSync(server.dataFile, 'utf8')) : null;
    check(
      'progress.json written to the data folder',
      !!disk && disk.lessons?.['cdm-role-trial-lifecycle']?.completed === true && disk.dailyGoalMinutes === 200 && Boolean(disk.targetDate),
      disk ? `goal=${disk.dailyGoalMinutes} target=${disk.targetDate}` : 'missing',
    );
    check(
      'progress.json keeps the profile (name + badge) across reloads',
      !!disk && disk.profile?.name === 'Ananya Rao' && disk.profile?.avatar === 'dna' && disk.profile?.onboarded === true,
      disk ? JSON.stringify(disk.profile) : 'missing',
    );
    const welcomedAgain = await evaluate(`return !!document.querySelector('.welcome-card')`);
    check('welcome screen does not reappear after onboarding', welcomedAgain === false);
  });

  await runTest('mobile layout: dashboard renders without sidebar', async () => {
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/';
      await sleep(700);
      const sb = getComputedStyle(document.querySelector('.sidebar')).display;
      const mb = getComputedStyle(document.querySelector('.mobile-bar')).display;
      const mn = getComputedStyle(document.querySelector('.mobile-nav')).display;
      const overflowX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      return { sb, mb, mn, overflowX, hero: !!document.querySelector('.hero') };
    `);
    check('sidebar hidden on mobile', r.sb === 'none', r.sb);
    check('mobile bar + nav visible', r.mb === 'flex' && r.mn === 'flex');
    check('no horizontal overflow on mobile dashboard', r.overflowX <= 1, `overflow=${r.overflowX}px`);
    await send('Emulation.clearDeviceMetricsOverride');
  });

  await runTest('lesson pages: 24 lessons render and none overflow horizontally', async () => {
    const r = await evaluate(`${IN_PAGE_HELPERS}
      location.hash = '#/lessons';
      await sleep(500);
      const hrefs = [...document.querySelectorAll('.lesson-card')].map((a) => a.getAttribute('href'));
      const bad = [];
      for (const href of hrefs) {
        location.hash = href;
        await sleep(280);
        const title = document.querySelector('.lesson-title')?.textContent || '';
        const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const blocks = document.querySelectorAll('.lesson-body .block, .lesson-main > *').length;
        if (!title || overflow > 1 || blocks === 0) bad.push(href + ' title=' + title + ' overflow=' + overflow + ' blocks=' + blocks);
      }
      return { count: hrefs.length, bad };
    `);
    check('all 24 lesson pages render without errors', r.count === 24 && r.bad.length === 0, r.bad.slice(0, 3).join(' | ') || `${r.count} lessons`);
  });

  await runTest('console and network are clean', async () => {
    const consoleErrors = issues.console.filter((c) => !/favicon/i.test(c));
    const bad = issues.bad.filter((b) => !/favicon\.ico/i.test(b));
    check('no console errors or uncaught exceptions', consoleErrors.length === 0, consoleErrors.slice(0, 4).join(' || '));
    check('no failed requests (4xx/5xx)', bad.length === 0, bad.slice(0, 4).join(' | '));
  });
} catch (err) {
  console.error('FATAL', err);
  check('smoke run completed', false, String(err.message || err).slice(0, 240));
} finally {
  if (chrome) await chrome.close();
  server.stop();
  removeDir(server.dataDir);
  const failed = finish();
  process.exit(failed.length ? 1 : 0);
}
