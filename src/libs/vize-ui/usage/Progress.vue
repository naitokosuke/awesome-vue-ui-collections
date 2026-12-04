<script setup lang="ts">
import { Button } from "@vizejs/ui/button";
import { ProgressBar } from "@vizejs/ui/progress-bar";
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <ProgressBar aria-label="Tasks done" class="track" :max="total" :value="done" />
  <div class="row">
    <Button class="button" :disabled="done === 0" @press="done--">Undo</Button>
    <Button class="button primary" :disabled="done === total" @press="done++">Complete one</Button>
    <span>{{ done }} of {{ total }} done</span>
  </div>
</template>

<style scoped>
.track {
  display: block;
  overflow: hidden;
  inline-size: 16rem;
  block-size: 8px;
  border-radius: var(--radius);
  background: color-mix(in oklab, CanvasText 12%, transparent);
}

.track :deep([data-vize-ui="progress-bar-track"]) {
  display: block;
  block-size: 100%;
}

.track :deep([data-vize-ui="progress-bar-indicator"]) {
  display: block;
  inline-size: var(--vize-ui-progress-bar-percent);
  block-size: 100%;
  background: var(--accent);
  transition: inline-size 0.2s;
}

.row {
  display: flex;
  align-items: center;
  gap: var(--space);
  margin-block-start: calc(var(--space) * 1.5);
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
</style>
