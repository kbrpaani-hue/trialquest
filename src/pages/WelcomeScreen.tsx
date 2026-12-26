import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Check, Moon, ShieldCheck, Sparkles, Sun, Target } from 'lucide-react';
import { useProgress } from '../state/ProgressContext';
import { MAX_NAME_LENGTH, sanitizeName } from '../lib/profile';
import { AvatarPicker } from '../components/Avatar';
import { BrandMark } from '../components/BrandMark';
import { CURRICULUM_MINUTES } from '../data';
import {
  addDaysKey,
  dateKey,
  daysBetween,
  formatDateLong,
  formatDateShort,
  formatMinutes,
  isDateKey,
  planSchedule,
} from '../lib/logic';
import type { AvatarId } from '../types';

const GOAL_PRESETS = [30, 45, 60, 90, 120];
const MIN_GOAL = 15;
const MAX_GOAL = 240;

/**
 * First-run welcome wizard. Purely local personalisation — no account, password or network.
 * Step 1 captures name + badge; step 2 lets the learner choose their own study schedule
 * (start date, daily goal and an optional target finish date) with a live pace preview.
 */
export function WelcomeScreen() {
  const { state, completeOnboarding, toggleTheme } = useProgress();
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState<AvatarId>('clipboard');
  const [startDate, setStartDate] = useState(state.startDate || dateKey(new Date()));
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(state.dailyGoalMinutes || 60);
  const [targetDate, setTargetDate] = useState(state.targetDate ?? '');
  const nameRef = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const todayKey = dateKey(new Date());

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const displayName = sanitizeName(name) || 'Guest';
  const startValid = isDateKey(startDate);
  const targetTooEarly = Boolean(targetDate) && startValid && daysBetween(startDate, targetDate) <= 0;
  const targetValid = !targetDate || (isDateKey(targetDate) && !targetTooEarly);
  const safeGoal = Math.min(MAX_GOAL, Math.max(MIN_GOAL, Math.round(dailyGoalMinutes) || 60));
  const suggestedTarget = useMemo(
    () => addDaysKey(startValid ? startDate : todayKey, Math.max(0, Math.ceil(CURRICULUM_MINUTES / safeGoal) - 1)),
    [startValid, startDate, todayKey, safeGoal],
  );

  const plan = useMemo(
    () =>
      planSchedule({
        startDate: startValid ? startDate : todayKey,
        dailyGoalMinutes: safeGoal,
        targetDate: targetDate && isDateKey(targetDate) && !targetTooEarly ? targetDate : null,
        todayKey,
        totalMinutes: CURRICULUM_MINUTES,
      }),
    [startValid, startDate, safeGoal, targetDate, targetTooEarly, todayKey],
  );

  function goToPlan(e?: FormEvent) {
    e?.preventDefault();
    setStep(2);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    if (!startValid || !targetValid) return;
    completeOnboarding(name, avatar, {
      startDate,
      dailyGoalMinutes: safeGoal,
      targetDate: targetDate || null,
    });
  }

  return (
    <div className="gate welcome-gate">
      <header className="gate-top">
        <span className="gate-brand">
          <span className="brand-logo">
            <BrandMark size={22} />
          </span>
          <span className="gate-brand-text">
            <span className="brand-name">TrialQuest</span>
            <span className="brand-sub">Clinical Data Management Academy</span>
          </span>
        </span>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          aria-label="Toggle light or dark theme"
          title="Toggle theme"
        >
          {state.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </header>

      <main className="gate-card welcome-card">
        <ol className="wizard-steps" aria-label="Setup steps">
          <li className={step === 1 ? 'current' : 'done'}>
            <span className="wizard-dot">{step > 1 ? <Check size={13} /> : '1'}</span>
            <span>Your profile</span>
          </li>
          <li className="wizard-sep" aria-hidden="true" />
          <li className={step === 2 ? 'current' : ''}>
            <span className="wizard-dot">2</span>
            <span>Your study plan</span>
          </li>
        </ol>

        {step === 1 ? (
          <>
            <span className="card-kicker">Welcome aboard</span>
            <h1 className="welcome-title" ref={headingRef} tabIndex={-1}>
              Your clinical data bench is ready.
            </h1>
            <p className="welcome-sub">
              Set up your local profile so the dashboard feels like yours. No account, no password, no internet needed —
              everything is saved on this device.
            </p>

            <form className="welcome-form" onSubmit={goToPlan} noValidate>
              <div className="settings-field">
                <label htmlFor="welcome-name">What should we call you?</label>
                <input
                  id="welcome-name"
                  ref={nameRef}
                  className="auth-input"
                  type="text"
                  value={name}
                  maxLength={MAX_NAME_LENGTH}
                  autoComplete="nickname"
                  placeholder="e.g. Ananya"
                  onChange={(e) => setName(e.target.value)}
                />
                <p className="muted small">Optional — leave it blank and we&apos;ll call you Guest.</p>
              </div>

              <div className="settings-field">
                <span id="welcome-avatar-label" className="field-label">
                  Pick your badge
                </span>
                <AvatarPicker value={avatar} onChange={setAvatar} labelledBy="welcome-avatar-label" size="lg" />
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Next: choose your schedule <ArrowRight size={18} />
              </button>
            </form>
          </>
        ) : (
          <form className="welcome-form" onSubmit={onSubmit} noValidate>
            <span className="card-kicker">Step 2 of 2 · You are in charge of the calendar</span>
            <h1 className="welcome-title" ref={headingRef} tabIndex={-1}>
              Choose your own study schedule.
            </h1>
            <p className="welcome-sub">
              Hi <strong>{displayName}</strong> — pick when you start, how long you can focus each day, and (only if
              you want one) a target finish date. You can change all of this later in Settings.
            </p>

            <div className="schedule-form-grid">
              <div className="settings-field">
                <label htmlFor="welcome-start-date">
                  <CalendarDays size={14} /> Start date
                </label>
                <input
                  id="welcome-start-date"
                  className="auth-input"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                <p className="muted small">
                  {startValid ? (
                    <>
                      Day 1 is <strong>{formatDateLong(startDate)}</strong>. Today works fine — nothing unlocks late.
                    </>
                  ) : (
                    'Pick a valid start date.'
                  )}
                </p>
              </div>

              <div className="settings-field">
                <label htmlFor="welcome-goal">
                  <Target size={14} /> Daily goal <span className="goal-pill">{formatMinutes(safeGoal)}</span>
                </label>
                <input
                  id="welcome-goal"
                  type="range"
                  min={MIN_GOAL}
                  max={MAX_GOAL}
                  step={15}
                  value={safeGoal}
                  onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
                  className="range"
                />
                <div className="chip-row">
                  {GOAL_PRESETS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`chip${safeGoal === m ? ' chip-active' : ''}`}
                      onClick={() => setDailyGoalMinutes(m)}
                      aria-pressed={safeGoal === m}
                    >
                      {formatMinutes(m)}
                    </button>
                  ))}
                </div>
                <p className="muted small">Aim for something you can keep up on busy days — 30–60 minutes is plenty.</p>
              </div>
            </div>

            <div className="settings-field">
              <label htmlFor="welcome-target-date">Target finish date (optional)</label>
              <div className="settings-inline">
                <input
                  id="welcome-target-date"
                  className="auth-input"
                  type="date"
                  value={targetDate}
                  min={startValid ? addDaysKey(startDate, 1) : undefined}
                  onChange={(e) => setTargetDate(e.target.value)}
                  aria-invalid={targetTooEarly || undefined}
                  aria-describedby="welcome-target-hint"
                />
                {targetDate && (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setTargetDate('')}>
                    Clear
                  </button>
                )}
                {!targetDate && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setTargetDate(suggestedTarget)}
                  >
                    Suggest {formatDateShort(suggestedTarget)}
                  </button>
                )}
              </div>
              {targetTooEarly ? (
                <p className="schedule-warn" role="alert">
                  The target date must be after your start date. Choose a later date or clear it.
                </p>
              ) : (
                <p className="muted small" id="welcome-target-hint">
                  Leave it empty for a no-pressure plan. Add a date and the preview below shows the pace it needs.
                </p>
              )}
            </div>

            <div className="schedule-preview" aria-live="polite">
              <div className="schedule-preview-head">
                <Sparkles size={15} />
                <strong>Your plan at a glance</strong>
                <span className="muted small">{formatMinutes(CURRICULUM_MINUTES)} of lessons, quizzes and practice</span>
              </div>
              <div className="schedule-preview-grid">
                <div className="schedule-stat">
                  <span className="schedule-stat-label">At {formatMinutes(safeGoal)} / day</span>
                  <strong>
                    {plan.daysNeededAtGoal} study day{plan.daysNeededAtGoal === 1 ? '' : 's'}
                  </strong>
                  <span className="muted small">
                    finish around {formatDateShort(plan.projectedFinish)}
                    {plan.daysUntilStart > 0 ? ` · starts in ${plan.daysUntilStart} day${plan.daysUntilStart === 1 ? '' : 's'}` : ''}
                  </span>
                </div>
                {plan.hasTarget && plan.requiredPerDay !== null ? (
                  <div className="schedule-stat">
                    <span className="schedule-stat-label">To hit {formatDateShort(targetDate)}</span>
                    <strong>{plan.requiredPerDay} min / day</strong>
                    <span className="muted small">
                      {plan.pace === 'on-pace'
                        ? `On track — ${Math.abs(plan.deltaDays ?? 0)} day${Math.abs(plan.deltaDays ?? 0) === 1 ? '' : 's'} of slack`
                        : `${Math.abs(plan.deltaDays ?? 0)} day${Math.abs(plan.deltaDays ?? 0) === 1 ? '' : 's'} short at this goal`}
                    </span>
                  </div>
                ) : (
                  <div className="schedule-stat">
                    <span className="schedule-stat-label">Target date</span>
                    <strong>Not set</strong>
                    <span className="muted small">No deadline — go at your own pace</span>
                  </div>
                )}
              </div>
              <p className={`schedule-verdict ${plan.hasTarget ? (plan.pace === 'on-pace' ? 'ok' : 'warn') : ''}`}>
                {!plan.hasTarget
                  ? `Lovely: ${formatMinutes(safeGoal)} a day gets you through the whole curriculum in about ${plan.daysNeededAtGoal} active days.`
                  : plan.pace === 'on-pace'
                    ? `Comfortable: ${formatMinutes(safeGoal)} a day finishes before your target. You could even aim for ${plan.requiredPerDay} min on lighter days.`
                    : `Tight: to finish by ${formatDateShort(targetDate)} you would need about ${formatMinutes(plan.requiredPerDay ?? 0)} a day. Keep ${formatMinutes(safeGoal)} and you finish around ${formatDateShort(plan.projectedFinish)}.`}
              </p>
            </div>

            <div className="wizard-actions">
              <button type="button" className="btn btn-secondary btn-lg" onClick={() => setStep(1)}>
                <ArrowLeft size={17} /> Back
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-lg wizard-submit"
                disabled={!startValid || !targetValid}
              >
                <Sparkles size={18} /> Start learning <ArrowRight size={18} />
              </button>
            </div>
          </form>
        )}

        <p className="welcome-note">
          <ShieldCheck size={14} aria-hidden="true" />
          <span>
            You can add a device PIN lock, connect optional cloud sync, or edit your schedule any time in Settings.
            TrialQuest works fully offline.
          </span>
        </p>
        {state.profile.name && (
          <p className="muted small welcome-signin-note">Signed in as {state.profile.name}.</p>
        )}
      </main>
    </div>
  );
}
