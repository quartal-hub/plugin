<script setup lang="ts">
import { onMounted } from "vue";
import { useDocsAuth } from "../lib/docsAuth.ts";

/** Sign-in controls of an authenticated plugin (nothing for an anonymous one), at the foot of the sidebar. */
const auth = useDocsAuth();
onMounted(() => auth.checkAvailable());
</script>

<template>
  <div v-if="auth.authAvailable.value" class="q-plugin-login d-flex flex-wrap align-items-center gap-2">
    <template v-if="auth.token.value">
      <span class="small text-body-secondary text-truncate">{{ auth.userName.value ?? "Signed in" }}</span>
      <button class="btn btn-outline-secondary btn-sm" type="button" @click="auth.logout()">Log out</button>
    </template>
    <button v-else class="btn btn-primary btn-sm" type="button" @click="auth.login()">Log in</button>
  </div>
</template>
