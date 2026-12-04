<script setup lang="ts">
import { Button, Progress } from "@vuetify/v0";
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <Progress.Root :model-value="done" :max="total" aria-label="Tasks done">
    <Progress.Track class="track">
      <Progress.Fill class="indicator" />
    </Progress.Track>
  </Progress.Root>
  <div class="row">
    <Button.Root class="button" :disabled="done === 0" @click="done--">Undo</Button.Root>
    <Button.Root class="button primary" :disabled="done === total" @click="done++">Complete one</Button.Root>
    <span>{{ done }} of {{ total }} done</span>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space);
  margin-block-start: calc(var(--space) * 1.5);
}

.track {
  overflow: hidden;
  inline-size: 16rem;
  block-size: 8px;
  border-radius: var(--radius);
  background: color-mix(in oklab, CanvasText 12%, transparent);
}

.indicator {
  block-size: 100%;
  background: var(--accent);
  transition: inline-size 0.2s;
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
</style>
