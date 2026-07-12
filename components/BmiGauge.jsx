import {
  BMI_CATEGORIES,
  GAUGE_MIN,
  GAUGE_MAX,
  gaugePercent,
} from '@/lib/bmi';

/**
 * A horizontal, color-coded BMI scale with a marker showing the user's
 * position. Pure presentational component — all math lives in lib/bmi.js.
 *
 * Accessibility: the bar itself is exposed as a `meter` with the real BMI
 * value; the colored segments are decorative (aria-hidden) because the
 * category is also announced as text in the result panel.
 */
export default function BmiGauge({ bmi }) {
  const percent = gaugePercent(bmi);

  // Width of each colored segment, proportional to its share of the scale.
  const span = GAUGE_MAX - GAUGE_MIN;
  const segments = BMI_CATEGORIES.map((cat) => {
    const start = Math.max(cat.min, GAUGE_MIN);
    const end = Math.min(cat.max, GAUGE_MAX);
    return { ...cat, width: ((end - start) / span) * 100 };
  });

  return (
    <div>
      <div
        role="meter"
        aria-valuemin={GAUGE_MIN}
        aria-valuemax={GAUGE_MAX}
        aria-valuenow={Math.min(Math.max(bmi, GAUGE_MIN), GAUGE_MAX)}
        aria-label={`BMI scale, your value is ${bmi}`}
        className="relative pt-5"
      >
        {/* Marker: a small triangle + value bubble that slides smoothly
            (transition-all) to the right position when BMI changes */}
        <div
          aria-hidden="true"
          className="absolute top-0 -translate-x-1/2 transition-all duration-500 ease-out"
          style={{ left: `${percent}%` }}
        >
          <div className="mx-auto h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-slate-800" />
        </div>

        {/* The colored bar */}
        <div aria-hidden="true" className="flex h-3 overflow-hidden rounded-full">
          {segments.map((seg) => (
            <div
              key={seg.id}
              className={seg.color}
              style={{ width: `${seg.width}%` }}
            />
          ))}
        </div>
      </div>

      {/* Boundary labels under the bar (18.5 / 25 / 30) */}
      <div aria-hidden="true" className="relative mt-1.5 h-4 text-[11px] font-medium text-slate-500">
        {[18.5, 25, 30].map((tick) => (
          <span
            key={tick}
            className="absolute -translate-x-1/2"
            style={{ left: `${gaugePercent(tick)}%` }}
          >
            {tick}
          </span>
        ))}
      </div>
    </div>
  );
}
