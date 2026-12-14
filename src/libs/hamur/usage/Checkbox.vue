<script setup lang="ts">
import { Checkbox } from "@hamur/ui-vue/checkbox";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <label class="label">
    <Checkbox.Root :checked="done" class="box" @checked-change="done = $event">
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
  border: 1px solid color-mix(in oklab, CanvasText 35%, transparent);
  border-radius: min(var(--radius), 4px);
  background: Canvas;
  color: var(--accent-text);
}

.label :deep(.box:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.label :deep(.box[data-checked]) {
  border-color: var(--accent);
  background: var(--accent);
}
</style>
