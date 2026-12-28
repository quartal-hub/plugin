import { createPluginClient } from "@quartal/plugin-core";

/**
 * The path the plugin is served under: empty at the root of its host, `/operator` when a host
 * serves this plugin beside another one at `/operator/`. The docs page is the plugin's index page,
 * so its own path names it.
 */
export const servicePath = window.location.pathname.replace(/\/(index\.html)?$/, "");

/** Configured client for the plugin API (respects Vite proxy / env in dev). */
export const pluginClient = createPluginClient({
  baseUrl: (import.meta.env.VITE_HUB_API_URL || servicePath).replace(/\/$/, ""),
});
