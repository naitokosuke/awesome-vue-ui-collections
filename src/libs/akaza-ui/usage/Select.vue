<script setup lang="ts">
import { Select } from "akaza-ui";
import { ref } from "vue";

const status = ref("todo");
const options = [
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
];
</script>

<template>
  <Select
    v-model="status"
    aria-label="Status"
    :options
    :ui="{ trigger: 'field', content: 'popup', option: 'option', indicator: 'mark' }"
  />
  <p>Status: {{ status }}</p>
</template>

<style scoped>
:deep(.field) {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space);
  min-inline-size: 14rem;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 1px solid color-mix(in oklab, CanvasText 25%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
  cursor: pointer;
}

:deep(.field:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

:deep(.popup) {
  box-sizing: border-box;
  padding: calc(var(--space) / 2);
  border: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
}

:deep(.option) {
  display: flex;
  gap: calc(var(--space) / 2);
  padding: calc(var(--space) / 2) var(--space);
  border-radius: calc(var(--radius) / 2);
  cursor: pointer;
}

:deep(.option[data-akaza-highlighted]) {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

:deep(.option[data-akaza-state="checked"]) {
  color: var(--accent);
  font-weight: 600;
}

:deep(.mark) {
  inline-size: 1em;
}
</style>
