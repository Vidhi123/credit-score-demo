export type Guide = {
  slug: string;
  title: string;
  weight: string;
  summary: string;
  body: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: "payment-history",
    title: "Payment history",
    weight: "35%",
    summary: "Whether you pay on time is the single biggest factor in your score.",
    body: [
      "Lenders want to know how you have handled credit in the past. A record of on-time payments is the strongest signal that you will repay in the future.",
      "A single payment that is 30 or more days late can lower a good score noticeably, and the mark can stay on your report for up to seven years, although its impact fades over time.",
      "The easiest fix is automation: schedule at least the minimum payment on every account so a busy month never turns into a late payment.",
    ],
  },
  {
    slug: "credit-utilization",
    title: "Credit utilization",
    weight: "30%",
    summary: "How much of your available revolving credit you are using right now.",
    body: [
      "Utilization is your total card balances divided by your total card limits. Using $1,500 of a $5,000 limit is 30% utilization.",
      "Lower is better. Under 30% is a common guideline, and people with the highest scores tend to stay under 10%.",
      "Because it is a snapshot, utilization recovers quickly: pay balances down before the statement date and your score can improve within a month.",
    ],
  },
  {
    slug: "credit-age",
    title: "Length of credit history",
    weight: "15%",
    summary: "How long your accounts have been open, on average and for the oldest one.",
    body: [
      "A longer history gives lenders more evidence of how you manage credit.",
      "Closing your oldest card can shorten your history and raise utilization at the same time, so consider keeping it open with a small recurring charge.",
      "There is no shortcut here: time is the only ingredient.",
    ],
  },
  {
    slug: "credit-mix",
    title: "Credit mix",
    weight: "10%",
    summary: "Having experience with both revolving and instalment credit.",
    body: [
      "Revolving credit (credit cards) and instalment credit (car loans, student loans, mortgages) are managed differently. Handling both responsibly helps a little.",
      "This is a minor factor. Never take on debt you do not need just to improve your mix.",
    ],
  },
  {
    slug: "new-credit",
    title: "New credit",
    weight: "10%",
    summary: "Recent applications and newly opened accounts.",
    body: [
      "Each application for credit can trigger a hard inquiry, which may lower your score by a few points for up to a year.",
      "Checking your own score is a soft inquiry and never affects it.",
      "When rate-shopping for a mortgage or car loan, keep applications within a short window: they are usually counted as a single inquiry.",
    ],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
