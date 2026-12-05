<script setup lang="ts">
import { Button } from "@vizejs/ui/button";
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <div class="row">
    <Button class="button primary" @press="count++">Click</Button>
    <Button class="button">Cancel</Button>
    <Button class="button ghost">Skip</Button>
    <Button class="button danger">Delete</Button>
    <Button class="button" disabled>Disabled</Button>
  </div>
  <p>Clicked {{ count }} times</p>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space);
}

.button {
  min-block-size: auto;
  padding: var(--space) calc(var(--space) * 2);
  border: 1px solid color-mix(in oklab, CanvasText 20%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: none;
  font: inherit;
  translate: none;
  scale: none;
  cursor: pointer;
}

.button:hover {
  background: color-mix(in oklab, CanvasText 6%, Canvas);
}

.button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--accent-text);
}

.primary:hover {
  background: color-mix(in oklab, var(--accent) 85%, CanvasText);
}

.ghost {
  border-color: transparent;
  background: transparent;
}

.danger {
  color: light-dark(#b91c1c, #f87171);
}
</style>
