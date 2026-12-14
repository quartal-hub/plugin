<script setup lang="ts">
import { computed } from "vue";
import type { PluginInfo } from "@quartal/plugin-core";

const props = defineProps<{
  /** The plugin info */
  plugin?: PluginInfo;
}>();

/** The plugin's first icon (`qrtl.config` `style.icons`), shown before its title. */
const iconUrl = computed(() => props.plugin?.style?.icons?.[0]?.src ?? "");
</script>

<template>
  <router-link class="q-plugin-brand" to="/">
    <img v-if="iconUrl" :src="iconUrl" class="q-plugin-brand__icon" alt="" />
    <span class="q-plugin-brand__title text-truncate">{{ plugin?.title ?? plugin?.name ?? "Unknown Plugin" }}</span>
  </router-link>
</template>
