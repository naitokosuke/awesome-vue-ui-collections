<script setup lang="ts">
import { Button } from "@vuetify/v0";
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <div class="row">
    <Button.Root class="button primary" @click="count++">Click</Button.Root>
    <Button.Root class="button">Cancel</Button.Root>
    <Button.Root class="button ghost">Skip</Button.Root>
    <Button.Root class="button danger">Delete</Button.Root>
    <Button.Root class="button" disabled>Disabled</Button.Root>
  </div>
  <p>Clicked {{ count }} times</p>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space);
}

.row :deep(.button) {
  padding: var(--space) calc(var(--space) * 2);
  border: 1px solid color-mix(in oklab, CanvasText 20%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
  cursor: pointer;
}

.row :deep(.button:hover) {
  background: color-mix(in oklab, CanvasText 6%, Canvas);
}

.row :deep(.button:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.row :deep(.button:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

.row :deep(.primary) {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--accent-text);
}

.row :deep(.primary:hover) {
  background: color-mix(in oklab, var(--accent) 85%, CanvasText);
}

.row :deep(.ghost) {
  border-color: transparent;
  background: transparent;
}

.row :deep(.danger) {
  color: light-dark(#b91c1c, #f87171);
}
</style>
