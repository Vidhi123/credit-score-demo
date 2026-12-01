import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "@/lib/guides";

/**
 * SSG with dynamic params: every guide is known at build time, so
 * generateStaticParams prerenders one HTML file per slug. Unknown slugs 404.
 */
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/learn/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: getGuide(slug)?.title ?? "Guide" };
}

export default async function GuidePage({ params }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex gap-2 text-slate-600">
          <li>
            <Link href="/learn" className="text-indigo-800 underline">
              Learn
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li aria-current="page">{guide.title}</li>
        </ol>
      </nav>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">{guide.title}</h1>
      <p className="mt-2 font-medium text-indigo-800">
        About {guide.weight} of your score
      </p>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-800">
        {guide.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <Link
        href="/check"
        className="mt-10 inline-block rounded-lg bg-indigo-800 px-5 py-3 font-semibold text-white hover:bg-indigo-900"
      >
        Estimate your score
      </Link>
    </article>
  );
}
