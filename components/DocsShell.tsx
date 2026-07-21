import type { ReactNode } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import TableOfContents from "./TableOfContents";
import PageNav from "./PageNav";

/** The three-column docs frame: header, sticky left nav, readable prose, right TOC. */
export default function DocsShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
      <Header />
      <div className="mx-auto flex w-full max-w-[90rem] items-start">
        <Sidebar />
        <main className="min-w-0 flex-1 px-6 py-10 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <article
              className="prose prose-neutral max-w-none dark:prose-invert
                         prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:tracking-tight
                         prose-a:font-medium prose-a:text-emerald-700 prose-a:no-underline hover:prose-a:underline
                         prose-code:rounded prose-code:bg-neutral-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal
                         prose-code:before:content-none prose-code:after:content-none
                         prose-pre:rounded-xl prose-pre:border prose-pre:border-neutral-200 prose-pre:bg-neutral-50 prose-pre:text-neutral-800
                         dark:prose-a:text-emerald-400 dark:prose-code:bg-white/10 dark:prose-pre:border-white/10 dark:prose-pre:bg-white/[0.03] dark:prose-pre:text-neutral-100"
            >
              {children}
            </article>
            <PageNav />
          </div>
        </main>
        <TableOfContents />
      </div>
    </div>
  );
}
