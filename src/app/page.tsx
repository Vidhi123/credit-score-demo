import Link from "next/link";
import { BANDS } from "@/lib/score";

/**
 * SSG: this page has no request-time data, so Next.js prerenders it once at
 * build time and serves the same HTML from the CDN to every visitor.
 */
export default function HomePage() {
  return (
    <>
      <section className="bg-indigo-900 text-white">
        <div className="mx-auto max-w-5xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Know your credit score in under a minute
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-indigo-100">
            Answer five questions about your credit habits and get an estimated
            score, a breakdown of what drives it, and practical tips to improve
            it. No sign-up and no hard inquiry.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/check"
              className="rounded-lg bg-white px-5 py-3 text-center font-semibold text-indigo-900 hover:bg-indigo-50"
            >
              Check my score
            </Link>
            <Link
              href="/learn"
              className="rounded-lg border border-indigo-200 px-5 py-3 text-center font-semibold text-white hover:bg-indigo-800"
            >
              How scores work
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="bands-heading"
        className="mx-auto max-w-5xl px-4 py-10 sm:px-6"
      >
        <h2 id="bands-heading" className="text-2xl font-bold">
          Score ranges
        </h2>
        <p className="mt-2 text-slate-700">
          Most lenders use a 300 to 850 scale. Here is how the ranges are
          usually described.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {BANDS.map((band) => (
            <li
              key={band.label}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <p className="font-semibold">{band.label}</p>
              <p className="text-slate-700 tabular-nums">
                {band.min}–{band.max}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="features-heading"
        className="mx-auto max-w-5xl px-4 pb-12 sm:px-6"
      >
        <h2 id="features-heading" className="text-2xl font-bold">
          What you get
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          <li className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="font-semibold">An instant estimate</h3>
            <p className="mt-2 text-slate-700">
              Calculated on the server for every request from the answers you
              give.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="font-semibold">Factor-by-factor breakdown</h3>
            <p className="mt-2 text-slate-700">
              See which of the five factors helps or hurts your score the most.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="font-semibold">Today&apos;s typical rates</h3>
            <p className="mt-2 text-slate-700">
              <Link href="/rates" className="text-indigo-800 underline">
                Compare average loan rates
              </Link>{" "}
              by credit tier, refreshed every hour.
            </p>
          </li>
        </ul>
      </section>
    </>
  );
}
