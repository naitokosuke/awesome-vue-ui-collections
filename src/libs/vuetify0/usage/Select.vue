<script setup lang="ts">
import { Select } from "@vuetify/v0";
import { ref } from "vue";

const status = ref("todo");
const options = [
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
];
</script>

<template>
  <Select.Root v-model="status" mandatory>
    <Select.Activator class="field" label="Status">
      <Select.Value v-slot="{ selectedValue }">
        {{ options.find((option) => option.value === selectedValue)?.label }}
      </Select.Value>
      <Select.Cue>▾</Select.Cue>
    </Select.Activator>
    <Select.Content class="popup">
      <Select.Item v-for="option in options" :key="option.value" class="option" :value="option.value">
        {{ option.label }}
      </Select.Item>
    </Select.Content>
  </Select.Root>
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
  min-inline-size: anchor-size(width);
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

.option:is([data-highlighted], :hover) {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

.option[data-selected] {
  color: var(--accent);
  font-weight: 600;
}
</style>
