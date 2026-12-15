<script setup lang="ts">
import { QLeftNavi, useSitemap, type SitemapNode } from "@quartal/ui-core";

const props = defineProps<{
  /** The site's sitemap (src/lib/sitemap.ts). */
  nodes: SitemapNode[];
  /** Path of the page being shown: selects its node and opens its section. */
  currentPath: string;
}>();

const sitemap = useSitemap();
sitemap.setSitemap(props.nodes);
sitemap.setCurrentUrl(props.currentPath);
</script>

<template>
  <QLeftNavi type="list-2-level" class="q-site-sidebar" />
</template>
