<script setup lang="ts">
import { DateField, formatIsoDate, type PlainDate } from "@vizejs/ui/date-field";
import { ref } from "vue";

const due = ref<PlainDate | null>(null);
</script>

<template>
  <DateField v-model="due" aria-label="Due date" class="field" />
  <p>Due: {{ due ? formatIsoDate(due) : "none" }}</p>
</template>

<style scoped>
.field {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  min-inline-size: 14rem;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 1px solid color-mix(in oklab, CanvasText 25%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
}

.field:focus-within {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

.field :deep([data-vize-ui="date-field-segment"]) {
  padding-inline: 2px;
  border-radius: calc(var(--radius) / 2);
  outline: none;
}

.field :deep([data-vize-ui="date-field-segment"]:focus) {
  background: var(--accent);
  color: var(--accent-text);
}
</style>
