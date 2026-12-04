<script setup lang="ts">
import { Input } from "@vuetify/v0";
import { ref } from "vue";

const due = ref("");
</script>

<template>
  <Input.Root v-model="due" label="Due date" type="date">
    <Input.Control class="field" />
  </Input.Root>
  <p>Due: {{ due || "none" }}</p>
</template>

<style scoped>
.field {
  box-sizing: border-box;
  min-inline-size: 14rem;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 1px solid color-mix(in oklab, CanvasText 25%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
}

.field:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}
</style>
