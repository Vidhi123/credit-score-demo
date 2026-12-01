import { MAX_SCORE, MIN_SCORE, type Band } from "@/lib/score";

const BAND_COLORS: Record<Band["label"], string> = {
  Poor: "#b91c1c", // red-700
  Fair: "#c2410c", // orange-700
  Good: "#a16207", // yellow-700
  "Very good": "#15803d", // green-700
  Exceptional: "#047857", // emerald-700
};

/** Semicircular gauge. Purely presentational; the score is also given as text. */
export function ScoreGauge({ score, band }: { score: number; band: Band }) {
  const r = 80;
  const circumference = Math.PI * r;
  const pct = (score - MIN_SCORE) / (MAX_SCORE - MIN_SCORE);
  const color = BAND_COLORS[band.label];

  return (
    <div className="relative mx-auto w-full max-w-xs">
      <svg viewBox="0 0 200 110" className="w-full" aria-hidden="true">
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={`${circumference * pct} ${circumference}`}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="text-5xl font-bold tabular-nums" data-testid="score">
          {score}
        </p>
        <p className="text-lg font-semibold" style={{ color }}>
          {band.label}
        </p>
      </div>
    </div>
  );
}
