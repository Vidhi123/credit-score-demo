import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { fetchMarketRates } from "@/lib/rates";

export const metadata: Metadata = { title: "Average rates" };

const fmt = (n: number) => `${n.toFixed(2)}%`;

/**
 * ISR: the whole page is cached with `use cache` and served as static HTML.
 * After `revalidate` seconds the next visitor still gets the cached page
 * instantly while Next.js regenerates it in the background
 * (stale-while-revalidate). It can also be refreshed on demand with
 * revalidateTag("rates").
 */
export default async function RatesPage() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
  cacheTag("rates");

  const rates = await fetchMarketRates();
  const generatedAt = new Date();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        Average rates by credit tier
      </h1>
      <p className="mt-3 max-w-2xl text-slate-700">
        A better score usually means cheaper borrowing. These simulated market
        averages are refreshed at most once an hour.
      </p>
      <p className="mt-2 text-sm text-slate-600">
        Last updated:{" "}
        <time dateTime={generatedAt.toISOString()} data-testid="generated-at">
          {generatedAt.toUTCString()}
        </time>
      </p>

      <div
        className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white"
        role="region"
        aria-labelledby="rates-caption"
        tabIndex={0}
      >
        <table className="w-full min-w-[32rem] text-left">
          <caption id="rates-caption" className="sr-only">
            Average annual percentage rate by product and credit tier
          </caption>
          <thead className="bg-slate-100 text-sm">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Product
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Fair <span className="font-normal">(580–669)</span>
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Good <span className="font-normal">(670–739)</span>
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Excellent <span className="font-normal">(740+)</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 tabular-nums">
            {rates.map((r) => (
              <tr key={r.product}>
                <th scope="row" className="px-4 py-3 font-medium">
                  {r.product}
                </th>
                <td className="px-4 py-3">{fmt(r.fair)}</td>
                <td className="px-4 py-3">{fmt(r.good)}</td>
                <td className="px-4 py-3">{fmt(r.excellent)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
