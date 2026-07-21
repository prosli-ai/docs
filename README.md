# Prosli AI Docs

Public documentation for [Prosli AI](https://www.prosliai.xyz) — an AI hiring platform that learns your company, interviews every candidate on the skills your role really needs, verifies that answers are their own, and recommends the people who will thrive.

## Stack

- **Next.js 16** (App Router) with **static export** (`output: "export"`) — every page ships as plain, crawler-friendly HTML.
- **MDX** for content.
- **Tailwind CSS v4** + `@tailwindcss/typography`.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # static site → ./out
```

Deploy `./out` to any static host (Vercel, Cloudflare Pages, Netlify).

## Structure

```
app/
  getting-started/   concepts/   use-cases/   workflows/   api-reference/
  get-started/       # final call-to-action page
components/          # DocsShell, Header, Sidebar, TableOfContents, PageNav, Callout
lib/navigation.ts   # sidebar + prev/next source of truth
```

Add a page by creating `app/<path>/page.mdx` and a matching entry in `lib/navigation.ts`.
