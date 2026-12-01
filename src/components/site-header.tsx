import Link from "next/link";
import { Suspense } from "react";
import { NavLinks } from "./nav-links";
import { NAV_ITEMS } from "./nav-items";

/** Static fallback: same links, just without aria-current. */
function StaticNav() {
  return (
    <>
      {NAV_ITEMS.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="block rounded-md px-3 py-2 text-sm font-medium text-indigo-100 hover:bg-indigo-800 hover:text-white"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </>
  );
}

export function SiteHeader() {
  return (
    <header className="bg-indigo-900 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          href="/"
          className="w-fit rounded-md text-lg font-bold tracking-tight"
        >
          ScoreWise
        </Link>
        <nav aria-label="Main">
          <ul className="-mx-3 flex flex-wrap gap-1">
            <Suspense fallback={<StaticNav />}>
              <NavLinks />
            </Suspense>
          </ul>
        </nav>
      </div>
    </header>
  );
}
