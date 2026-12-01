import Link from "next/link";
import { FocusHeading } from "@/components/focus-on-mount";
import { ScoreGauge } from "@/components/score-gauge";
import type { ScoreResult } from "@/lib/score";

function ratingLabel(rating: number) {
  if (rating >= 0.8) return "Strong";
  if (rating >= 0.5) return "Fair";
  return "Needs work";
}

export function ScoreReport({
  result,
  calculatedAt,
}: {
  result: ScoreResult;
  calculatedAt: string;
}) {
  // The two factors costing the most points (weight × shortfall).
  const pointsLost = (f: ScoreResult["factors"][number]) => f.weight * (1 - f.rating);
  const weakest = [...result.factors]
    .sort((a, b) => pointsLost(b) - pointsLost(a))
    .slice(0, 2);

  return (
    <section
      aria-labelledby="result-title"
      className="rounded-lg border border-slate-200 bg-white p-4 sm:p-6"
    >
      <FocusHeading id="result-title" className="text-xl font-semibold">
        Your estimated score is {result.score} ({result.band.label})
      </FocusHeading>
      <div className="mt-4">
        <ScoreGauge score={result.score} band={result.band} />
      </div>
      <p className="mt-2 text-center text-xs text-slate-600">
        Calculated on the server at{" "}
        <time dateTime={calculatedAt}>{calculatedAt}</time>
      </p>

      <h3 className="mt-8 font-semibold">Factor breakdown</h3>
      <ul className="mt-3 space-y-3">
        {result.factors.map((f) => {
          const pct = Math.round(f.rating * 100);
          return (
            <li key={f.name}>
              <div className="flex justify-between gap-4 text-sm">
                <span className="font-medium">
                  {f.label}{" "}
                  <span className="font-normal text-slate-600">
                    ({Math.round(f.weight * 100)}% weight)
                  </span>
                </span>
                <span>{ratingLabel(f.rating)}</span>
              </div>
              <meter
                min={0}
                max={100}
                low={50}
                high={80}
                optimum={100}
                value={pct}
                aria-label={`${f.label}: ${pct} out of 100`}
                className="mt-1 h-3 w-full"
              />
            </li>
          );
        })}
      </ul>

      <h3 className="mt-8 font-semibold">Biggest opportunities</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-800">
        {weakest.map((f) => (
          <li key={f.name}>
            <strong>{f.label}:</strong> {f.tip}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm">
        <Link href="/rates" className="text-indigo-800 underline">
          See what rates a {result.band.label.toLowerCase()} score typically gets
        </Link>
      </p>
    </section>
  );
}
