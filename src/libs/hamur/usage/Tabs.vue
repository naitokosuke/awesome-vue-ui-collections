<script setup lang="ts">
import { Tabs } from "@hamur/ui-vue/tabs";
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <Tabs.Root v-model:value="view">
    <Tabs.List class="list">
      <Tabs.Tab class="tab" value="table">Table</Tabs.Tab>
      <Tabs.Tab class="tab" value="board">Board</Tabs.Tab>
      <Tabs.Tab class="tab" value="calendar">Calendar</Tabs.Tab>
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

.tab[data-active] {
  border-block-end-color: var(--accent);
  color: CanvasText;
}
</style>
