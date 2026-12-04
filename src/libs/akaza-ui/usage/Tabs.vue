<script setup lang="ts">
import { Tabs } from "akaza-ui";
import { ref } from "vue";

const view = ref("table");
const tabs = [
  { value: "table", label: "Table" },
  { value: "board", label: "Board" },
  { value: "calendar", label: "Calendar" },
];
</script>

<template>
  <Tabs v-model="view" :items="tabs" :ui="{ list: 'list', tab: 'tab' }" />
  <p>Showing the {{ view }} view</p>
</template>

<style scoped>
:deep(.list) {
  display: flex;
  gap: var(--space);
  border-block-end: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
}

:deep(.tab) {
  margin-block-end: -1px;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 0;
  border-block-end: 2px solid transparent;
  background: none;
  color: color-mix(in oklab, CanvasText 65%, transparent);
  font: inherit;
  cursor: pointer;
}

:deep(.tab[data-akaza-state="active"]) {
  border-block-end-color: var(--accent);
  color: CanvasText;
}
</style>
