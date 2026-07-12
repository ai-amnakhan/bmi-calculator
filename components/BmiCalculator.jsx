'use client';

/**
 * BmiCalculator — the only interactive (client-side) part of the page.
 *
 * 'use client' marks this component (and everything it imports) as
 * client-side JavaScript. Everything else on the page stays as static
 * HTML, which keeps the JS bundle small — good for Core Web Vitals.
 *
 * Behavior:
 *  - Metric (cm/kg) ⇄ Imperial (ft+in / lbs) toggle that CONVERTS the
 *    values you already typed, so nothing is lost when switching.
 *  - Live calculation: the result updates as you type, as soon as the
 *    inputs are valid.
 *  - "Calculate" button: validates everything, shows inline errors for
 *    any bad field, and moves focus to the result for screen readers.
 */

import { useMemo, useRef, useState } from 'react';
import {
  LIMITS,
  calculateBmi,
  getCategory,
  feetInchesToCm,
  lbsToKg,
  cmToFeetInches,
  kgToLbs,
} from '@/lib/bmi';
import BmiGauge from './BmiGauge';

/* ── Small reusable pieces ────────────────────────────────────────────── */

/**
 * Labeled number input with inline error message.
 * Accessibility: label is tied to the input via htmlFor/id, the error is
 * tied via aria-describedby, and aria-invalid flags the field state.
 */
function Field({ id, label, unit, value, onChange, error, showError, inputMode = 'decimal' }) {
  const errorId = `${id}-error`;
  const invalid = showError && Boolean(error);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode={inputMode}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          placeholder="0"
          className={`w-full rounded-xl border bg-white px-4 py-3 pr-14 text-base font-medium text-slate-900 shadow-sm transition-colors placeholder:text-slate-300 focus:outline-none focus:ring-2 ${
            invalid
              ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-200'
              : 'border-slate-200 hover:border-slate-300 focus:border-brand-500 focus:ring-brand-200'
          }`}
        />
        {/* Unit suffix inside the input (decorative — the label already
            states the unit for screen readers) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-slate-400"
        >
          {unit}
        </span>
      </div>
      {invalid && (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* ── Validation ───────────────────────────────────────────────────────── */

/**
 * Validates one field. Returns a friendly message, or null when valid.
 * `value` is the raw input string so we can distinguish "empty" from "0".
 */
function validateField(value, { min, max }, name, unit) {
  if (value.trim() === '') return `Please enter your ${name}.`;
  const num = Number(value);
  if (Number.isNaN(num)) return `${name[0].toUpperCase() + name.slice(1)} must be a number.`;
  if (num < 0) return `${name[0].toUpperCase() + name.slice(1)} can't be negative.`;
  if (num < min || num > max)
    return `Please enter a ${name} between ${min} and ${max} ${unit}.`;
  return null;
}

/* ── Main component ───────────────────────────────────────────────────── */

export default function BmiCalculator() {
  // 'metric' → cm + kg, 'imperial' → ft + in + lbs
  const [unit, setUnit] = useState('metric');

  // Inputs are kept as STRINGS (what the user typed), converted to numbers
  // only for math. This avoids weird cursor/format jumps while typing.
  const [values, setValues] = useState({
    cm: '',
    kg: '',
    ft: '',
    inch: '',
    lbs: '',
  });

  // Errors are shown per-field after the user touches that field, or for
  // every field once "Calculate" has been pressed.
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const resultRef = useRef(null);

  const setValue = (key) => (val) => {
    setValues((v) => ({ ...v, [key]: val }));
    setTouched((t) => ({ ...t, [key]: true }));
  };

  /* Validate the fields relevant to the current unit system */
  const errors = useMemo(() => {
    if (unit === 'metric') {
      return {
        cm: validateField(values.cm, LIMITS.metric.heightCm, 'height', 'cm'),
        kg: validateField(values.kg, LIMITS.metric.weightKg, 'weight', 'kg'),
      };
    }
    return {
      ft: validateField(values.ft, LIMITS.imperial.heightFt, 'height', 'ft'),
      inch: validateField(values.inch, LIMITS.imperial.heightIn, 'height', 'in'),
      lbs: validateField(values.lbs, LIMITS.imperial.weightLbs, 'weight', 'lbs'),
    };
  }, [unit, values]);

  const isValid = Object.values(errors).every((e) => e === null);

  /* Live result: recomputed on every keystroke, but only when valid */
  const result = useMemo(() => {
    if (!isValid) return null;
    const heightCm =
      unit === 'metric'
        ? Number(values.cm)
        : feetInchesToCm(Number(values.ft), Number(values.inch));
    const weightKg = unit === 'metric' ? Number(values.kg) : lbsToKg(Number(values.lbs));

    const bmi = calculateBmi(heightCm, weightKg);
    const category = getCategory(bmi);

    // Bonus: healthy weight range for this height (BMI 18.5–24.9),
    // shown in whichever unit system is active.
    const heightM = heightCm / 100;
    const minKg = 18.5 * heightM * heightM;
    const maxKg = 24.9 * heightM * heightM;
    const healthyRange =
      unit === 'metric'
        ? `${minKg.toFixed(1)} – ${maxKg.toFixed(1)} kg`
        : `${kgToLbs(minKg).toFixed(0)} – ${kgToLbs(maxKg).toFixed(0)} lbs`;

    return { bmi, category, healthyRange };
  }, [isValid, unit, values]);

  /* Switch units, converting any valid values the user already entered */
  function switchUnit(next) {
    if (next === unit) return;

    setValues((v) => {
      const converted = { ...v };
      if (next === 'imperial') {
        if (v.cm !== '' && !Number.isNaN(Number(v.cm))) {
          const { feet, inches } = cmToFeetInches(Number(v.cm));
          converted.ft = String(feet);
          converted.inch = String(inches);
        }
        if (v.kg !== '' && !Number.isNaN(Number(v.kg))) {
          converted.lbs = String(kgToLbs(Number(v.kg)));
        }
      } else {
        if (v.ft !== '' && !Number.isNaN(Number(v.ft))) {
          const cm = feetInchesToCm(Number(v.ft), Number(v.inch) || 0);
          converted.cm = String(Math.round(cm * 10) / 10);
        }
        if (v.lbs !== '' && !Number.isNaN(Number(v.lbs))) {
          converted.kg = String(Math.round(lbsToKg(Number(v.lbs)) * 10) / 10);
        }
      }
      return converted;
    });
    setUnit(next);
    setSubmitted(false);
    setTouched({});
  }

  /* "Calculate" click: reveal all errors, or focus the result if valid */
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (isValid) {
      // Move keyboard/screen-reader focus to the result panel
      resultRef.current?.focus();
    }
  }

  const showError = (key) => submitted || touched[key];

  return (
    <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-slate-900/5 sm:p-8">
      {/* ── Unit toggle (radiogroup semantics via aria-pressed buttons) ── */}
      <div
        role="group"
        aria-label="Unit system"
        className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
      >
        {[
          { id: 'metric', label: 'Metric (cm, kg)' },
          { id: 'imperial', label: 'Imperial (ft, lbs)' },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => switchUnit(opt.id)}
            aria-pressed={unit === opt.id}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
              unit === opt.id
                ? 'bg-white text-brand-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* ── Inputs ──────────────────────────────────────────────────────── */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-4">
          {unit === 'metric' ? (
            <>
              <Field
                id="height-cm"
                label="Height (centimeters)"
                unit="cm"
                value={values.cm}
                onChange={setValue('cm')}
                error={errors.cm}
                showError={showError('cm')}
              />
              <Field
                id="weight-kg"
                label="Weight (kilograms)"
                unit="kg"
                value={values.kg}
                onChange={setValue('kg')}
                error={errors.kg}
                showError={showError('kg')}
              />
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4">
                <Field
                  id="height-ft"
                  label="Height (feet)"
                  unit="ft"
                  value={values.ft}
                  onChange={setValue('ft')}
                  error={errors.ft}
                  showError={showError('ft')}
                  inputMode="numeric"
                />
                <Field
                  id="height-in"
                  label="Height (inches)"
                  unit="in"
                  value={values.inch}
                  onChange={setValue('inch')}
                  error={errors.inch}
                  showError={showError('inch')}
                />
              </div>
              <Field
                id="weight-lbs"
                label="Weight (pounds)"
                unit="lbs"
                value={values.lbs}
                onChange={setValue('lbs')}
                error={errors.lbs}
                showError={showError('lbs')}
              />
            </>
          )}
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-xl bg-brand-600 px-4 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-700 hover:shadow-md active:scale-[0.98]"
        >
          Calculate BMI
        </button>
      </form>

      {/* ── Result ──────────────────────────────────────────────────────── */}
      {/* aria-live="polite": screen readers announce the result when it
          appears/changes. tabIndex={-1} lets the Calculate button move
          focus here programmatically. */}
      <div
        ref={resultRef}
        tabIndex={-1}
        aria-live="polite"
        className="focus:outline-none"
      >
        <div
          className={`grid transition-all duration-500 ease-out ${
            result ? 'mt-8 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            {result && (
              <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-900/5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Your BMI</p>
                    <p className="text-4xl font-bold tracking-tight text-slate-900">
                      {result.bmi.toFixed(1)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${result.category.badge}`}
                  >
                    {result.category.label}
                  </span>
                </div>

                <div className="mt-5">
                  <BmiGauge bmi={result.bmi} />
                </div>

                <p className="mt-4 text-sm text-slate-600">
                  A healthy weight range for your height is{' '}
                  <strong className="font-semibold text-slate-800">
                    {result.healthyRange}
                  </strong>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
