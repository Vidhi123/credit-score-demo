"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./nav-items";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`block rounded-md px-3 py-2 text-sm font-medium hover:bg-indigo-800 hover:text-white ${
                active ? "bg-indigo-800 text-white underline underline-offset-4" : "text-indigo-100"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}
