/**
 * Demo credit-score model. NOT a real credit score: it is a transparent,
 * deterministic approximation of the publicly documented FICO factor weights,
 * mapped to the 300–850 range.
 */

export type ScoreInput = {
  onTimePayments: number; // % of payments made on time (0–100)
  utilization: number; // % of revolving credit currently used (0–100)
  creditAgeYears: number; // age of oldest account in years (0–60)
  accountTypes: number; // number of distinct account types (0–6)
  hardInquiries: number; // hard inquiries in the past 12 months (0–20)
};

export type FieldName = keyof ScoreInput;

export type Field = {
  name: FieldName;
  label: string;
  hint: string;
  min: number;
  max: number;
  unit?: string;
  defaultValue: number;
};

export const FIELDS: Field[] = [
  {
    name: "onTimePayments",
    label: "On-time payments",
    hint: "Percentage of your payments made on time (0–100).",
    min: 0,
    max: 100,
    unit: "%",
    defaultValue: 98,
  },
  {
    name: "utilization",
    label: "Credit utilization",
    hint: "How much of your total credit limit you are using (0–100).",
    min: 0,
    max: 100,
    unit: "%",
    defaultValue: 25,
  },
  {
    name: "creditAgeYears",
    label: "Age of oldest account",
    hint: "In whole years (0–60).",
    min: 0,
    max: 60,
    unit: "years",
    defaultValue: 6,
  },
  {
    name: "accountTypes",
    label: "Types of credit",
    hint: "Distinct account types, e.g. card, auto loan, mortgage (0–6).",
    min: 0,
    max: 6,
    defaultValue: 2,
  },
  {
    name: "hardInquiries",
    label: "Hard inquiries (last 12 months)",
    hint: "Number of new-credit applications in the last year (0–20).",
    min: 0,
    max: 20,
    defaultValue: 1,
  },
];

export type FactorResult = {
  name: FieldName;
  label: string;
  weight: number; // 0–1
  rating: number; // 0–1
  tip: string;
};

export type Band = {
  label: "Poor" | "Fair" | "Good" | "Very good" | "Exceptional";
  min: number;
  max: number;
};

export type ScoreResult = {
  score: number;
  band: Band;
  factors: FactorResult[];
};

export const BANDS: Band[] = [
  { label: "Poor", min: 300, max: 579 },
  { label: "Fair", min: 580, max: 669 },
  { label: "Good", min: 670, max: 739 },
  { label: "Very good", min: 740, max: 799 },
  { label: "Exceptional", min: 800, max: 850 },
];

export const MIN_SCORE = 300;
export const MAX_SCORE = 850;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function bandFor(score: number): Band {
  return BANDS.find((b) => score >= b.min && score <= b.max) ?? BANDS[0];
}

export function calculateScore(input: ScoreInput): ScoreResult {
  // Payment history: anything below 80% on-time is heavily penalised.
  const payment = clamp01((input.onTimePayments - 80) / 20) ** 1.5;
  // Utilization: under 10% is ideal, 0% is very slightly worse, 90%+ is worst.
  const util =
    input.utilization === 0
      ? 0.9
      : clamp01(1 - Math.max(0, input.utilization - 10) / 80);
  const age = clamp01(input.creditAgeYears / 20);
  const mix = clamp01(input.accountTypes / 4);
  const inquiries = clamp01(1 - input.hardInquiries / 6);

  const factors: FactorResult[] = [
    {
      name: "onTimePayments",
      label: "Payment history",
      weight: 0.35,
      rating: payment,
      tip: "Set up autopay for at least the minimum payment so nothing is ever late.",
    },
    {
      name: "utilization",
      label: "Credit utilization",
      weight: 0.3,
      rating: util,
      tip: "Keep balances under 30% of your limits; under 10% is even better.",
    },
    {
      name: "creditAgeYears",
      label: "Length of credit history",
      weight: 0.15,
      rating: age,
      tip: "Keep your oldest accounts open, even if you rarely use them.",
    },
    {
      name: "accountTypes",
      label: "Credit mix",
      weight: 0.1,
      rating: mix,
      tip: "A mix of revolving and instalment credit helps, but never borrow just for this.",
    },
    {
      name: "hardInquiries",
      label: "New credit",
      weight: 0.1,
      rating: inquiries,
      tip: "Space out applications for new credit; inquiries fade after 12 months.",
    },
  ];

  const weighted = factors.reduce((sum, f) => sum + f.weight * f.rating, 0);
  const score = Math.round(MIN_SCORE + weighted * (MAX_SCORE - MIN_SCORE));
  return { score, band: bandFor(score), factors };
}

export type RawValues = Partial<Record<FieldName, string>>;
export type FieldErrors = Partial<Record<FieldName, string>>;

export type ParseResult =
  | { ok: true; input: ScoreInput; values: RawValues }
  | { ok: false; errors: FieldErrors; values: RawValues };

/** Validate raw query-string values. Returns per-field error messages. */
export function parseInput(
  raw: Record<string, string | string[] | undefined>,
): ParseResult {
  const errors: FieldErrors = {};
  const values: RawValues = {};
  const input = {} as ScoreInput;

  for (const field of FIELDS) {
    const v = raw[field.name];
    const str = (Array.isArray(v) ? v[0] : v)?.trim() ?? "";
    values[field.name] = str;
    const n = Number(str);
    if (str === "") {
      errors[field.name] = `Enter a value for ${field.label.toLowerCase()}.`;
    } else if (!Number.isInteger(n)) {
      errors[field.name] = `${field.label} must be a whole number.`;
    } else if (n < field.min || n > field.max) {
      errors[field.name] = `${field.label} must be between ${field.min} and ${field.max}.`;
    } else {
      input[field.name] = n;
    }
  }

  return Object.keys(errors).length > 0
    ? { ok: false, errors, values }
    : { ok: true, input, values };
}
