import type { MetadataRoute } from "next";

import { site } from "@/content/site";

/**
 * While site.isLaunched is false this blocks every crawler outright.
 *
 * Placeholder contact details getting into a search index is a genuinely
 * annoying problem to undo — a stale phone number can sit in results for months
 * after the page it came from was corrected. Blocking now is far cheaper than
 * requesting removals later.
 */
export default function robots(): MetadataRoute.Robots {
  if (!site.isLaunched) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
