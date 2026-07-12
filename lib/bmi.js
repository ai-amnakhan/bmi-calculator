/**
 * lib/bmi.js — all BMI math and category data in one pure, framework-free
 * module. Keeping logic out of components makes it easy to test and reuse.
 */

/**
 * WHO adult BMI categories.
 * `min`/`max` define each band; `color`/`text` are Tailwind classes used by
 * the gauge and result badge so every part of the UI stays in sync.
 * (Tailwind needs full class names in source — no string-building — so the
 * classes live here as complete strings.)
 */
export const BMI_CATEGORIES = [
  {
    id: 'underweight',
    label: 'Underweight',
    range: 'Below 18.5',
    min: 0,
    max: 18.5,
    color: 'bg-sky-400',
    text: 'text-sky-700',
    badge: 'bg-sky-100 text-sky-800',
  },
  {
    id: 'normal',
    label: 'Normal weight',
    range: '18.5 – 24.9',
    min: 18.5,
    max: 25,
    color: 'bg-emerald-500',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-800',
  },
  {
    id: 'overweight',
    label: 'Overweight',
    range: '25.0 – 29.9',
    min: 25,
    max: 30,
    color: 'bg-amber-400',
    text: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-800',
  },
  {
    id: 'obese',
    label: 'Obese',
    range: '30.0 and above',
    min: 30,
    max: Infinity,
    color: 'bg-rose-500',
    text: 'text-rose-700',
    badge: 'bg-rose-100 text-rose-800',
  },
];

/** The visible scale of the gauge (BMI values below/above are clamped). */
export const GAUGE_MIN = 14;
export const GAUGE_MAX = 40;

/** Sensible physiological input limits, used for validation. */
export const LIMITS = {
  metric: {
    heightCm: { min: 50, max: 250 },
    weightKg: { min: 10, max: 500 },
  },
  imperial: {
    heightFt: { min: 1, max: 8 },
    heightIn: { min: 0, max: 11.9 },
    weightLbs: { min: 22, max: 1100 },
  },
};

/** BMI = weight (kg) / height (m)². Returns a number rounded to 1 decimal. */
export function calculateBmi(heightCm, weightKg) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

/** Find the WHO category a BMI value falls into. */
export function getCategory(bmi) {
  return BMI_CATEGORIES.find((c) => bmi >= c.min && bmi < c.max) ?? BMI_CATEGORIES.at(-1);
}

/**
 * Position of a BMI value on the gauge as a percentage (0–100),
 * clamped so extreme values still render inside the bar.
 */
export function gaugePercent(bmi) {
  const clamped = Math.min(Math.max(bmi, GAUGE_MIN), GAUGE_MAX);
  return ((clamped - GAUGE_MIN) / (GAUGE_MAX - GAUGE_MIN)) * 100;
}

/* ── Unit conversions ─────────────────────────────────────────────────── */

export function feetInchesToCm(feet, inches) {
  return (feet * 12 + inches) * 2.54;
}

export function lbsToKg(lbs) {
  return lbs * 0.45359237;
}

export function cmToFeetInches(cm) {
  const totalInches = cm / 2.54;
  let feet = Math.floor(totalInches / 12);
  let inches = Math.round((totalInches - feet * 12) * 10) / 10;
  // Rounding can push inches to 12 (e.g. 182.8 cm) — carry it into feet.
  if (inches >= 12) {
    feet += 1;
    inches = 0;
  }
  return { feet, inches };
}

export function kgToLbs(kg) {
  return Math.round((kg / 0.45359237) * 10) / 10;
}
