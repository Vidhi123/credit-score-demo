export type Rate = {
  product: string;
  fair: number;
  good: number;
  excellent: number;
};

const BASE: Rate[] = [
  { product: "30-year fixed mortgage", fair: 7.4, good: 6.9, excellent: 6.4 },
  { product: "5-year auto loan", fair: 10.1, good: 7.3, excellent: 5.6 },
  { product: "Personal loan (3-year)", fair: 19.9, good: 14.1, excellent: 10.2 },
  { product: "Credit card APR", fair: 26.4, good: 23.1, excellent: 19.8 },
];

/**
 * Simulates an upstream market-rates API. Values drift deterministically with
 * the current hour so each revalidation produces visibly different data.
 */
export async function fetchMarketRates(now = new Date()): Promise<Rate[]> {
  const hour = Math.floor(now.getTime() / 3_600_000);
  const drift = (seed: number) =>
    Math.round(Math.sin(hour * 0.7 + seed) * 15) / 100; // ±0.15 percentage points
  await new Promise((r) => setTimeout(r, 50)); // simulated network latency
  return BASE.map((r, i) => ({
    product: r.product,
    fair: +(r.fair + drift(i)).toFixed(2),
    good: +(r.good + drift(i + 1)).toFixed(2),
    excellent: +(r.excellent + drift(i + 2)).toFixed(2),
  }));
}
