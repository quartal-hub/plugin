import type { SitemapNode } from "@quartal/ui-core";

import { docSections } from "./docSections.ts";

/**
 * The site's navigation as a `@quartal/ui-core` sitemap: Home, the documentation overview and one
 * node per doc section with the section's pages as children. `QLeftNavi` (SiteSidebar.vue) renders
 * it; the section of the current page is open. A section links to its first page; the `#top`
 * keeps its path distinct from that page's, so only the page is marked as the current one.
 */
export async function siteSitemap(): Promise<SitemapNode[]> {
  const sections = await docSections();
  return [
    { id: "home", title: "Home", path: "/" },
    { id: "docs", title: "Documentation", path: "/docs/" },
    ...sections.map((section) => ({
      id: section.key,
      title: section.title,
      path: `/docs/${section.entries[0].id}/#top`,
      children: section.entries.map((entry) => ({
        id: entry.id,
        title: entry.data.title,
        path: `/docs/${entry.id}/`,
      })),
    })),
  ];
}
