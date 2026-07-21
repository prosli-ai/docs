import type { ReactNode } from "react";

type Variant = "note" | "tip" | "warning";

const styles: Record<Variant, string> = {
  note: "border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/70",
  tip: "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200",
  warning: "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200",
};

/** A callout box used inside MDX (<Callout type="tip">…</Callout>). */
export default function Callout({ type = "note", children }: { type?: Variant; children: ReactNode }) {
  return <div className={`not-prose my-5 rounded-xl border px-4 py-3 text-sm leading-relaxed ${styles[type]}`}>{children}</div>;
}
