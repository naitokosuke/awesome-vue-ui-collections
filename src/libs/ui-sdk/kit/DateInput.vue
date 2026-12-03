<script setup lang="ts">
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from "@ui-sdk/vue/date-picker";
import { useMountContext } from "../../mount";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
const { overlay } = useMountContext();
</script>

<!-- Values are ISO date strings already ("2026-10-16"), or null for none (a range would be a tuple). -->
<template>
  <DatePicker
    :value="modelValue || null"
    @update:value="emit('update:modelValue', typeof $event === 'string' ? $event : '')"
  >
    <div class="hk-control us-kit-date">
      <DatePickerInput class="us-kit-date-input" :aria-label="ariaLabel" />
      <DatePickerTrigger aria-label="Choose date" class="hk-icon-button">▾</DatePickerTrigger>
    </div>
    <DatePickerContent class="hk-popup us-kit-calendar" :side-offset="4" :container="overlay">
      <div class="us-kit-calendar-header">
        <CalendarPrevious aria-label="Previous month" class="hk-icon-button">‹</CalendarPrevious>
        <CalendarHeading />
        <CalendarNext aria-label="Next month" class="hk-icon-button">›</CalendarNext>
      </div>
      <CalendarGrid>
        <CalendarWeekdays v-slot="{ index }">
          <CalendarWeekday class="us-kit-weekday" :index />
        </CalendarWeekdays>
        <CalendarWeeks v-slot="{ cell }">
          <CalendarDay class="us-kit-day" :value="cell.date" />
        </CalendarWeeks>
      </CalendarGrid>
    </DatePickerContent>
  </DatePicker>
</template>

<!-- The calendar is in the overlay host and the field's parts are the library's own elements. -->
<style>
[data-lib="ui-sdk"] .us-kit-date {
  display: flex;
  align-items: center;
  inline-size: 100%;
  padding-inline-end: 2px;

  &:focus-within {
    outline: 2px solid var(--hl-focus);
    outline-offset: 1px;
  }
}

[data-lib="ui-sdk"] .us-kit-date-input {
  flex: 1;
  min-inline-size: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  outline: none;
}

[data-lib="ui-sdk"] .us-kit-calendar {
  padding: 8px;
}

[data-lib="ui-sdk"] .us-kit-calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-block-end: 4px;
  font-weight: 600;
}

[data-lib="ui-sdk"] .us-kit-weekday {
  color: var(--hl-muted);
  font-size: 12px;
  font-weight: 400;
}

[data-lib="ui-sdk"] .us-kit-day {
  inline-size: 32px;
  block-size: 32px;
  padding: 0;
  border: 0;
  border-radius: var(--hl-radius);
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;

  &:hover {
    background: var(--hl-hover);
  }

  &[data-outside] {
    color: var(--hl-muted);
  }

  &[data-today] {
    font-weight: 600;
  }

  &[data-selected] {
    background: var(--hl-accent);
    color: var(--hl-accent-fg);
  }

  &:focus-visible {
    outline: 2px solid var(--hl-focus);
  }
}
</style>
