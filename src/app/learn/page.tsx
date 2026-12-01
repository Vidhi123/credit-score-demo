import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = { title: "Learn" };

/** SSG: static content, prerendered at build time. */
export default function LearnPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        The five factors behind your score
      </h1>
      <p className="mt-3 text-slate-700">
        Each guide explains one factor and how much weight it carries.
      </p>
      <ul className="mt-8 space-y-3">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/learn/${g.slug}`}
              className="block rounded-lg border border-slate-200 bg-white p-4 hover:border-indigo-700"
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-semibold text-indigo-900">{g.title}</span>
                <span className="text-sm text-slate-600">{g.weight} of score</span>
              </span>
              <span className="mt-1 block text-slate-700">{g.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
