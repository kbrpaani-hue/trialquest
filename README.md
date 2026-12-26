# TrialQuest — Clinical Data Management Academy

An offline-first study companion for going from **zero to Clinical Data Manager (CDM)**.
It covers the global fundamentals of clinical data management — ICH-GCP, FDA 21 CFR Part 11 / EU Annex 11
and ALCOA+, computer system validation, CDISC (CDASH, SDTM, ADaM, Define-XML), MedDRA / WHO Drug coding,
query management, database lock and RBQM — in **8 phases**, **24 lessons**, **144 quiz questions**,
**80 flashcards**, a clinical lab with **4 tools** (visit-window calculator, SDTM study day / ISO 8601
duration / age calculators, a 33-domain SDTM & ADaM explorer, and **18 copy-ready SQL / SAS / Excel / CDISC
snippets**), and a focus timer that logs your study time.

**Live website:** <https://kbrpaani-hue.github.io/trialquest/> — open it from any device (phone, tablet,
laptop), no install and no account needed; it is also installable as a PWA and keeps working offline
after the first visit.

> **Educational use only.** TrialQuest is a study aid, not regulatory, legal or medical advice. Regulations,
> guidance and standard versions change and differ between regions (for example FDA, EMA, MHRA, CDSCO, PMDA).
> Always check the current official text and your organisation's SOPs. Vendor and tool names appear only as
> examples — no endorsement or product-specific instruction is implied.

Everything runs locally on your computer — no account, no cloud, no internet required. A **local profile**
(name + badge) is set up on first launch together with **your own study schedule**, an optional **PIN lock**
can gate the app on your device, and an optional **cloud sync** can keep progress in step across devices via
your own free Supabase project — see [Profile, PIN lock & account sync](#profile-pin-lock--account-sync-login).
The same app is also published as an open website on GitHub Pages (see
[Publish the website](#publish-the-website-github-pages)) and as an Android APK.

---

## Quick start

**Windows (easiest):** double-click **`start.bat`**.

It starts a local server at <http://localhost:4173> and opens your browser. Keep the black console
window open while you study; press `Ctrl+C` (or close the window) to stop.

**Or from a terminal, inside this folder:**

```bat
node server.mjs
```

**Or with npm:**

```bat
npm.cmd install        :: only needed once, e.g. after moving the folder without node_modules
npm.cmd run build      :: only needed after changing source files
npm.cmd start          :: = node server.mjs
```

Useful flags / environment variables:

| What | How |
|---|---|
| Don't auto-open the browser | `node server.mjs --no-open` (or `TRIALQUEST_NO_OPEN=1`) |
| Different port | `set PORT=4180 && node server.mjs` |
| Store progress elsewhere (e.g. USB drive) | `set TQ_DATA_DIR=D:\tq-data && node server.mjs` |
| Live-reload dev mode | `npm.cmd run dev` (Vite dev server; progress is saved in the browser only) |
| Pre-fill cloud sync for a self-hosted build | `set VITE_SUPABASE_URL=https://<project>.supabase.co && set VITE_SUPABASE_ANON_KEY=<anon public key> && npm.cmd run build` (otherwise connect the project in the app — no rebuild needed) |
| Unit tests / lint | `npm.cmd test` · `npm.cmd run lint` |
| End-to-end + accessibility tests | `npm.cmd run build && npm.cmd run test:e2e` (see [Testing & quality gates](#testing--quality-gates)) |
| Lighthouse (mobile + desktop) | `npm.cmd run lighthouse` |
| Production build | `npm.cmd run build` |

> **Note:** on Windows PowerShell, `npm` is often blocked by the execution policy — use `npm.cmd`.

---

## Your study schedule (you choose it)

TrialQuest does **not** hard-code a start date, an exam date or a daily target. On first launch a two-step
wizard asks for your name and badge, then lets you choose (or accept sensible defaults for) your schedule:

| Setting | Default | Range / notes |
|---|---|---|
| **Start date** | Today (local date) | Any date from the calendar; changing it updates the "Day 1" label and the countdown |
| **Daily goal** | 60 minutes | Slider 15–480 minutes in 15-minute steps, plus presets 30m / 45m / 1h / 1h 30m / 2h |
| **Target finish date** | None (optional) | Must be after the start date; **Suggest** proposes a realistic date from the remaining workload at your daily goal |

A live **schedule preview** on the wizard step and in **Settings → Schedule** shows the required minutes per
day, the projected finish date and a plain-language pace verdict. The Dashboard **Study schedule** card shows
Start date, Daily goal, Target date and Projected finish, plus a pace pill — `No deadline`, `On pace`,
`Behind target`, `Done` or `Target passed` — and a link straight to the schedule editor. Nothing is locked
before your start date: you can preview Day 1, read lessons and get a head start whenever you like.

---

## Android app (APK)

A ready-to-install Android app is built into the project root: **`TrialQuest-1.0.0.apk`**.

It is a native WebView app (`com.trialquest.app`) with the entire study app bundled inside — no internet,
no account, **zero Android permissions**.

**Install on your phone**

1. Copy `TrialQuest-1.0.0.apk` to your Android phone (USB cable, Google Drive, WhatsApp to yourself, …).
2. Tap the file → Android asks to allow installs from this source → allow → **Install**.
3. Open **TrialQuest** from your app drawer. Works on Android 10+ (min SDK 29, target SDK 34).

**What works in the APK**

| Feature | Behaviour on Android |
|---|---|
| Lessons, quizzes, flashcards, roadmap, lab, focus timer | Full app, works completely offline |
| First run | Welcome wizard asks for a display name + badge (8 to pick from) and your study schedule — local only, no account |
| Progress | Saved privately on the phone (localStorage); sidebar says **Saved on device** |
| Device lock (PIN) | Optional 4–8 digit PIN asked every time the app opens (Settings → Device lock or the Account page); stored only as a salted PBKDF2 hash on the phone, never synced or included in backups |
| Account & sync | Optional email one-time-code sign-in + cloud sync via your own free Supabase project (needs internet; everything else keeps working without it) |
| Copy buttons | Use the Android clipboard |
| Settings → Export backup | Saves `trialquest-backup-YYYY-MM-DD.json` to **Downloads/TrialQuest** |
| Settings → Import backup | Opens Android's file picker |
| Settings → Copy backup / Import from text | Copies the backup as text, or restores from pasted text — handy when moving progress by chat/notes between phone, website and desktop |
| External links | Open in your phone's browser |
| Back button | Goes back through the app's pages, then exits |

**Rebuild the APK** (after editing lessons/code):

```bat
npm.cmd run apk                  :: builds web app, then APK → TrialQuest-1.0.0.apk
node android/build-apk.mjs --skip-web   :: reuse existing dist/
```

Requirements: JDK 17+ (installed here) and Android SDK pieces in `%LOCALAPPDATA%\Android\Sdk`:
`platforms\android-34\android.jar` and `build-tools\37.0.0\` (or set `ANDROID_SDK_ROOT`). The build script
installs nothing itself — see the comment at the top of `android/build-apk.mjs`.

The APK is signed with a local release key in `android/keystore/trialquest-release.jks` (created on first
build). **Keep that folder** — Android only installs updates signed with the same key. To bump the version,
edit `versionCode` / `versionName` in `android/app/AndroidManifest.xml` and `version` in `package.json`.

---

## Browser install (PWA)

The web version is an installable PWA, both at <https://kbrpaani-hue.github.io/trialquest/> and when it is
running via `start.bat` / `node server.mjs`. Open it in Chrome or Edge and click the **Install TrialQuest**
icon in the address bar. It then opens in its own window with a desktop/Start-menu shortcut, and a service
worker caches the app shell + fonts so it still opens offline.

On the **public website** there is no local server, so progress is stored in the browser
("Saved in browser"). Use **Settings → Export backup / Import backup** (or **Copy backup / Import from
text**) to move progress between the website, your desktop copy and your phone.

The service worker cache is **`trialquest-v1`**: during install it reads `index.html`, precaches the hashed
JS/CSS bundle plus the fonts and icons, so the very first offline visit already works, and it deletes hashed
`/assets/*` files from older builds whenever a new version activates.

## Publish the website (GitHub Pages)

The public site is served by GitHub Pages from the `gh-pages` branch of
<https://github.com/kbrpaani-hue/trialquest>, at **<https://kbrpaani-hue.github.io/trialquest/>**.
The `main` branch holds the source; `gh-pages` holds only the generated `dist/` build (plus `.nojekyll`).
All asset paths are relative (`vite.config.ts` → `base: './'`), so the same build works at a subpath,
at the site root, on localhost, and inside the APK.

After changing content or code, rebuild and redeploy with:

```bat
npm.cmd run deploy                    :: rebuild + publish dist/ to gh-pages
npm.cmd run deploy -- --skip-build    :: publish the existing dist/ as-is
```

`scripts/deploy-pages.mjs` stages `dist/` in a temp folder, commits it and force-pushes it to
`gh-pages`; GitHub Pages updates within about a minute. It uses the GitHub credential stored in
Windows Credential Manager. To publish to your own fork instead, set
`TQ_PAGES_REMOTE=https://github.com/<you>/<repo>.git` (and optionally `TQ_PAGES_BRANCH`).

**Automatic deploys (GitHub Actions):** `.github/workflows/ci.yml` runs on every push to `main` and
every pull request. The **verify** job installs with `npm ci`, then runs lint → unit tests → build →
all E2E suites (smoke, welcome/profile/PIN/cloud sign-in, PWA/offline, Android bridge mode, axe accessibility) → Lighthouse
mobile + desktop floors. On `main` (or manual *Run workflow*) the **deploy** job then pushes the verified
`dist/` to `gh-pages` using the built-in `GITHUB_TOKEN`, so the live site always matches the latest
green commit. Local `npm run deploy` still works and is what the workflow calls under the hood.

---

## What's inside

| Area | What you get |
|---|---|
| **Dashboard** | Day plan or countdown to your chosen start date, next lesson, daily goal ring, today's plan checklist, **Study schedule** card with pace, roadmap progress, achievements |
| **Roadmap** | All 8 phases with topics, lesson links, milestones and per-phase progress |
| **Lessons** | 24 in-depth lessons (incl. ICH-GCP, 21 CFR Part 11 / Annex 11 / ALCOA+, CSV, CDASH / SDTM / ADaM / Define-XML, CRF & eCRF design, EDC / IRT, query lifecycle, MedDRA & WHO Drug, external data reconciliation, pre-lock review, database lock, eTMF & audit trail, Excel, SAS / SQL, RBQM, résumé & portfolio, interview Q&A and a mock-study capstone) with code, tables, callouts, per-lesson notes, auto-saved quiz and completion tracking |
| **Quizzes & Cards** | Mixed challenge (10 random questions across all phases), per-phase practice quizzes (144 questions total, 6 per lesson), 80 flashcards with a mastery box system |
| **Lab & Tools** | Four tabs: **Visit windows** (protocol visit-window calculator with In window / Early / Late status), **Study dates** (SDTM study day with no Day 0, ISO 8601 duration builder, age at a reference date with 29 Feb handling), **Domain explorer** (searchable 33-domain SDTM & ADaM reference with classes, variables, types and notes), **Snippets** (18 copy-ready SQL / SAS / Excel / CDISC snippets with search and tag filters) |
| **Focus Timer** | Pomodoro-style timer (15/25/45/60 min focus + short/long breaks), label, sound toggle, runs in background, logs completed sessions |
| **Settings** | **Schedule** (start date, daily goal, target date, live pace preview), theme (**Dark · Evergreen Clinic** default, or **Light · Clinic Paper**), profile name + badge, account & sync status, device PIN lock, export/import JSON backup, **Copy backup / Import from text**, reset |
| **Sync** | On `localhost`/`127.0.0.1` via `server.mjs`: saved to `data/progress.json`, mirrored to `localStorage`. On the public website: browser storage ("Saved in browser"). In the APK: device storage ("Saved on device"). Optional cloud sync mirrors progress to your own Supabase project when signed in |
| **Account & sync** (`#/login`) | Reachable from the sidebar profile chip, the topbar/mobile avatar, or Settings → Account & sync. Shows the local profile, cloud sync status, sign-in flow, device PIN status, and the 5-minute Supabase setup walkthrough |

### Achievements

First Steps, Quiz Rookie, On Fire (3-day streak), Regs Ready (regulations & CSV phase), CDISC Champion
(standards phase), Cleaning Pro (cleaning & query phase), Lock Master (analysis data & lock phase),
Toolsmith (tools, metrics & technology phase), Getting Serious (2h), Ten-Hour Club (10h), Sharpshooter
(90%+ accuracy), Card Shark (20 flashcards mastered).

---

## Curriculum

| Phase | Weeks | Focus | Lessons |
|---|---|---|---|
| 1 · Foundations of Clinical Research | Weeks 1–2 | CDM role, trial lifecycle, protocol to data plan, clinical data fundamentals | 3 lessons |
| 2 · Regulations & Computer System Validation | Weeks 2–4 | ICH-GCP, 21 CFR Part 11 / Annex 11 / ALCOA+, CSV | 3 lessons |
| 3 · CDISC Standards | Weeks 4–6 | CDASH, SDTM domains & variables, ADaM & Define-XML | 3 lessons |
| 4 · Study Start-Up & CRF/eCRF Design | Weeks 6–9 | CRF & eCRF design, EDC / IRT & start-up, DMP / DVP / edit checks | 3 lessons |
| 5 · Data Collection, Cleaning & Query Management | Weeks 9–12 | Data entry, SDV & query lifecycle, MedDRA & WHO Drug coding, external data reconciliation | 3 lessons |
| 6 · Analysis Data & Database Lock | Weeks 12–14 | Blinded data review & pre-lock, database lock / unlock & post-lock changes, archiving, eTMF & audit trail review | 3 lessons |
| 7 · Tools, Metrics & Technology | Weeks 14–17 | Excel for data review, SAS & SQL for clinical data, RBQM / KRIs & automation | 3 lessons |
| 8 · Career & Interviews | Ongoing | CDM résumé & portfolio, interview Q&A, mock-study capstone | 3 lessons |

The full curriculum lives in `src/data/`; quizzes are embedded in each lesson. The week plan, flashcards,
snippets and SDTM/ADaM domains are separate data files so they are easy to extend.

---

## How progress is stored

```
data/progress.json      ← source of truth while running via server.mjs (written ~0.35 s after each change)
localStorage            ← mirror in the browser, used automatically if the disk API is unreachable
```

Which storage is used is decided at runtime from the page's hostname and environment:

| Where the app runs | Storage | Sidebar pill |
|---|---|---|
| `server.mjs` / `start.bat` on `localhost` / `127.0.0.1` (browser, incl. installed PWA) | Disk API + `localStorage` mirror | **Saved to disk** |
| Public website (`kbrpaani-hue.github.io`), dev server, any other static host | `localStorage` only — no `/api/progress` request is made | **Saved in browser** |
| Android APK (WebView with the `TrialQuestAndroid` bridge) | `localStorage` on the phone — no disk-API probe at all | **Saved on device** |

- On load under `server.mjs`, the app compares the `updatedAt` timestamp of disk and browser copies and keeps the newer one.
- **Settings → Your data** shows whether you are synced to disk or saved in the browser/device only.
- Use **Export backup** (file) or **Copy backup** (text) in Settings to move progress between the phone,
  the public website and the desktop app — **Import backup** / **Import from text** restores it.
- Use **Export backup** regularly if you switch between `server.mjs` and the dev server, since
  `npm run dev` (port 5173) cannot reach the API on port 4173 and stores data in the browser only.
- **Reset** returns lessons, notes, quiz/flashcard history, sessions, checklist tasks and preferences to
  defaults, with a fresh schedule starting today. Your profile (name + badge), device PIN lock and connected
  cloud account stay.
- An error boundary wraps the app, so an unexpected rendering error shows a friendly recovery screen
  (reload, or reset local data) instead of a blank page.

You can edit `data/progress.json` by hand if you ever need to, but the app sanitises incoming data:
unknown fields are dropped, out-of-range values are clamped; `profile` is trimmed/capped at 40 characters
and its badge must be one of the 8 known ids; `dailyGoalMinutes` is clamped to 15–480; a target date is kept
only when it is a real date after the start date.

### Browser-side keys (not all of these are progress)

| Key | What it holds | Synced / exported? |
|---|---|---|
| `trialquest:progress:v1` | Study progress incl. `profile { name, avatar, onboarded }` and schedule (`startDate`, `dailyGoalMinutes`, `targetDate`) | Yes — mirrored to `progress.json` on desktop and included in backups |
| `trialquest:lock:v1` | Device PIN record: `{ version, salt, hash, iterations }` (PBKDF2-SHA-256, 120,000 iterations, random 16-byte salt) | **Never** — device-only, not in backups or cloud sync |
| `trialquest:cloud:config:v1` | Connected Supabase project `{ url, anonKey }` | **Never** — stays in this browser |
| `trialquest:cloud:session:v1` | Signed-in session `{ accessToken, refreshToken, expiresAt, email, userId }` | **Never** — stays in this browser |

`server.mjs` only persists the `profile` part of the login features inside `progress.json`; PIN hashes
and cloud tokens never reach the disk API.

---

## Profile, PIN lock & account sync (login)

All three are **optional** and layered on top of the offline-first app. TrialQuest runs no accounts
server of its own, so none of them is needed to study.

### 1. Welcome wizard & local profile

- On the **first launch of a brand-new profile**, TrialQuest shows a full-screen two-step wizard. Step 1
  asks for a display name (optional — blank becomes **Guest**) and one of 8 clinical badges (Clipboard,
  Lab flask, Heartbeat, Capsule, DNA helix, Shield, Scholar, Target). No account, password or network is
  involved. Step 2 lets you choose your study schedule (see [Your study schedule](#your-study-schedule-you-choose-it)).
- Saving creates `profile: { name, avatar, onboarded: true }` plus the chosen schedule in your progress.
  The welcome screen never appears again on that device.
- **Older saves from before profiles existed** (no `profile` field) are treated as already onboarded
  and open straight to the dashboard as **Learner** with the Clipboard badge.
- Change the name/badge any time in **Settings → Profile**, and the schedule in **Settings → Schedule**.
  **Reset** keeps the profile.
- The sidebar profile chip, the topbar/mobile avatar and the Account page all show the current badge
  and name. On the public website the profile lives in browser storage; on desktop it is saved in
  `data/progress.json`; in the APK it stays on the phone.

### 2. Device PIN lock

- Add it in **Settings → Device lock (PIN)** or from the **Account** page: choose a 4–8 digit PIN,
  confirm it, and **Turn on PIN lock**. With a PIN set, the topbar gains a **Lock now** button, and
  the app opens on the lock screen **every time it is opened or reloaded**.
- The PIN is stored only as a random salt + **PBKDF2-SHA-256** hash (120,000 iterations, 32-byte
  derived key) in this browser's `localStorage` under `trialquest:lock:v1`. It is never written to
  `data/progress.json`, backups/exports, or cloud sync.
- Wrong PINs show `Incorrect PIN. N attempts left…`; after **5 failed attempts** the form pauses for
  **10 seconds** (`Wait 10s`). A reload clears that short in-memory pause. Correct PIN unlocks.
- **Forgot PIN?** on the lock screen explains that the PIN only gates the app on this device (it is
  not disk encryption) and offers **Clear PIN & unlock** — lessons, notes and cloud sign-in are kept.
  You can set a new PIN afterwards.
- **Change PIN** and **Remove PIN** both require the current PIN.
- The PIN needs the Web Crypto API: localhost, HTTPS and the Android WebView all qualify. Over plain
  HTTP on a LAN address the Settings card explains that a PIN cannot be used there.

### 3. Optional cloud sync + email sign-in (bring your own Supabase)

Cloud sync uses **your own free Supabase project** over its plain HTTPS REST API (no SDK). The app
never talks to a TrialQuest server. To connect one:

1. Create a free project at [supabase.com](https://supabase.com).
2. In **SQL Editor → New query**, run the schema shown in the app's walkthrough (Account page → *How
   to set it up*). It creates `public.progress` (`user_id`, `state jsonb`, `updated_at`) with
   row-level security so each user can only read/write their own row:

   ```sql
   create table if not exists public.progress (
     user_id uuid primary key references auth.users (id) on delete cascade,
     state jsonb not null,
     updated_at timestamptz not null default now()
   );
   alter table public.progress enable row level security;
   create policy "read own progress" on public.progress for select using (auth.uid() = user_id);
   create policy "insert own progress" on public.progress for insert with check (auth.uid() = user_id);
   create policy "update own progress" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
   ```

3. In **Project Settings → API**, copy the **Project URL** and the **anon public** key into **Account &
   sync → Connect project**. (Never paste a `service_role` key — the anon public key is the one meant
   for clients; RLS protects the data.) Alternatively bake defaults into a self-hosted build with
   `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`.
4. Enter your email on the Account page → Supabase emails a one-time numeric code (`POST /auth/v1/otp`)
   → type it in (`POST /auth/v1/verify`). No passwords are stored.

How sync behaves once signed in:

- **Pull, merge, push.** On sign-in/reload the app fetches your row (`GET /rest/v1/progress`). If the
  cloud copy is missing, local progress is pushed. If this device is empty (fresh install) it adopts
  the cloud copy. Otherwise the copy with the newer `updatedAt` wins. Local changes are pushed about
  1.5 s after they happen; **Sync now** forces a round trip.
- **Sessions** renew automatically before the access token expires (refresh-token grant). A rejected
  refresh token (4xx) signs you out with a `Your session expired` message on the sign-in form;
  network errors keep the session and retry (every 15 s and when the browser comes back online).
- **Sign out** revokes the token, clears the local session, and leaves your local progress + project
  connection in place. **Disconnect project** removes the connection and session too.
- Status is visible in the sidebar profile chip (`Sign in & sync`, `Sign in to sync`, `Syncing…`,
  `Cloud synced`, `Offline — retrying`, `Sync problem`) and on the Account page. Errors are shown in
  plain language (`Sync problem`, `database unavailable`, rate-limit hints, invalid/expired code, …).
- **Local-first always wins for availability:** if the cloud is off or misconfigured, every study
  feature keeps saving locally exactly as before.

---

## Project structure

```
trialquest/
├─ start.bat                one-click launcher (builds if needed, starts server, opens browser)
├─ server.mjs               zero-dependency Node server: static dist/ + /api/progress → data/progress.json
├─ scripts/deploy-pages.mjs npm run deploy — publishes dist/ to GitHub Pages (gh-pages branch)
├─ scripts/lighthouse-audit.mjs  npm run lighthouse — seeds an onboarded profile over CDP, then audits the dashboard on mobile + desktop against dist/ (or TQ_LIGHTHOUSE_URL)
├─ tests/e2e/               raw-CDP end-to-end suites (smoke, auth, pwa, native, a11y, live, run.mjs)
├─ .github/workflows/ci.yml CI: lint → unit → build → E2E → Lighthouse, then deploy gh-pages on main
├─ TrialQuest-1.0.0.apk     signed Android app (built by android/build-apk.mjs)
├─ android/
│  ├─ build-apk.mjs         APK pipeline: web build → aapt2 → javac → d8 → jar → zipalign → apksigner
│  ├─ app/
│  │  ├─ AndroidManifest.xml
│  │  ├─ java/com/trialquest/app/MainActivity.java   WebView shell, asset server, JS bridge, file picker
│  │  ├─ res/               app icon (adaptive + PNG mipmaps), theme, strings
│  │  └─ assets/www/        staged copy of dist/ (generated)
│  ├─ keystore/             release signing key (created on first build — keep it!)
│  └─ build/                intermediate outputs
├─ public/
│  ├─ icons/                app icon — clipboard + vital-sign trace + verified dot (SVG + PNGs for PWA/Android)
│  ├─ fonts/                self-hosted offline typefaces (Fraunces, Public Sans, IBM Plex Mono)
│  ├─ manifest.webmanifest  PWA manifest
│  └─ sw.js                 service worker (install-time precache of hashed JS/CSS + fonts + icons, stale cache/asset purge)
├─ data/progress.json       your saved progress (created on first run)
├─ index.html
├─ src/
│  ├─ main.tsx, App.tsx     entry point, hash router, service-worker registration, page-title owner
│  ├─ types.ts              shared data model
│  ├─ state/
│  │  ├─ ProgressContext.tsx  progress state (incl. profile + schedule), persistence, disk sync, import/export
│  │  ├─ LockContext.tsx      device PIN lock state (PBKDF2 verify, lock/unlock, reset lock)
│  │  ├─ CloudContext.tsx     optional Supabase session, debounced pull/merge/push sync, retry
│  │  └─ TimerContext.tsx     focus timer (drift-free, runs app-wide)
│  ├─ lib/
│  │  ├─ logic.ts (+ test)    schedule planner, visit windows, SDTM study day, ISO 8601 durations, age, date/streak helpers
│  │  ├─ stats.ts (+ test)    derived stats
│  │  ├─ profile.ts           avatar ids/labels + name/avatar sanitizers
│  │  ├─ lock.ts              PBKDF2-SHA-256 PIN hashing + localStorage lock record (Web Crypto)
│  │  ├─ cloud.ts             Supabase REST client (OTP, refresh, logout, progress pull/push, merge policy)
│  │  ├─ auth.test.ts         unit tests for profile, PIN and cloud helpers
│  │  ├─ achievements.ts      achievement definitions
│  │  ├─ phase.ts             phase tint helpers (accessible chip colours per phase)
│  │  ├─ native.ts            bridge to the Android app (clipboard, backup export)
│  │  └─ router.ts            tiny hash router (includes #/login)
│  ├─ data/
│  │  ├─ phases.ts, weekPlan.ts, flashcards.ts, snippets.ts, sdtm.ts
│  │  ├─ lessons/phase0.ts … phase7.ts   (3 lessons per phase, 6 quiz questions each)
│  │  ├─ content.test.ts      integrity test: 24 lessons, 144 questions, 80 cards, 18 snippets, 33 domains, unique IDs
│  │  └─ index.ts             curriculum aggregator
│  ├─ components/           Layout, Blocks, CodeBlock, QuizRunner, ProgressRing, RichText, ErrorBoundary,
│  │                        Avatar (+ AvatarPicker), ProfileEditor, PinManager, BrandMark, CircuitArt
│  ├─ pages/                Dashboard, Roadmap, Lessons, LessonDetail, Practice, Lab, Focus, Login (Account & sync),
│  │                        WelcomeScreen, LockScreen, Settings
│  └─ styles/               CSS partials (fonts + metric-matched fallbacks, tokens, layout, pages, learn, practice, lab, focus, settings, auth, trial)
└─ dist/                    production build served by server.mjs
```

Tech: **Vite + React 19 + TypeScript** (strict), `lucide-react` icons, hand-written CSS. Dev tooling:
Vitest, oxlint, axe-core, Lighthouse and the dependency-free CDP E2E harness.

**Design — "Clinical Ledger" (clinical data / lab-notebook theme):** a deep evergreen bench
(`#06110f`) with teal and copper accents by default, and a warm "clinic paper" light theme; ledger-style
cards, mono micro-labels and a visit-timeline → EDC → SDTM/ADaM hero illustration. **Dark · Evergreen
Clinic** is the default; **Light · Clinic Paper** is the paper variant. Typography is self-hosted for
offline use (Fraunces, Public Sans, IBM Plex Mono in `public/fonts/`, SIL OFL). All artwork (hero
timeline, brand clipboard mark, app icons) is inline SVG.

---

## Testing & quality gates

Every suite runs locally and in GitHub Actions (`.github/workflows/ci.yml`). Run `npm.cmd run build`
first so the E2E suites test the current production bundle in `dist/`.

| Command | What it checks |
|---|---|
| `npm.cmd test` | Vitest — study logic (`logic.ts`: schedule planner, visit windows, study day, ISO durations, age; `stats.ts`), auth helpers (`auth.test.ts`: profile sanitising, PBKDF2 PIN hash/verify + lock record validation, cloud merge policy + URL/email normalisers + error mapping) **and** content integrity (`content.test.ts`: 24 lessons, contiguous orders, 144 quiz questions with valid answer indexes, 80 flashcards, 18 snippets, 33 SDTM/ADaM domains, unique IDs, all phases covered). 55 tests. |
| `npm.cmd run lint` | oxlint over `src`, `scripts`, `tests` with `--deny-warnings`. |
| `npm.cmd run build` | `tsc --noEmit` (strict TypeScript 7) + Vite production bundle. |
| `npm.cmd run test:e2e` | All local E2E suites below, sequentially, with a PASS/FAIL summary. `--only smoke,pwa` runs a subset. |
| `npm.cmd run test:a11y` | Just the axe-core accessibility audit (also part of `test:e2e`). |
| `npm.cmd run test:e2e -- --live` | Everything above **plus** `tests/e2e/live.mjs`, which verifies the deployed GitHub Pages site (or `TQ_SITE_URL=https://…`). |
| `npm.cmd run lighthouse` | Lighthouse mobile + desktop against `dist/` served with gzip on a static host; fails if a category is below its floor. Set `TQ_LIGHTHOUSE_URL=https://kbrpaani-hue.github.io/trialquest/` to audit the live HTTPS site (HTTPS-only audits are enforced in that mode). Reports go to the OS temp folder (`tq-lighthouse/`). |

**E2E suites** (`tests/e2e/`, raw Chrome DevTools Protocol over Node 24's built-in WebSocket/fetch —
no Playwright/Puppeteer dependency; Chrome/Chromium/Edge is auto-detected, override with `CHROME_PATH`):

| Suite | Checks |
|---|---|
| `smoke.mjs` (88 checks) | Boots `server.mjs` with a throwaway `TQ_DATA_DIR`: first-run two-step wizard (profile + chosen schedule), dashboard hero/schedule card/disk sync, 24 lesson cards + 144 quiz questions, a full lesson (quiz, notes autosave, completion), all four lab tabs (visit windows, study-day/ISO/age calculators, 33-domain explorer, 18 snippets), 80-card flashcard deck, mixed challenge, focus timer, Settings schedule editing + theme toggle + copy/paste backup handoff, reload persistence and `data/progress.json`, mobile layout, all 24 lesson pages with no horizontal overflow, clean console/network. |
| `auth.mjs` (53 checks) | Welcome wizard → local profile + schedule, Settings profile editor, PIN setup validation + hashed storage (no plaintext PIN in `localStorage` or progress), reload lock, wrong-PIN counter, 5-attempt cooldown, correct unlock, Lock now + Forgot PIN reset, Change/Remove PIN, Account page connect validation + setup walkthrough SQL, **mocked Supabase REST** (injected `window.fetch` stub — no network): email OTP send/verify, invalid code + rate-limit handling, first pull/push with the user JWT, newer-cloud pull, local-change push, network + 500 error states, sign out, disconnect, token refresh across reload, rejected refresh, legacy saves without a profile. |
| `pwa.mjs` (16 checks) | Serves `dist/` as a plain static host (no `/api`): manifest + icons, service worker active with only `trialquest-v1`, install-time precache contains the current hashed JS/CSS and fonts, first-visit wizard → onboard → offline reload, a lesson offline, and **no `/api/progress` request** from a static host. |
| `native.mjs` (20 checks) | Emulates the Android WebView (`window.TrialQuestAndroid` bridge + asset server): first-run wizard, "Saved on device", clipboard/export via the bridge, paste-import, mobile overflow on 13 routes (incl. `#/login`), clean console. |
| `a11y.mjs` (56 checks) | axe-core across **56 audits** — Welcome wizard (both steps), 15 routes in both themes on desktop (dashboard, lessons, four lessons, practice, four lab tabs, focus, roadmap, account & sync, settings), Settings paste panel, Focus running, Account page walkthrough expanded, and the lock screen (dark, light, wrong-PIN error), plus 7 routes on mobile in both themes — with **0 violation nodes** in total. Writes `tq-a11y-report.json` to the OS temp folder. |
| `live.mjs` | Fresh-profile run against the live site: welcome wizard → profile + schedule → dashboard, manifest/icons, reload persistence, SW + scope + cache, 24 lessons, a lesson, a code-heavy lesson (SAS/SQL), all four lab tabs, flashcards, mixed challenge, focus timer, roadmap, settings schedule/theme/backup handoff, offline reload, mobile layout, session-2 fresh-profile first-visit offline reload, zero 4xx/console errors. |

**Latest local results (before publishing this revision):**

- Lighthouse (gzip static host, same conditions as GitHub Pages): **mobile 100 / 100 / 100 / 100**,
  **desktop 100 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO).
- Performance details that keep it there: fonts are preloaded and paired with metric-matched
  fallback `@font-face`s (`src/styles/fonts.css`) so swapping to the web fonts does not reflow text
  (CLS stays 0), and static-host mode starts `ready` on the first render so the loading card never
  flashes before the real page. The Lighthouse script seeds an onboarded local profile over CDP
  (with `disableStorageReset: true`) so it audits the dashboard, not the first-run welcome wizard.
- `npm test` 55/55 · `npm run lint` clean · E2E 5/5 suites (88 + 53 + 16 + 20 + 56 checks) · axe 0 nodes.

CI floors in `scripts/lighthouse-audit.mjs`: mobile Performance ≥ 90, desktop ≥ 95, Accessibility
100, Best Practices ≥ 95, SEO ≥ 95. Reports (JSON + HTML) and the axe report are uploaded as CI
artifacts; locally they are written to the OS temp folder (`tq-lighthouse/`, `tq-a11y-report.json`).

---

## Editing content

- Lessons: `src/data/lessons/phase0.ts … phase7.ts` — blocks are plain objects (`h`, `p`, `list`, `code`,
  `table`, `callout`, `compare`); inline **bold**, *italic* and `` `code` `` work in text blocks.
- Quizzes: each lesson carries its own `quiz` array (`q`, `options`, `answer` index, `explain`).
- Flashcards / snippets / SDTM & ADaM domains / phases / week plan live in their own files under `src/data/`.
- After editing, run `npm.cmd run build` (or `npm.cmd run dev` to preview live).

## Troubleshooting

| Problem | Fix |
|---|---|
| `'npm' is not recognized` / blocked in PowerShell | Use `npm.cmd` instead of `npm` |
| Port 4173 already in use | TrialQuest is probably already running — open <http://localhost:4173>, or `set PORT=4180 && node server.mjs` |
| "dist/index.html was not found" | Run `npm.cmd run build` once, or just use `start.bat` |
| Sidebar says "Saved in browser" | You are on the public website, the dev server, or opened `dist/index.html` directly. Launch via `start.bat` / `node server.mjs` for disk sync |
| Lost progress after clearing browser data | Restore from `data/progress.json` (Import backup) or re-import an exported JSON backup |
| Phone blocks the APK ("Install unknown apps") | Allow installs from the app you opened it with (Files, Chrome, Drive) — standard for apps outside the Play Store |
| "App not installed" when updating the APK | The old copy was signed with a different key. Uninstall TrialQuest first, or always rebuild with the same `android/keystore/` |
| APK build says build-tools / android.jar not found | Install the SDK pieces listed in *Android app (APK)* or set `ANDROID_SDK_ROOT` |

---

*TrialQuest v1.0 — built for the journey to clinical data manager. Educational study aid; always follow current regulations and your organisation's SOPs.*
