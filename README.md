# ScoreWise: credit score checker demo

A small credit score estimator built with the **Next.js 16 App Router**, **React Server Components** and **Tailwind CSS v4**. It's designed mobile-first, works with the keyboard alone, and is covered by Playwright and axe tests in GitHub Actions.

- **Live demo:** https://credit-score-demo-psi.vercel.app/
- **Source:** https://github.com/Vidhi123/credit-score-demo

> Scores come from a simple, transparent model based on the publicly documented FICO factor weights (payment history 35%, utilization 30%, length of history 15%, credit mix 10%, new credit 10%). This is a demo, not a real credit report.

## Rendering strategy: SSR, SSG and ISR

The app uses Next.js 16 **Cache Components** (`cacheComponents: true`), the current App Router caching model. Every page is a Server Component. The only client-side JavaScript is small: the active nav link, moving focus to results, and `next/form` progressive enhancement.

| Route | Strategy | Why |
| --- | --- | --- |
| `/` | **SSG** | Marketing copy and score bands are identical for every visitor and only change on deploy. They're prerendered once at build time and served from the CDN, which gives the best TTFB and LCP. |
| `/learn`, `/learn/[slug]` | **SSG** (`generateStaticParams`) | The five factor guides are known at build time, so one HTML file is generated per slug. Unknown slugs call `notFound()`. |
| `/rates` | **ISR** (`"use cache"` + `cacheLife({ revalidate: 3600 })` + `cacheTag("rates")`) | Average loan rates change during the day, but not per user. The page is served as static HTML and regenerated in the background at most once an hour (stale-while-revalidate). It can also be refreshed on demand with `revalidateTag("rates")`. A "Last updated" timestamp shows when the cached copy was generated. |
| `/check` | **SSR** (reads `searchParams`) | The result depends on each visitor's answers, so it can't be cached. The form submits with `GET`, and the server validates the input and calculates the score on every request. The heading and intro are still prerendered into a static shell (Partial Prerendering). Only the part inside `<Suspense>` that reads `searchParams` renders at request time. This also means the checker **works with JavaScript disabled**, which a test covers. |

The build output confirms this (`○` static, `◐` partial prerender with request-time content):

```
Route (app)                      Revalidate  Expire
┌ ○ /
├ ◐ /check
├ ○ /learn
├   /learn/[slug]
│ ├ ○ /learn/payment-history
│ ├ ○ /learn/credit-utilization
│ └ ◐ [+3 more paths]
└ ○ /rates                               1h      1d
```

**Caveat:** under Cache Components the shell streams before `notFound()` runs on an unknown `/learn/<slug>`. As documented by Next.js, the HTTP status therefore stays `200`. Next.js still renders the 404 UI and adds `<meta name="robots" content="noindex">`, and a test checks this.

## Accessibility

- A **skip link** is the first tab stop and moves focus to `<main>`.
- **Full keyboard navigation:** every control is a native `<a>`, `<input>` or `<button>`. There's a single high-contrast `:focus-visible` outline everywhere, and the scrollable rates table is a focusable, labelled region.
- **Proper labels:** each input has a `<label for>`, hint text linked through `aria-describedby`, and `aria-invalid` plus an inline error message when validation fails.
- **Error summary:** this follows the GOV.UK pattern, with links that jump to each invalid field. Focus moves to the summary after a failed submit and to the result heading after a successful one.
- `aria-current="page"` marks the active nav link and the breadcrumb.
- The score gauge is decorative (`aria-hidden`). The score and band are given in text, and each factor uses a native `<meter>` with an accessible name.
- Data tables use `<caption>`, `scope="col"` and `scope="row"`.
- `prefers-reduced-motion` is respected.

### Scores

| Tool | Result |
| --- | --- |
| **axe-core** (WCAG 2.0, 2.1 and 2.2 A/AA plus best practices), 7 page states × desktop and mobile | **0 violations** |
| **Lighthouse accessibility** | **100** on every page |

The axe checks run in CI on every push (`tests/a11y.spec.ts`), so a regression fails the build.

## Lighthouse and Core Web Vitals

Measured with Lighthouse 13.6 against the **live Vercel deployment**, using Lighthouse's default **mobile** profile (Moto G Power emulation, simulated slow 4G and 4× CPU slowdown). The full reports are in [`lighthouse/`](lighthouse/).

| Page | Performance | Accessibility | Best practices | SEO | LCP | FCP | TBT | CLS | Speed Index | Server response |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` (SSG) | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 30 ms | 0 | 1.4 s | 60 ms |
| `/check?…` (SSR) | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 40 ms | 0 | 1.2 s | 50 ms |
| `/rates` (ISR) | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 60 ms | 0 | 0.9 s | 60 ms |
| `/learn/credit-utilization` (SSG) | 100 | 100 | 100 | 100 | 0.9 s | 0.9 s | 80 ms | 0 | 1.0 s | 60 ms |

All Core Web Vitals are well inside the "good" thresholds (LCP ≤ 2.5 s, CLS ≤ 0.1). TBT is the lab stand-in for INP, and every page is under 100 ms. The SSR page responds as fast as the static ones because its static shell is served from Vercel's edge cache and only the score is computed per request. To reproduce:

```bash
npx lighthouse https://credit-score-demo-psi.vercel.app/ --view
```

## Tests

Playwright runs against the **production build** in two projects: Desktop Chrome and Pixel 7.

- `tests/score.spec.ts`: score model unit checks, the full form flow, the server-rendered result with JavaScript disabled, and accessible validation errors.
- `tests/pages.spec.ts`: navigation, SSG guides, the not-found handling, and the ISR rates page.
- `tests/a11y.spec.ts`: axe scans of every page state, plus keyboard-only checks (skip link, filling in and submitting the form, the focusable table region).

```bash
npm install
npx playwright install chromium
npm test
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, a type check and the Playwright suite on every push and pull request, and uploads the HTML report as an artifact.

## Running locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploying

Import the repository at [vercel.com/new](https://vercel.com/new). It needs no configuration: Vercel detects Next.js and handles the ISR cache for `/rates`.

## Stack

Next.js 16.4 (App Router, Cache Components, Turbopack) · React 19.3 · TypeScript · Tailwind CSS 4.3 · Playwright · axe-core
