import { useMemo, useState, type ReactNode } from 'react';
import {
  CalendarRange,
  CalendarClock,
  Database,
  Code2,
  Copy,
  Check,
  Search,
  Shuffle,
  Info,
  AlertTriangle,
  TimerReset,
  CakeSlice,
} from 'lucide-react';
import type { Snippet } from '../types';
import type { SdtmClass } from '../data/sdtm';
import {
  addDaysKey,
  ageAt,
  dateKey,
  daysBetween,
  evaluateVisit,
  formatDateShort,
  isDateKey,
  isoDuration,
  sdtmStudyDay,
  visitWindow,
} from '../lib/logic';
import { SDTM_DOMAINS, SDTM_STUDY_DAY_NOTE, SNIPPETS } from '../data';
import { CodeBlock } from '../components/CodeBlock';
import { copyText } from '../lib/native';

type LabTab = 'window' | 'dates' | 'domains' | 'snippets';

const TABS: Array<{ id: LabTab; label: string; icon: typeof CalendarRange }> = [
  { id: 'window', label: 'Visit Windows', icon: CalendarRange },
  { id: 'dates', label: 'Study Dates', icon: CalendarClock },
  { id: 'domains', label: 'SDTM / ADaM Explorer', icon: Database },
  { id: 'snippets', label: 'Snippets', icon: Code2 },
];

/** Parse a number from a text input, falling back when the field is blank or invalid. */
function numOr(value: string, fallback: number): number {
  if (value.trim() === '') return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

function CopyButton({ text, label = 'Copy result' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function onCopy() {
    const ok = await copyText(text);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }
  return (
    <button type="button" className="btn btn-secondary btn-sm" onClick={() => void onCopy()}>
      {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : label}
    </button>
  );
}

function LabHead({
  icon,
  title,
  sub,
}: {
  icon: ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div className="lab-panel-head">
      <span className="lab-panel-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <h2 className="card-title">{title}</h2>
        <p className="card-sub">{sub}</p>
      </div>
    </div>
  );
}

export function Lab({ tab }: { tab: string }) {
  const active: LabTab =
    tab === 'dates' || tab === 'domains' || tab === 'snippets' ? tab : 'window';
  return (
    <div className="page lab-page">
      <div className="seg-tabs" role="tablist" aria-label="Lab tools">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <a
              key={t.id}
              href={`#/lab?tab=${t.id}`}
              className={`seg-tab${active === t.id ? ' active' : ''}`}
              role="tab"
              aria-selected={active === t.id}
            >
              <Icon size={16} /> {t.label}
            </a>
          );
        })}
      </div>

      {active === 'window' && <VisitWindowLab />}
      {active === 'dates' && <StudyDatesLab />}
      {active === 'domains' && <DomainExplorer />}
      {active === 'snippets' && <SnippetLibrary />}
    </div>
  );
}

/* ─────────────────────────── Visit windows ─────────────────────────── */

function VisitWindowLab() {
  const today = dateKey(new Date());
  const [refDate, setRefDate] = useState(today);
  const [targetDay, setTargetDay] = useState('29');
  const [minusDays, setMinusDays] = useState('2');
  const [plusDays, setPlusDays] = useState('3');
  const [visitDate, setVisitDate] = useState(() => addDaysKey(today, 29));

  const targetRaw = Math.round(numOr(targetDay, 29));
  const target = Math.max(1, targetRaw);
  const minus = Math.max(0, Math.min(365, Math.round(numOr(minusDays, 0))));
  const plus = Math.max(0, Math.min(365, Math.round(numOr(plusDays, 0))));
  const datesOk = isDateKey(refDate) && isDateKey(visitDate);
  const win = visitWindow(target, minus, plus);
  const result = datesOk ? evaluateVisit(target, minus, plus, refDate, visitDate) : null;

  const windowStart = datesOk ? addDaysKey(refDate, win.firstDay - 1) : '';
  const windowEnd = datesOk ? addDaysKey(refDate, win.lastDay - 1) : '';

  const statusText = result
    ? result.status === 'in-window'
      ? 'In window'
      : result.status === 'early'
        ? `Early by ${plural(result.daysOutOfWindow, 'day')}`
        : `Late by ${plural(result.daysOutOfWindow, 'day')}`
    : '';

  const copyTextSummary =
    result && datesOk
      ? `Visit window: nominal Day ${win.targetDay}, window -${win.minusDays}/+${win.plusDays} (study Day ${win.firstDay} to Day ${win.lastDay}; ${formatDateShort(windowStart)} to ${formatDateShort(windowEnd)}). Actual visit: Day ${result.studyDay} on ${formatDateShort(visitDate)} — ${statusText}.`
      : '';

  return (
    <div className="lab-grid">
      <section className="card lab-panel">
        <LabHead
          icon={<CalendarRange size={19} />}
          title="Visit window calculator"
          sub="Enter the protocol window for a nominal study day and check where an actual visit date lands."
        />

        <div className="lab-form-grid">
          <div className="base-field">
            <label htmlFor="vw-ref">Subject reference start date (RFSTDTC)</label>
            <input
              id="vw-ref"
              type="date"
              value={refDate}
              onChange={(e) => setRefDate(e.target.value)}
            />
            <span className="lab-hint">Study Day 1 = this date. The day before is Day −1 (no Day 0).</span>
          </div>

          <div className="base-field">
            <label htmlFor="vw-visit">Actual visit date</label>
            <input
              id="vw-visit"
              type="date"
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
            />
            <span className="lab-hint">The date the visit actually happened.</span>
          </div>

          <div className="base-field">
            <label htmlFor="vw-target">Nominal visit day</label>
            <input
              id="vw-target"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={targetDay}
              onChange={(e) => setTargetDay(e.target.value)}
            />
            <span className="lab-hint">Planned study day, e.g. 29 for Week 4.</span>
          </div>

          <div className="lab-window-pair">
            <div className="base-field">
              <label htmlFor="vw-minus">Before (− days)</label>
              <input
                id="vw-minus"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                value={minusDays}
                onChange={(e) => setMinusDays(e.target.value)}
              />
            </div>
            <div className="base-field">
              <label htmlFor="vw-plus">After (+ days)</label>
              <input
                id="vw-plus"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                value={plusDays}
                onChange={(e) => setPlusDays(e.target.value)}
              />
            </div>
          </div>
        </div>

        {targetRaw !== target && (
          <p className="schedule-warn" role="alert">
            Nominal visit day must be 1 or later — using Day {target}.
          </p>
        )}
        {!datesOk && (
          <p className="schedule-warn" role="alert">
            Pick both a reference start date and an actual visit date.
          </p>
        )}

        <p className="lab-note">
          <Info size={14} aria-hidden="true" />
          <span>
            Acceptable study days = nominal day − {minus} / + {plus}, i.e. Day {win.firstDay} to Day {win.lastDay}.
            Always confirm the window in your protocol or data validation plan — windows differ by visit and study.
          </span>
        </p>
      </section>

      <section className="card lab-panel lab-result-panel" aria-live="polite">
        <LabHead
          icon={<Check size={19} />}
          title="Result"
          sub="Where the actual visit falls against the planned window."
        />
        {result ? (
          <>
            <div className={`lab-result-hero status-${result.status}`}>
              <span className={`status-pill status-${result.status}`}>{statusText}</span>
              <div className="result-big">Day {result.studyDay}</div>
              <p className="muted small">
                Actual visit on {formatDateShort(visitDate)} · nominal Day {result.targetDay}
              </p>
            </div>

            <dl className="result-list">
              <div>
                <dt>Acceptable study days</dt>
                <dd>
                  Day {result.firstDay} to Day {result.lastDay}
                </dd>
              </div>
              <div>
                <dt>Window dates</dt>
                <dd>
                  {formatDateShort(windowStart)} – {formatDateShort(windowEnd)}
                </dd>
              </div>
              <div>
                <dt>Difference from target</dt>
                <dd>
                  {result.deltaFromTarget > 0 ? '+' : ''}
                  {result.deltaFromTarget} day{Math.abs(result.deltaFromTarget) === 1 ? '' : 's'}
                </dd>
              </div>
              <div>
                <dt>Out of window by</dt>
                <dd>
                  {result.daysOutOfWindow === 0 ? '0 days (inside)' : plural(result.daysOutOfWindow, 'day')}
                </dd>
              </div>
            </dl>

            <div className="lab-result-actions">
              <CopyButton text={copyTextSummary} label="Copy result" />
            </div>
            <p className="lab-note">
              <Info size={14} aria-hidden="true" />
              <span>
                An early or late visit is not automatically a protocol deviation — follow your study&apos;s deviation
                and data-review process. Visit dates also drive SDTM --DY and the TV/SV domains.
              </span>
            </p>
          </>
        ) : (
          <div className="empty-state lab-empty">
            <AlertTriangle size={22} />
            <h3>Waiting for valid dates</h3>
            <p className="muted">Enter a reference start date and an actual visit date to see the result.</p>
          </div>
        )}
      </section>
    </div>
  );
}

/* ─────────────────────────── Study dates ─────────────────────────── */

function StudyDayLab() {
  const today = dateKey(new Date());
  const [refDate, setRefDate] = useState(today);
  const [eventDate, setEventDate] = useState(today);
  const ok = isDateKey(refDate) && isDateKey(eventDate);
  const day = ok ? sdtmStudyDay(refDate, eventDate) : null;
  const diff = ok ? daysBetween(refDate, eventDate) : null;

  const copySummary =
    day !== null
      ? `SDTM study day: ${day} (event ${formatDateShort(eventDate)}; RFSTDTC ${formatDateShort(refDate)}).`
      : '';

  return (
    <section className="card lab-panel">
      <LabHead
        icon={<TimerReset size={19} />}
        title="SDTM study day (--DY)"
        sub="Convert an event date into a study day relative to the subject reference start date (RFSTDTC)."
      />
      <div className="lab-form-grid lab-form-grid-2">
        <div className="base-field">
          <label htmlFor="sd-ref">Reference start date (RFSTDTC)</label>
          <input id="sd-ref" type="date" value={refDate} onChange={(e) => setRefDate(e.target.value)} />
        </div>
        <div className="base-field">
          <label htmlFor="sd-event">Event date (e.g. visit, lab, AE)</label>
          <input id="sd-event" type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
        </div>
      </div>

      {day !== null && diff !== null ? (
        <div className="lab-inline-result" aria-live="polite">
          <div className="lab-inline-main">
            <span className="lab-inline-label">Study day</span>
            <strong className="result-big">
              Day {day > 0 ? day : `−${Math.abs(day)}`}
            </strong>
          </div>
          <div className="lab-inline-meta">
            <span>
              {diff >= 0
                ? `${plural(diff, 'calendar day')} on or after RFSTDTC → ${diff} + 1`
                : `${plural(Math.abs(diff), 'calendar day')} before RFSTDTC → negative difference kept as-is`}
            </span>
            <CopyButton text={copySummary} label="Copy" />
          </div>
        </div>
      ) : (
        <p className="schedule-warn" role="alert">
          Pick both a reference start date and an event date.
        </p>
      )}

      <p className="lab-note">
        <Info size={14} aria-hidden="true" />
        <span>{SDTM_STUDY_DAY_NOTE}</span>
      </p>
    </section>
  );
}

function IsoDurationLab() {
  const [years, setYears] = useState('0');
  const [months, setMonths] = useState('6');
  const [weeks, setWeeks] = useState('0');
  const [days, setDays] = useState('15');
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('0');
  const [seconds, setSeconds] = useState('0');

  const parts = {
    years: numOr(years, 0),
    months: numOr(months, 0),
    weeks: numOr(weeks, 0),
    days: numOr(days, 0),
    hours: numOr(hours, 0),
    minutes: numOr(minutes, 0),
    seconds: numOr(seconds, 0),
  };
  const iso = isoDuration(parts);
  const hasDatePart = Object.values(parts).some((n) => n > 0);

  const fields: Array<{ id: string; label: string; value: string; set: (v: string) => void }> = [
    { id: 'iso-years', label: 'Years', value: years, set: setYears },
    { id: 'iso-months', label: 'Months', value: months, set: setMonths },
    { id: 'iso-weeks', label: 'Weeks', value: weeks, set: setWeeks },
    { id: 'iso-days', label: 'Days', value: days, set: setDays },
    { id: 'iso-hours', label: 'Hours', value: hours, set: setHours },
    { id: 'iso-minutes', label: 'Minutes', value: minutes, set: setMinutes },
    { id: 'iso-seconds', label: 'Seconds', value: seconds, set: setSeconds },
  ];

  return (
    <section className="card lab-panel">
      <LabHead
        icon={<CalendarClock size={19} />}
        title="ISO 8601 duration builder"
        sub="Build the compact duration format used for intervals such as treatment duration or study timelines."
      />
      <div className="iso-grid">
        {fields.map((f) => (
          <div className="base-field" key={f.id}>
            <label htmlFor={f.id}>{f.label}</label>
            <input
              id={f.id}
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="iso-output" aria-live="polite">
        <div>
          <span className="lab-inline-label">ISO 8601 duration</span>
          <strong className="result-big iso-code">{iso}</strong>
        </div>
        <CopyButton text={iso} label="Copy" />
      </div>

      {!hasDatePart && (
        <p className="muted small">
          All fields are zero, so the builder returns the empty duration <code className="inline-code">PT0S</code>.
        </p>
      )}
      <p className="lab-note">
        <Info size={14} aria-hidden="true" />
        <span>
          Format: <code className="inline-code">P</code> + years / months / weeks / days, then{' '}
          <code className="inline-code">T</code> + hours / minutes / seconds. Weeks cannot be combined with other date
          parts in ISO 8601, so this builder converts weeks to days (1 week = 7 days) whenever another date part is
          present.
        </span>
      </p>
    </section>
  );
}

function AgeLab() {
  const today = dateKey(new Date());
  const [dob, setDob] = useState('1995-06-15');
  const [onDate, setOnDate] = useState(today);
  const dobOk = isDateKey(dob);
  const onOk = isDateKey(onDate);
  const age = dobOk && onOk ? ageAt(dob, onDate) : null;
  const beforeBirth = dobOk && onOk && daysBetween(dob, onDate) < 0;

  const copySummary = age
    ? `Age on ${formatDateShort(onDate)}: ${age.years} years, ${age.months} months, ${age.days} days (${age.totalDays} total days).`
    : '';

  return (
    <section className="card lab-panel">
      <LabHead
        icon={<CakeSlice size={19} />}
        title="Age at a reference date"
        sub="Calculate age in completed years, months and days — e.g. at informed consent or the reference start date."
      />
      <div className="lab-form-grid lab-form-grid-2">
        <div className="base-field">
          <label htmlFor="age-dob">Date of birth</label>
          <input id="age-dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
        </div>
        <div className="base-field">
          <label htmlFor="age-on">Reference date (e.g. consent date)</label>
          <input id="age-on" type="date" value={onDate} onChange={(e) => setOnDate(e.target.value)} />
        </div>
      </div>

      {age ? (
        <div className="lab-inline-result" aria-live="polite">
          <div className="lab-inline-main">
            <span className="lab-inline-label">Age</span>
            <strong className="result-big">
              {age.years}y {age.months}m {age.days}d
            </strong>
          </div>
          <div className="lab-inline-meta">
            <span>{plural(age.totalDays, 'total day')} between the two dates</span>
            <CopyButton text={copySummary} label="Copy" />
          </div>
        </div>
      ) : beforeBirth ? (
        <p className="schedule-warn" role="alert">
          The reference date is before the date of birth — check both dates.
        </p>
      ) : (
        <p className="schedule-warn" role="alert">
          Pick a valid date of birth and reference date.
        </p>
      )}

      <p className="lab-note">
        <Info size={14} aria-hidden="true" />
        <span>
          Ages use completed calendar years, months and days. A 29 February birthday is treated as 28 February in
          non-leap years. In real studies, never invent missing date parts from a partial date — follow the study&apos;s
          partial-date rules.
        </span>
      </p>
    </section>
  );
}

function StudyDatesLab() {
  return (
    <div className="dates-stack">
      <StudyDayLab />
      <div className="lab-grid">
        <IsoDurationLab />
        <AgeLab />
      </div>
    </div>
  );
}

/* ─────────────────────────── SDTM / ADaM explorer ─────────────────────────── */

const DOMAIN_CLASSES: Array<'All' | SdtmClass> = [
  'All',
  'Special-Purpose',
  'Interventions',
  'Events',
  'Findings',
  'Relationship',
  'ADaM',
];

function classSlug(cls: SdtmClass): string {
  return cls.toLowerCase().replace(/[^a-z]/g, '');
}

function DomainExplorer() {
  const [query, setQuery] = useState('');
  const [cls, setCls] = useState<'All' | SdtmClass>('All');
  const [selectedCode, setSelectedCode] = useState('DM');

  const totalVars = useMemo(() => SDTM_DOMAINS.reduce((sum, d) => sum + d.vars.length, 0), []);
  const classCounts = useMemo(() => {
    const counts = new Map<string, number>();
    SDTM_DOMAINS.forEach((d) => counts.set(d.cls, (counts.get(d.cls) ?? 0) + 1));
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SDTM_DOMAINS.filter((d) => {
      if (cls !== 'All' && d.cls !== cls) return false;
      if (!q) return true;
      return (
        d.code.toLowerCase().includes(q) ||
        d.name.toLowerCase().includes(q) ||
        d.cls.toLowerCase().includes(q) ||
        d.purpose.toLowerCase().includes(q) ||
        d.vars.some((v) => v.name.toLowerCase().includes(q) || v.label.toLowerCase().includes(q))
      );
    });
  }, [query, cls]);

  const selected = SDTM_DOMAINS.find((d) => d.code === selectedCode) ?? SDTM_DOMAINS[0];

  return (
    <div className="domain-explorer">
      <section className="card lab-panel domain-hero">
        <LabHead
          icon={<Database size={19} />}
          title="SDTM & ADaM domain explorer"
          sub={`Search ${SDTM_DOMAINS.length} common submission domains, ${totalVars} variables and their roles. A compact study aid — always confirm against the CDISC implementation guide version cited in your study.`}
        />
      </section>

      <div className="snippet-toolbar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="search"
            placeholder="Search domain, variable or label… e.g. RFSTDTC, AE, LBTESTCD"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search SDTM and ADaM domains or variables"
          />
        </div>
        <div className="chip-row" role="group" aria-label="Filter domains by class">
          {DOMAIN_CLASSES.map((c) => {
            const count = c === 'All' ? SDTM_DOMAINS.length : classCounts.get(c) ?? 0;
            if (c !== 'All' && count === 0) return null;
            return (
              <button
                key={c}
                type="button"
                className={`chip${cls === c ? ' chip-active' : ''}`}
                onClick={() => setCls(c)}
                aria-pressed={cls === c}
              >
                {c === 'All' ? 'All classes' : c} <span className="chip-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="domain-layout">
        <div className="card domain-list-card">
          <div className="domain-list-head">
            <strong>{filtered.length}</strong> domain{filtered.length === 1 ? '' : 's'}
            {(query.trim() || cls !== 'All') && (
              <button
                type="button"
                className="btn btn-secondary btn-sm domain-clear"
                onClick={() => {
                  setQuery('');
                  setCls('All');
                }}
              >
                Clear filters
              </button>
            )}
          </div>
          {filtered.length > 0 ? (
            <ul className="domain-list">
              {filtered.map((d) => (
                <li key={d.code}>
                  <button
                    type="button"
                    className={`domain-item${d.code === selected.code ? ' active' : ''}`}
                    onClick={() => setSelectedCode(d.code)}
                    aria-pressed={d.code === selected.code}
                  >
                    <span className="domain-item-code">{d.code}</span>
                    <span className="domain-item-text">
                      <span className="domain-item-name">{d.name}</span>
                      <span className="domain-item-meta">
                        {d.cls} · {d.vars.length} vars
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state lab-empty">
              <Shuffle size={22} />
              <h3>No domains match “{query}”</h3>
              <p className="muted">Try a variable name like RFSTDTC, a domain like LB, or clear the class filter.</p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setQuery('');
                  setCls('All');
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        <article className="card domain-detail" aria-live="polite">
          <div className="domain-detail-head">
            <div className="domain-detail-title">
              <span className="domain-code-big">{selected.code}</span>
              <div>
                <h3 className="card-title">{selected.name}</h3>
                <span className={`domain-class-pill class-${classSlug(selected.cls)}`}>{selected.cls}</span>
              </div>
            </div>
            <span className="pill">
              {selected.vars.length} variable{selected.vars.length === 1 ? '' : 's'}
            </span>
          </div>

          <p className="domain-purpose">{selected.purpose}</p>
          <p className="lab-note">
            <Info size={14} aria-hidden="true" />
            <span>{selected.note}</span>
          </p>

          <div className="table-wrap" tabIndex={0} role="region" aria-label="Domain variables">
            <table className="var-table">
              <thead>
                <tr>
                  <th scope="col">Variable</th>
                  <th scope="col">Label</th>
                  <th scope="col">Type</th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {selected.vars.map((v) => (
                  <tr key={v.name}>
                    <td>
                      <code className="inline-code var-name">{v.name}</code>
                    </td>
                    <td>{v.label}</td>
                    <td>
                      <span className={`type-pill type-${v.type.toLowerCase()}`}>{v.type}</span>
                    </td>
                    <td className="var-note">{v.note ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="lab-note domain-studyday">
            <Info size={14} aria-hidden="true" />
            <span>{SDTM_STUDY_DAY_NOTE}</span>
          </p>
        </article>
      </div>
    </div>
  );
}

/* ─────────────────────────── Snippets ─────────────────────────── */

function SnippetLibrary() {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('All');

  const tags = useMemo(() => {
    const set = new Set<string>();
    SNIPPETS.forEach((s) => s.tags.forEach((t) => set.add(t)));
    return ['All', ...set];
  }, []);

  const filtered: Snippet[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SNIPPETS.filter((s) => {
      if (tag !== 'All' && !s.tags.includes(tag)) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q)) ||
        s.code.toLowerCase().includes(q)
      );
    });
  }, [query, tag]);

  return (
    <div className="snippets-wrap">
      <section className="card snippets-hero">
        <div className="snippets-hero-main">
          <div className="lessons-summary-icon">
            <Code2 size={22} />
          </div>
          <div>
            <h2 className="lessons-summary-title">SQL, SAS, Excel &amp; CDISC Snippets</h2>
            <p className="card-sub">
              {SNIPPETS.length} copy-ready building blocks for data review, query metrics, SDTM mapping checks, Edit
              Check specifications and Define-XML. Copy, paste, and adapt them to your study.
            </p>
          </div>
        </div>
      </section>

      <div className="snippet-toolbar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="search"
            placeholder="Search snippets, tags or code…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search snippets"
          />
        </div>
        <div className="chip-row">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              className={`chip${tag === t ? ' chip-active' : ''}`}
              onClick={() => setTag(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="snippet-list">
        {filtered.map((s) => (
          <article key={s.id} className="card snippet-card">
            <div className="snippet-card-head">
              <div>
                <h3 className="snippet-title">{s.title}</h3>
                <p className="snippet-desc">{s.description}</p>
              </div>
              <div className="chip-row snippet-tags">
                {s.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <CodeBlock code={s.code} lang={s.lang} title={s.title} />
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card empty-state">
          <Shuffle size={22} />
          <h3>No snippets match “{query}”</h3>
          <p className="muted">Try a different search term or clear the filters.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setQuery('');
              setTag('All');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
