<script setup lang="ts">
import {
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
  type DatePickerValue,
} from "@ui-sdk/vue/date-picker";
import { ref } from "vue";

const due = ref<DatePickerValue>(null);
</script>

<template>
  <DatePicker v-model:value="due">
    <div class="row">
      <DatePickerInput aria-label="Due date" class="field" />
      <DatePickerTrigger class="button">Choose date</DatePickerTrigger>
    </div>
    <DatePickerContent>
      <template #render="{ props, children }">
        <div v-bind="props" class="popup">
          <component :is="children" />
        </div>
      </template>
    </DatePickerContent>
  </DatePicker>
  <p>Due: {{ due || "none" }}</p>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space);
}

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

.popup {
  padding: calc(var(--space) / 2);
  border: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
}

.popup :deep(div:has(> [data-slot="calendar-heading"])) {
  display: flex;
  align-items: center;
}

.popup :deep([data-slot="calendar-heading"]) {
  flex: 1;
  margin: 0;
  font-size: 1em;
  text-align: center;
}

.popup :deep(:is(th, td)) {
  text-align: center;
}

.popup :deep(th) {
  font-weight: normal;
  opacity: 0.6;
}

.popup :deep(button) {
  padding: calc(var(--space) / 2) var(--space);
  border: 0;
  border-radius: calc(var(--radius) / 2);
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.popup :deep(button:hover) {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

.popup :deep([data-today]) {
  font-weight: 600;
}

.popup :deep([data-outside]) {
  opacity: 0.5;
}

.popup :deep([data-selected]) {
  background: var(--accent);
  color: var(--accent-text);
}
</style>
