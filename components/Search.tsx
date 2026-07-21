"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Doc = { title: string; href: string; text: string };

/** Header search: a ⌘K modal that filters a static index built from the MDX pages. */
export default function Search() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [docs, setDocs] = useState<Doc[]>([]);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  // ⌘K / Ctrl+K toggles, Esc closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Load the index the first time the modal opens, then focus the input.
  useEffect(() => {
    if (!open) return;
    if (docs.length === 0) {
      fetch("/search-index.json").then((r) => r.json()).then(setDocs).catch(() => {});
    }
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(t);
  }, [open, docs.length]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return docs
      .map((d) => {
        let score = 0;
        if (d.title.toLowerCase().includes(term)) score += 10;
        if (d.text.toLowerCase().includes(term)) score += 1;
        return { d, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((x) => x.d);
  }, [q, docs]);

  function go(href: string) {
    setOpen(false);
    setQ("");
    router.push(href);
  }

  function snippet(text: string) {
    const term = q.trim().toLowerCase();
    const i = text.toLowerCase().indexOf(term);
    if (i < 0) return text.slice(0, 100);
    const start = Math.max(0, i - 30);
    return (start > 0 ? "… " : "") + text.slice(start, start + 110);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="ml-4 hidden h-9 w-full max-w-xs items-center gap-2 rounded-lg border border-neutral-200 px-3 text-sm text-neutral-400 transition-colors hover:border-neutral-300 md:flex dark:border-white/10 dark:hover:border-white/20"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search docs
        <kbd className="ml-auto rounded border border-neutral-200 px-1.5 text-[11px] dark:border-white/15">⌘K</kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-24" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" aria-hidden />
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl dark:border-white/10 dark:bg-neutral-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-neutral-200 px-4 dark:border-white/10">
              <svg className="h-4 w-4 shrink-0 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search the docs…"
                className="w-full bg-transparent py-3.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white"
              />
              <kbd className="shrink-0 rounded border border-neutral-200 px-1.5 text-[11px] text-neutral-400 dark:border-white/15">Esc</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {results.map((d) => (
                <li key={d.href}>
                  <button
                    type="button"
                    onClick={() => go(d.href)}
                    className="w-full rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-neutral-100 dark:hover:bg-white/5"
                  >
                    <p className="text-sm font-medium text-neutral-900 dark:text-white">{d.title}</p>
                    <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-white/50">{snippet(d.text)}</p>
                  </button>
                </li>
              ))}
              {q.trim() && results.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-neutral-400 dark:text-white/40">No results for &ldquo;{q}&rdquo;</li>
              )}
              {!q.trim() && (
                <li className="px-3 py-6 text-center text-sm text-neutral-400 dark:text-white/40">Type to search the documentation.</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
