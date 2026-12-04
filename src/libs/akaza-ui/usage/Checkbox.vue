<script setup lang="ts">
import { Checkbox } from "akaza-ui";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <Checkbox v-model="done" class="label" label="Write the docs" :ui="{ root: 'box' }">
    <template #indicator>✓</template>
  </Checkbox>
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>

<style scoped>
.label {
  display: inline-flex;
  align-items: center;
  gap: var(--space);
  cursor: pointer;
}

:deep(.box) {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  inline-size: 1.125rem;
  block-size: 1.125rem;
  padding: 0;
  border: 1px solid color-mix(in oklab, CanvasText 35%, transparent);
  border-radius: min(var(--radius), 4px);
  background: Canvas;
  color: var(--accent-text);
  font-size: 0.75rem;
  cursor: pointer;
}

:deep(.box:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

:deep(.box[data-akaza-state="checked"]) {
  border-color: var(--accent);
  background: var(--accent);
}
</style>
