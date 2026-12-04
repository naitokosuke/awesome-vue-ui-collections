<script setup lang="ts">
import { Checkbox } from "@ark-ui/vue/checkbox";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <Checkbox.Root v-model:checked="done" class="label">
    <Checkbox.Control class="box">
      <Checkbox.Indicator>✓</Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Label>Write the docs</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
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
  display: inline-grid;
  place-items: center;
  inline-size: 1.125rem;
  block-size: 1.125rem;
  border: 1px solid color-mix(in oklab, CanvasText 35%, transparent);
  border-radius: min(var(--radius), 4px);
  background: Canvas;
  color: var(--accent-text);
}

.box[data-focus-visible] {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.box[data-state="checked"] {
  border-color: var(--accent);
  background: var(--accent);
}
</style>
