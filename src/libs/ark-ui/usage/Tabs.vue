<script setup lang="ts">
import { Tabs } from "@ark-ui/vue/tabs";
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <Tabs.Root v-model="view">
    <Tabs.List class="list">
      <Tabs.Trigger class="tab" value="table">Table</Tabs.Trigger>
      <Tabs.Trigger class="tab" value="board">Board</Tabs.Trigger>
      <Tabs.Trigger class="tab" value="calendar">Calendar</Tabs.Trigger>
    </Tabs.List>
  </Tabs.Root>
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
