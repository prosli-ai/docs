"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { flatNav } from "@/lib/navigation";

/** Bottom-of-page "Previous / Next" navigation, ordered by the sidebar. */
export default function PageNav() {
  const pathname = usePathname();
  // The home page ("/") sits just before the first sidebar page, so it gets a Next
  // (to Introduction) and no Previous. Any page not in the nav renders nothing.
  const isHome = pathname === "/";
  const index = isHome ? -1 : flatNav.findIndex((item) => item.href === pathname);
  if (!isHome && index === -1) return null;

  const prev = index > 0 ? flatNav[index - 1] : null;
  const next = index + 1 < flatNav.length ? flatNav[index + 1] : null;
  if (!prev && !next) return null;

  const card =
    "group flex flex-col gap-1 rounded-xl border border-neutral-200 p-4 transition-colors hover:border-neutral-300 hover:bg-neutral-50 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/5";
  const label = "text-xs font-medium text-neutral-400 dark:text-white/40";
  const title = "text-sm font-semibold text-neutral-900 dark:text-white";

  return (
    <nav className="mt-14 grid grid-cols-1 gap-4 border-t border-neutral-200 pt-8 sm:grid-cols-2 dark:border-white/10" aria-label="Pagination">
      {prev ? (
        <Link href={prev.href} className={card}>
          <span className={label}>Previous</span>
          <span className={title}>
            <span className="text-neutral-400 transition-transform group-hover:-translate-x-0.5 dark:text-white/40">&larr;</span> {prev.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.href} className={`${card} sm:items-end sm:text-right`}>
          <span className={label}>Next</span>
          <span className={title}>
            {next.title} <span className="text-neutral-400 transition-transform group-hover:translate-x-0.5 dark:text-white/40">&rarr;</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
