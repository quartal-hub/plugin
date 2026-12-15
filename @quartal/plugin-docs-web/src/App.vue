<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import type { PluginInfo } from "@quartal/plugin-core";
import { PluginLeftNavi } from "@quartal/ui-plugin";
import { pluginClient } from "./lib/pluginClient.ts";
import DocsAccount from "./components/DocsAccount.vue";
import PluginBrand from "./components/PluginBrand.vue";
import { useDocsAuth } from "./lib/docsAuth.ts";

const plugin = ref<PluginInfo | undefined>(undefined);
const loadError = ref("");
const route = useRoute();
const auth = useDocsAuth();

/**
 * From `lg` up the navigation is a sticky sidebar beside the page. Below `lg` it is a Bootstrap
 * offcanvas drawer (`offcanvas-lg`) opened from the slim top bar; this flag opens it.
 */
const naviOpen = ref(false);

watch(
  () => route.fullPath,
  () => {
    naviOpen.value = false;
  },
);

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") naviOpen.value = false;
}

onMounted(async () => {
  document.addEventListener("keydown", onKeydown);
  try {
    plugin.value = await pluginClient.getPlugin();
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : String(e);
  }
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div class="plugin-docs-app">
    <aside
      id="plugin-docs-navi"
      class="plugin-docs-sidebar offcanvas-lg offcanvas-start"
      :class="{ show: naviOpen }"
      tabindex="-1"
      aria-label="Plugin documentation"
    >
      <div class="offcanvas-header plugin-docs-sidebar__header">
        <PluginBrand :plugin="plugin" />
        <button type="button" class="btn-close d-lg-none" aria-label="Close" @click="naviOpen = false"></button>
      </div>
      <div class="offcanvas-body plugin-docs-sidebar__body">
        <PluginLeftNavi v-if="plugin" :plugin="plugin" />
        <DocsAccount class="plugin-docs-sidebar__footer" />
      </div>
    </aside>
    <div v-if="naviOpen" class="offcanvas-backdrop fade show d-lg-none" @click="naviOpen = false"></div>

    <div class="plugin-docs-main">
      <header class="plugin-docs-topbar d-lg-none">
        <PluginBrand :plugin="plugin" />
        <button
          class="navbar-toggler"
          type="button"
          aria-controls="plugin-docs-navi"
          :aria-expanded="naviOpen"
          aria-label="Toggle navigation"
          @click="naviOpen = !naviOpen"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
      </header>
      <main class="plugin-docs-content">
        <div v-if="auth.authError.value" class="q-plugin-login-error alert alert-danger alert-dismissible" role="alert">
          <strong>Login failed:</strong> {{ auth.authError.value }}
          <button type="button" class="btn-close" aria-label="Close" @click="auth.authError.value = null"></button>
        </div>
        <div v-if="loadError" class="alert alert-danger" role="alert">
          Cannot reach hub API at <code>/package.json</code>: {{ loadError }}.
          Start a plugin with <code>pnpm dev</code> (port 4321), then run the docs UI dev server.
        </div>
        <router-view :plugin="plugin" />
      </main>
    </div>
  </div>
</template>
<style>
pre code {
  background-color: initial;
}

/* The shell: a sticky sidebar (plugin brand, navigation, sign-in) beside the page from lg up; below
   lg a slim top bar with the brand and a toggler that opens the sidebar as a drawer. */
.plugin-docs-app {
  display: flex;
  min-height: 100vh;
}
.plugin-docs-main {
  flex: 1 1 auto;
  min-width: 0;
}
.plugin-docs-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 64px;
  padding: 0 1rem;
  border-bottom: 1px solid var(--bs-border-color);
}
.plugin-docs-sidebar {
  --bs-offcanvas-width: 300px;
  background: var(--bs-body-bg);
}
.plugin-docs-sidebar .plugin-docs-sidebar__header {
  padding: 1.25rem 1.5rem;
}
/* The offcanvas-lg classes reset the body from lg up; the sidebar keeps its own spacing. */
.plugin-docs-sidebar .plugin-docs-sidebar__body {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 0.5rem 1.5rem 1.5rem;
}
.plugin-docs-sidebar__footer {
  margin-top: auto;
}
@media (min-width: 992px) {
  .plugin-docs-sidebar {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    flex: 0 0 300px;
    width: 300px;
    height: 100vh;
    overflow-y: auto;
    border-right: 1px solid var(--bs-border-color);
  }
  .plugin-docs-sidebar .offcanvas-header {
    display: flex;
  }
}
.plugin-docs-content {
  max-width: 72rem;
  padding: 2rem 1rem 3rem;
}
@media (min-width: 992px) {
  .plugin-docs-content {
    padding: 2.5rem 3rem 4rem;
  }
}

.q-plugin-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  color: var(--bs-emphasis-color);
  font-size: 1.25rem;
  font-weight: 700;
  text-decoration: none;
}
/* A long plugin title wraps to a second line and is cut after it. */
.q-plugin-brand__title {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.q-plugin-brand__icon {
  flex: none;
  width: 40px;
  height: 40px;
  object-fit: contain;
}
</style>
