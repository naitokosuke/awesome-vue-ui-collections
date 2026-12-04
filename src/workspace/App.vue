<script setup lang="ts">
import { RouterView, useRoute } from "vue-router";
import { controls } from "../store";
import TopBar from "../TopBar.vue";

const route = useRoute();
</script>

<template>
  <div class="shell examples" :class="{ 'is-dark': controls.isDark }">
    <!-- Libraries are picked from the examples index (linked in the top bar), not from here. -->
    <TopBar page="examples" />
    <!-- Keyed by path: another library is a new app, mounted from scratch. -->
    <RouterView :key="route.path" />
  </div>
</template>

<style scoped>
.examples {
  min-block-size: 100dvh;
  background: var(--avc-color-bg);
  color: var(--avc-color-text);
  font-family: var(--avc-font-sans);
}
</style>
