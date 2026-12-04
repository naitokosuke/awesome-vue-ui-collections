<script setup lang="ts">
import { TabsList, TabsRoot, TabsTrigger } from "reka-ui";
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <TabsRoot v-model="view">
    <TabsList class="list">
      <TabsTrigger class="tab" value="table">Table</TabsTrigger>
      <TabsTrigger class="tab" value="board">Board</TabsTrigger>
      <TabsTrigger class="tab" value="calendar">Calendar</TabsTrigger>
    </TabsList>
  </TabsRoot>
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

.tab[data-state="active"] {
  border-block-end-color: var(--accent);
  color: CanvasText;
}
</style>
