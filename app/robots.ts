import type { MetadataRoute } from "next";

// Required for metadata routes under `output: "export"`.
export const dynamic = "force-static";

const SITE = "https://docs.prosliai.xyz";

// Docs are fully public and meant to be indexed — by search AND AI engines. We name
// the AI crawlers explicitly (they're covered by "*" too) as a clear signal the
// content may be used to answer questions about Prosli.
const AI_AGENTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "anthropic-ai", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_AGENTS, allow: "/" },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
