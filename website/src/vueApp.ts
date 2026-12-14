import type { App } from "vue";
import { START_LOCATION, createMemoryHistory, createRouter, createWebHistory } from "vue-router";

/**
 * Installs a router in every Vue island: the `@quartal/ui-core` navigation (QLeftNavi) renders
 * RouterLinks. The site is static, multi-page HTML, so the router only resolves links; after the
 * initial navigation every click is a full page load. The current page comes from the sitemap
 * store (SiteSidebar.vue), not from the router.
 */
export default function setup(app: App): void {
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: [{ path: "/:path(.*)*", component: { render: () => null } }],
  });
  if (!import.meta.env.SSR) {
    router.beforeEach((to, from) => {
      if (from === START_LOCATION) return true;
      window.location.assign(to.fullPath);
      return false;
    });
  }
  app.use(router);
}
