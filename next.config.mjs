import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emit a plain static .html per route — fast, and ideal for search + AI crawlers.
  output: "export",
  // Treat .md/.mdx as routable pages alongside .ts/.tsx.
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Static export can't use the Image Optimization server.
  images: { unoptimized: true },
};

// Plugin-less MDX keeps the build portable across bundlers. To add build-time heading
// slugs + GFM tables later, install `rehype-slug` + `remark-gfm` and pass them here as
// STRING names (Turbopack requires serializable plugin config):
//   options: { remarkPlugins: [["remark-gfm"]], rehypePlugins: [["rehype-slug"]] }
const withMDX = createMDX();

export default withMDX(nextConfig);
