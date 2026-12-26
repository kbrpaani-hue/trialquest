// Android (APK) mode check. Emulates MainActivity: static assets served by a tiny
// http server, the window.TrialQuestAndroid JS bridge and the injected link handler.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createChecker, DIST, launchChrome, PAGE_HELPERS as HELPERS, sleep } from './lib.mjs';

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('dist/index.html not found — run "npm run build" first');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

// Same logic as MainActivity.serveAsset()
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  let p = decodeURIComponent(url.pathname);
  if (p === '/' || p === '') p = '/index.html';
  if (p.startsWith('/api/')) {
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"ok":false,"progress":null,"error":"No disk API in the Android app"}');
    return;
  }
  const rel = p.replace(/^\/+/, '');
  if (rel.includes('..')) { res.writeHead(403); res.end('Forbidden'); return; }
  let file = path.join(DIST, rel);
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    if (!rel.includes('.')) file = path.join(DIST, 'index.html');
    else { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('Not found'); return; }
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

// Must match android/app/java/com/trialquest/app/MainActivity.java BRIDGE_JS / link handler.
const ANDROID_LINK_JS =
  '(function(){'
  + 'if (window.__tqNativeLinks) return; window.__tqNativeLinks = true;'
  + "function ext(href){ return typeof href === 'string' && /^https?:\\/\\//i.test(href); }"
  + "document.addEventListener('click', function(e){"
  + '  var el = e.target;'
  + "  while (el && el !== document && !(el.tagName === 'A')) el = el.parentNode;"
  + "  if (!el || el.tagName !== 'A') return;"
  + "  var href = el.getAttribute('href') || '';"
  + '  if (ext(href)) { e.preventDefault(); window.location.href = href; }'
  + '}, true);'
  + 'var nativeOpen = window.open;'
  + 'window.open = function(u){ if (ext(String(u))) { window.location.href = String(u); return null; }'
  + '  return nativeOpen ? nativeOpen.apply(window, arguments) : null; };'
  + '})();';

const BRIDGE_JS = `
  window.__bridge = { copies: [], exports: [] };
  window.TrialQuestAndroid = {
    platform: function () { return 'android'; },
    copyToClipboard: function (t) { window.__bridge.copies.push(t); return true; },
    exportBackup: function (name, json) { window.__bridge.exports.push({ name: name, json: json }); return 'Download/TrialQuest/' + name; }
  };
`;

const { check, finish } = createChecker();
let chrome;
try {
  chrome = await launchChrome({ width: 412, height: 915 });
  const { send, evaluate, issues } = chrome;
  await send('Page.addScriptToEvaluateOnNewDocument', { source: BRIDGE_JS });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: ANDROID_LINK_JS });
  await send('Emulation.setDeviceMetricsOverride', { width: 412, height: 915, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: `${BASE}/index.html#/` });
  await sleep(1600);

  // 0. First run: welcome wizard creates the local profile + default schedule (no account, no network)
  let r = await evaluate(`${HELPERS}
    await waitFor(() => document.querySelector('.welcome-card'), 8000);
    await sleep(200);
    const options = document.querySelectorAll('.avatar-option').length;
    const overflowX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    setInput(document.getElementById('welcome-name'), 'Android Tester');
    document.querySelector('.avatar-option[aria-label="Capsule"]')?.click();
    await sleep(150);
    byText('.welcome-form button', 'Next: choose your schedule')?.click();
    await waitFor(() => document.getElementById('welcome-start-date'), 4000);
    await sleep(250);
    const overflowPlan = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const start = document.getElementById('welcome-start-date')?.value || '';
    const goal = document.getElementById('welcome-goal')?.value || '';
    byText('.welcome-form button', 'Start learning')?.click();
    await waitFor(() => document.querySelector('.hero-title'), 8000);
    await sleep(400);
    const stored = JSON.parse(localStorage.getItem('trialquest:progress:v1') || '{}');
    return { options, overflowX, overflowPlan, start, goal, profile: stored.profile, startDate: stored.startDate, dailyGoal: stored.dailyGoalMinutes, lock: localStorage.getItem('trialquest:lock:v1') };
  `);
  check('first-run welcome wizard works on a phone screen', r.options === 8 && r.overflowX <= 1 && r.overflowPlan <= 1 && r.profile?.name === 'Android Tester' && r.profile?.avatar === 'pill' && r.profile?.onboarded === true, `${JSON.stringify(r.profile)} overflow=${r.overflowX}/${r.overflowPlan}px`);
  check('phone onboarding defaults to today, 60 min/day, no target, no PIN', !!r.start && r.start === r.startDate && r.goal === '60' && r.dailyGoal === 60 && r.lock === null, `${r.startDate} / ${r.dailyGoal}`);

  // 1. Boot & device-storage status
  r = await evaluate(`${HELPERS}
    await waitFor(() => document.querySelector('.hero-title'), 8000);
    await sleep(300);
    return {
      hero: document.querySelector('.hero-title')?.textContent || '',
      sync: document.querySelector('.sync-line')?.textContent || '',
      cards: document.querySelectorAll('.stat-card').length,
      schedule: !!document.querySelector('.schedule-card'),
      sw: 'serviceWorker' in navigator ? (await navigator.serviceWorker.getRegistrations()).length : -1,
    };
  `);
  check('app boots in Android mode', /^(Day \d+|Your journey starts in \d+ days?)/.test(r.hero), r.hero);
  check('dashboard schedule card renders in APK mode', r.schedule === true && r.cards >= 4, `${r.cards} stat cards`);
  check('sync status says "Saved on device"', /Saved on device/i.test(r.sync), r.sync.trim());
  check('no service worker registered in APK mode', r.sw === 0, `registrations=${r.sw}`);

  // 2. Lesson completion persists (localStorage only)
  r = await evaluate(`${HELPERS}
    location.hash = '#/lessons/cdm-role-trial-lifecycle';
    await sleep(700);
    const title = document.querySelector('.lesson-title')?.textContent || '';
    const qs = [...document.querySelectorAll('.quiz-q')];
    for (const q of qs) { q.querySelector('.quiz-opt').click(); await sleep(25); }
    await sleep(300);
    setInput(document.querySelector('.notes-area'), 'Android notes: keep it offline.');
    await sleep(500);
    byText('.lesson-aside button', 'Mark lesson complete')?.click();
    await sleep(400);
    const stored = JSON.parse(localStorage.getItem('trialquest:progress:v1') || '{}');
    return {
      title, qs: qs.length, blocks: document.querySelectorAll('.lesson-body .block, .lesson-main > *').length,
      done: stored.lessons?.['cdm-role-trial-lifecycle']?.completed,
      notes: stored.lessons?.['cdm-role-trial-lifecycle']?.notes, quizzes: stored.quizzes?.length || 0,
      summary: !!document.querySelector('.quiz-summary'),
    };
  `);
  check('lesson renders on a phone screen', r.title === 'The CDM Role & Trial Lifecycle' && r.qs === 6 && r.blocks > 0, `${r.qs} quiz questions, ${r.blocks} blocks`);
  check('quiz works on mobile', r.quizzes >= 1 && r.summary);
  check('notes + completion saved to device storage', r.done === true && r.notes === 'Android notes: keep it offline.');

  // 3. Lab "Copy result" uses the native clipboard bridge
  r = await evaluate(`${HELPERS}
    location.hash = '#/lab?tab=window';
    await sleep(700);
    const before = window.__bridge.copies.length;
    byText('.lab-result-actions button', 'Copy result')?.click();
    await sleep(250);
    return { before, after: window.__bridge.copies.length, last: window.__bridge.copies.at(-1) || '', isCopied: !!document.querySelector('.lab-result-actions svg.lucide-check') };
  `);
  check('visit-window Copy result uses the native bridge', r.after === r.before + 1 && /Visit window: nominal Day 29/.test(r.last) && r.isCopied, `${r.last.slice(0, 48)}… copied=${r.isCopied}`);

  // 4. Settings: storage text, copy backup + export via bridge, pasted import
  r = await evaluate(`${HELPERS}
    location.hash = '#/settings';
    await sleep(700);
    const storageText = document.querySelector('#data .storage-status')?.textContent || '';
    const before = window.__bridge.copies.length;
    byText('.settings-actions button', 'Copy backup')?.click();
    await sleep(350);
    const copied = window.__bridge.copies.at(-1) || '';
    const copyFlash = document.querySelector('.settings-actions .inline-msg')?.textContent || '';
    let copyParsed = null; try { copyParsed = JSON.parse(copied); } catch {}
    byText('.settings-actions button', 'Export backup')?.click();
    await sleep(400);
    const flash = document.querySelector('.settings-actions .inline-msg')?.textContent || '';
    const exp = window.__bridge.exports.at(-1) || {};
    let parsed = null; try { parsed = JSON.parse(exp.json); } catch {}
    return {
      storageText: storageText.replace(/\\s+/g, ' ').trim(),
      copyCount: window.__bridge.copies.length - before,
      copyFlash: copyFlash.trim(), copyGoal: copyParsed?.dailyGoalMinutes, copyDone: copyParsed?.lessons?.['cdm-role-trial-lifecycle']?.completed,
      flash: flash.trim(),
      exportName: exp.name, parsedOk: !!parsed, exportDone: parsed?.lessons?.['cdm-role-trial-lifecycle']?.completed,
    };
  `);
  check('settings shows "Saved on this device"', /Saved on this device/i.test(r.storageText) && !/this browser only/i.test(r.storageText), r.storageText.slice(0, 70));
  check('copy backup uses the native clipboard bridge with full progress JSON', r.copyCount === 1 && /Backup copied/i.test(r.copyFlash) && r.copyDone === true && typeof r.copyGoal === 'number', r.copyFlash);
  check('export backup goes through native bridge', /^trialquest-backup-\d{4}-\d{2}-\d{2}\.json$/.test(r.exportName || '') && /Backup saved to Downloads\/TrialQuest/.test(r.flash), r.exportName);
  check('exported JSON contains progress', r.parsedOk && r.exportDone === true);

  // 5. Reload: progress survives, still native mode
  await send('Page.reload', { ignoreCache: true });
  await sleep(1500);
  r = await evaluate(`${HELPERS}
    await waitFor(() => document.querySelector('.hero-title'), 8000);
    await sleep(300);
    return {
      sync: document.querySelector('.sync-line')?.textContent || '',
      stored: JSON.parse(localStorage.getItem('trialquest:progress:v1') || '{}').lessons?.['cdm-role-trial-lifecycle']?.completed,
      bridge: !!window.TrialQuestAndroid,
    };
  `);
  check('progress survives reload in APK mode', r.stored === true && /Saved on device/i.test(r.sync) && r.bridge === true);

  // 6. Theme toggle & flashcards still work
  r = await evaluate(`${HELPERS}
    const before = document.documentElement.dataset.theme;
    document.querySelector('.topbar button.icon-btn[aria-label="Toggle light or dark theme"]')?.click();
    await sleep(350);
    const after = document.documentElement.dataset.theme;
    location.hash = '#/practice?tab=flashcards';
    await sleep(600);
    byText('.flash-actions button', 'Show answer')?.click();
    await sleep(200);
    byText('.flash-actions button', 'Got it')?.click();
    await sleep(300);
    return { before, after, back: !!document.querySelector('.flash-back'), progress: document.querySelector('.flash-progress-row')?.textContent?.trim() };
  `);
  check('theme toggle works', r.before !== r.after && ['light', 'dark'].includes(r.after), `${r.before} → ${r.after}`);
  check('flashcards work', /Card 2 of 80/.test(r.progress || ''), r.progress);

  // 7. Mobile layout on every main route: no horizontal overflow
  r = await evaluate(`${HELPERS}
    const routes = ['#/', '#/lessons', '#/lessons/cdm-role-trial-lifecycle', '#/lessons/cdm-capstone', '#/practice', '#/lab', '#/lab?tab=window', '#/lab?tab=dates', '#/lab?tab=domains', '#/lab?tab=snippets', '#/focus', '#/settings', '#/login'];
    const bad = [];
    for (const route of routes) {
      location.hash = route;
      await sleep(450);
      const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      if (overflow > 1) bad.push(route + ' overflow=' + overflow);
    }
    return { bad };
  `);
  check('no horizontal overflow on mobile routes', r.bad.length === 0, r.bad.slice(0, 3).join(' | ') || '13 routes clean');

  // 8. Native link handler installed; snippet library renders in APK mode
  r = await evaluate(`${HELPERS}
    location.hash = '#/lab?tab=snippets';
    await sleep(600);
    return { linkHandler: window.__tqNativeLinks === true, snippets: document.querySelectorAll('.snippet-card').length };
  `);
  check('native link handler installed; snippet library renders in APK mode', r.linkHandler && r.snippets === 18, `handler=${r.linkHandler} snippets=${r.snippets}`);

  const shotDir = path.join(os.tmpdir(), 'tq-native-shots');
  fs.mkdirSync(shotDir, { recursive: true });
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(shotDir, 'dashboard.png'), Buffer.from(shot.data, 'base64'));

  const consoleErrors = issues.console.filter((c) => !/favicon/i.test(c));
  check('no console errors or uncaught exceptions', consoleErrors.length === 0, consoleErrors.slice(0, 4).join(' || '));
} catch (err) {
  check('native test threw', false, String(err.message || err).slice(0, 300));
} finally {
  if (chrome) await chrome.close();
  server.close();
  const failed = finish();
  process.exit(failed.length ? 1 : 0);
}
