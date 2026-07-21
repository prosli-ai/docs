import type { MDXComponents } from "mdx/types";
import Callout from "@/components/Callout";

/**
 * Required by @next/mdx in the App Router. Maps MDX elements to React components and
 * exposes shared components (like <Callout>) for use inside .mdx files. Everything not
 * overridden here falls through to the default element, styled by the `prose` wrapper.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Callout,
    ...components,
  };
}
