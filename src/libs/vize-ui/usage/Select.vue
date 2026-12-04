<script setup lang="ts">
import { NativeSelect } from "@vizejs/ui/native-select";
import { ref } from "vue";

const status = ref("todo");
const options = [
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
];
</script>

<template>
  <NativeSelect v-model="status" aria-label="Status" class="field" :options />
  <p>Status: {{ status }}</p>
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
