<script setup lang="ts">
import { Checkbox } from "@vuetify/v0";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <label class="label">
    <Checkbox.Root v-model="done" class="box">
      <Checkbox.Indicator>✓</Checkbox.Indicator>
    </Checkbox.Root>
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
}

.label :deep(.box[data-state="checked"]) {
  border-color: var(--accent);
  background: var(--accent);
}
</style>
