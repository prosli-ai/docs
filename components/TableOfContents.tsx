"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string; level: number };

/**
 * Sticky "On this page" nav. Reads the article's h2/h3 after render, assigns ids to any
 * heading missing one (so anchor links work even without build-time slugs), and
 * highlights the section currently in view via IntersectionObserver.
 */
export default function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("article h2, article h3"));
    const hs = nodes.map((n) => {
      if (!n.id) {
        n.id = (n.textContent ?? "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      }
      return { id: n.id, text: n.textContent ?? "", level: Number(n.tagName[1]) };
    });
    // Deferred a frame so the state update never runs synchronously in the effect body.
    const raf = requestAnimationFrame(() => setHeadings(hs));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "0% 0% -80% 0%", threshold: 1 },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  if (headings.length === 0) return <div className="hidden w-56 shrink-0 xl:block" aria-hidden />;

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-56 shrink-0 overflow-y-auto px-4 py-10 xl:block">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-white/40">On this page</p>
      <ul className="border-l border-neutral-200 dark:border-white/10">
        {headings.map((h) => (
          <li key={h.id} style={{ paddingLeft: h.level === 3 ? 12 : 0 }}>
            <a
              href={`#${h.id}`}
              className={`-ml-px block border-l py-1 pl-4 text-sm transition-colors ${
                active === h.id
                  ? "border-emerald-600 font-medium text-emerald-700 dark:border-emerald-400 dark:text-emerald-400"
                  : "border-transparent text-neutral-500 hover:text-neutral-900 dark:text-white/45 dark:hover:text-white"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
