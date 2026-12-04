<script setup lang="ts">
import { Button } from "@ui-sdk/vue/button";
import { Progress, ProgressIndicator, ProgressTrack } from "@ui-sdk/vue/progress";
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <Progress :value="(done / total) * 100" aria-label="Tasks done">
    <ProgressTrack class="track">
      <ProgressIndicator class="indicator" />
    </ProgressTrack>
  </Progress>
  <div class="row">
    <Button class="button" :disabled="done === 0" @click="done--">Undo</Button>
    <Button class="button primary" :disabled="done === total" @click="done++">Complete one</Button>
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

.button {
  padding: var(--space) calc(var(--space) * 2);
  border: 1px solid color-mix(in oklab, CanvasText 20%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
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
