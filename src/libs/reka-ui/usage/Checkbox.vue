<script setup lang="ts">
import { CheckboxIndicator, CheckboxRoot } from "reka-ui";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <label class="label">
    <CheckboxRoot v-model="done" class="box">
      <CheckboxIndicator>✓</CheckboxIndicator>
    </CheckboxRoot>
    Write the docs
  </label>
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>

<style scoped>
.label {
  display: inline-flex;
  align-items: center;
  gap: var(--space);
  cursor: pointer;
}

.label :deep(.box) {
  display: inline-grid;
  place-items: center;
  inline-size: 1.125rem;
  block-size: 1.125rem;
  padding: 0;
  border: 1px solid color-mix(in oklab, CanvasText 35%, transparent);
  border-radius: min(var(--radius), 4px);
  background: Canvas;
  color: var(--accent-text);
  font: inherit;
  cursor: pointer;
}

.label :deep(.box:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.label :deep(.box[data-state="checked"]) {
  border-color: var(--accent);
  background: var(--accent);
}
</style>
