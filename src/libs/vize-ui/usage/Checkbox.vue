<script setup lang="ts">
import { Checkbox } from "@vizejs/ui/checkbox";
import { ref, useId } from "vue";

const done = ref(false);
const id = useId();
</script>

<template>
  <label class="label" :for="id">
    <Checkbox :id v-model="done" class="box" />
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

.box {
  appearance: none;
  display: inline-grid;
  place-items: center;
  inline-size: 1.125rem;
  block-size: 1.125rem;
  margin: 0;
  border: 1px solid color-mix(in oklab, CanvasText 35%, transparent);
  border-radius: min(var(--radius), 4px);
  background: Canvas;
  color: var(--accent-text);
  font-size: 0.75rem;
  cursor: pointer;
}

.box:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.box[data-state="checked"] {
  border-color: var(--accent);
  background: var(--accent);
}

.box[data-state="checked"]::before {
  content: "✓";
}
</style>
