import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ScoreForm } from "./score-form";
import { ScoreReport } from "./score-report";
import { calculateScore, parseInput } from "@/lib/score";

export const metadata: Metadata = { title: "Check your score" };

/**
 * SSR: the result depends on the visitor's answers (query string), so it is
 * rendered on the server for every request. The static heading and intro are
 * still prerendered into the shell; only the part that reads `searchParams`
 * is rendered at request time and streamed in.
 */
export default function CheckPage({ searchParams }: PageProps<"/check">) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight">Check your score</h1>
      <p className="mt-3 max-w-2xl text-slate-700">
        Fill in all five fields and press <strong>Calculate</strong>. Nothing is
        stored, and this never affects your real credit report.
      </p>
      <Suspense fallback={<ScoreForm pending />}>
        <CheckResult searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function CheckResult({
  searchParams,
}: Pick<PageProps<"/check">, "searchParams">) {
  const params = await searchParams;
  const submitted = Object.keys(params).length > 0;
  if (!submitted) return <ScoreForm />;

  const parsed = parseInput(params);
  if (!parsed.ok) {
    return <ScoreForm values={parsed.values} errors={parsed.errors} />;
  }

  const result = calculateScore(parsed.input);
  await connection(); // the timestamp below is per-request data
  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <ScoreForm values={parsed.values} />
      <ScoreReport result={result} calculatedAt={new Date().toISOString()} />
    </div>
  );
}
