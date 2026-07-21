export type NavItem = { title: string; href: string };
export type NavGroup = { title: string; items: NavItem[] };

// Single source of truth for the sidebar. Add a page by adding its .mdx file under
// app/<path>/page.mdx and a matching entry here.
export const navigation: NavGroup[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/getting-started/introduction" },
      { title: "Why Prosli", href: "/getting-started/why-prosli" },
      { title: "Quickstart", href: "/getting-started/quickstart" },
      { title: "How Prosli works", href: "/getting-started/how-prosli-works" },
    ],
  },
  {
    title: "Concepts",
    items: [
      { title: "Company DNA", href: "/concepts/company-dna" },
      { title: "Competency interviews", href: "/concepts/competency-interviews" },
      { title: "Evidence & verification", href: "/concepts/evidence-and-verification" },
      { title: "Under the hood", href: "/concepts/under-the-hood" },
      { title: "Prosli Intelligence", href: "/concepts/prosli-intelligence" },
      { title: "Recommendations", href: "/concepts/recommendations" },
    ],
  },
  {
    title: "Use Cases",
    items: [
      { title: "AI-Led Interviews", href: "/use-cases/ai-led-interviews" },
      { title: "Resume Screening", href: "/use-cases/resume-screening" },
      { title: "Skill Scoring", href: "/use-cases/skill-scoring" },
    ],
  },
  {
    title: "Workflows",
    items: [
      { title: "Scheduling interviews", href: "/workflows/scheduling-interviews" },
      { title: "Offers & e-signature", href: "/workflows/offers-and-signing" },
    ],
  },
  {
    title: "API Reference",
    items: [
      { title: "Overview", href: "/api-reference/overview" },
      { title: "Authentication", href: "/api-reference/authentication" },
      { title: "Webhooks", href: "/api-reference/webhooks" },
      { title: "Organizations", href: "/api-reference/organizations" },
    ],
  },
  {
    title: "Community",
    items: [
      { title: "Roadmap", href: "/community/roadmap" },
      { title: "Contributing", href: "/community/contributing" },
    ],
  },
  {
    title: "Ready to hire?",
    items: [{ title: "Get started for free", href: "/get-started" }],
  },
];

// A flat, ordered list of every page — powers the bottom "Previous / Next" navigation.
export const flatNav: NavItem[] = navigation.flatMap((group) => group.items);
