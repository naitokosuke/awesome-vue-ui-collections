<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ui-sdk/vue/select";
import { ref } from "vue";

const status = ref("todo");
const options = [
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
];
</script>

<template>
  <Select v-model:value="status" :items="options">
    <SelectTrigger aria-label="Status" class="field">
      <SelectValue />
      <span aria-hidden="true">▾</span>
    </SelectTrigger>
    <SelectContent>
      <template #render="{ props }">
        <div v-bind="props" class="popup">
          <SelectItem v-for="option in options" :key="option.value" class="option" :value="option.value">
            {{ option.label }}
          </SelectItem>
        </div>
      </template>
    </SelectContent>
  </Select>
  <p>Status: {{ status }}</p>
</template>

<style scoped>
.field {
  box-sizing: border-box;
  display: inline-flex;
  justify-content: space-between;
  gap: var(--space);
  min-inline-size: 14rem;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 1px solid color-mix(in oklab, CanvasText 25%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
  cursor: pointer;
}

.field:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

.popup {
  min-inline-size: var(--anchor-width);
  padding: calc(var(--space) / 2);
  border: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
}

.option {
  padding: calc(var(--space) / 2) var(--space);
  border-radius: calc(var(--radius) / 2);
  cursor: pointer;
}

.option[data-highlighted] {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

.option[data-selected] {
  color: var(--accent);
  font-weight: 600;
}
</style>
