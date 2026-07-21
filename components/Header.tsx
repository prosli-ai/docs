import Link from "next/link";
import type { ReactNode, SVGProps } from "react";

/** Sticky global header: brand, a search placeholder (⌘K), and social links. */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-neutral-950/80">
      <div className="mx-auto flex h-16 w-full max-w-[90rem] items-center gap-4 px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Prosli AI" width={28} height={28} className="h-7 w-7 rounded-lg object-contain" />
          <span>Prosli AI <span className="text-neutral-400 dark:text-white/40">docs</span></span>
        </Link>

        {/* Search placeholder — wire to Pagefind (static) or Algolia DocSearch later. */}
        <button
          type="button"
          className="ml-4 hidden h-9 w-full max-w-xs items-center gap-2 rounded-lg border border-neutral-200 px-3 text-sm text-neutral-400 transition-colors hover:border-neutral-300 md:flex dark:border-white/10 dark:hover:border-white/20"
        >
          <SearchIcon className="h-4 w-4" />
          Search docs
          <kbd className="ml-auto rounded border border-neutral-200 px-1.5 text-[11px] dark:border-white/15">⌘K</kbd>
        </button>

        <nav className="ml-auto flex items-center gap-1">
          <IconLink href="https://github.com/prosli-ai" label="GitHub"><GitHubIcon /></IconLink>
          <IconLink href="https://x.com/prosliai" label="X"><XIcon /></IconLink>
          <IconLink href="https://www.linkedin.com/company/prosliai" label="LinkedIn"><LinkedInIcon /></IconLink>
        </nav>
      </div>
    </header>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white"
    >
      {children}
    </a>
  );
}

function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
function GitHubIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.9 2H22l-7.5 8.6L23 22h-6.8l-5.3-7-6.1 7H1.7l8-9.2L1 2h7l4.8 6.4L18.9 2Z" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 22 10.5 22 14v7h-4v-6.2c0-1.48-.03-3.4-2.07-3.4-2.07 0-2.39 1.62-2.39 3.29V21H9V9Z" />
    </svg>
  );
}
