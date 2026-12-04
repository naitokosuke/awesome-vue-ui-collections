<script setup lang="ts">
import { Tabs, TabsList, TabsTab } from "@ui-sdk/vue/tabs";
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <Tabs v-model:value="view">
    <TabsList class="list">
      <TabsTab class="tab" value="table">Table</TabsTab>
      <TabsTab class="tab" value="board">Board</TabsTab>
      <TabsTab class="tab" value="calendar">Calendar</TabsTab>
    </TabsList>
  </Tabs>
  <p>Showing the {{ view }} view</p>
</template>

<style scoped>
.list {
  display: flex;
  gap: var(--space);
  border-block-end: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
}

.tab {
  padding: var(--space) calc(var(--space) * 1.5);
  border: 0;
  border-block-end: 2px solid transparent;
  margin-block-end: -1px;
  background: none;
  color: color-mix(in oklab, CanvasText 65%, transparent);
  font: inherit;
  cursor: pointer;
}

.tab[data-selected] {
  border-block-end-color: var(--accent);
  color: CanvasText;
}
</style>
