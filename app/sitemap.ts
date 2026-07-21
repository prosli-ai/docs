import type { MetadataRoute } from "next";
import { navigation } from "@/lib/navigation";

// Required for metadata routes under `output: "export"`.
export const dynamic = "force-static";

const SITE = "https://docs.prosliai.xyz";

// Every doc route, derived from the same navigation source of truth, so a new page in
// navigation.ts + app/ is automatically in the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["/", ...navigation.flatMap((group) => group.items.map((item) => item.href))];
  return paths.map((path) => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
