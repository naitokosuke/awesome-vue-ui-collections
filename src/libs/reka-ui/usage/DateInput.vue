<script setup lang="ts">
import {
  type DateValue,
  DatePickerCalendar,
  DatePickerCell,
  DatePickerCellTrigger,
  DatePickerContent,
  DatePickerField,
  DatePickerGrid,
  DatePickerGridBody,
  DatePickerGridHead,
  DatePickerGridRow,
  DatePickerHeadCell,
  DatePickerHeader,
  DatePickerHeading,
  DatePickerInput,
  DatePickerNext,
  DatePickerPrev,
  DatePickerRoot,
  DatePickerTrigger,
} from "reka-ui";
import { shallowRef } from "vue";

const due = shallowRef<DateValue>();
</script>

<template>
  <DatePickerRoot v-model="due">
    <DatePickerField v-slot="{ segments }" aria-label="Due date" class="field">
      <DatePickerInput v-for="(item, i) in segments" :key="i" :part="item.part">{{ item.value }}</DatePickerInput>
      <DatePickerTrigger class="trigger">▾</DatePickerTrigger>
    </DatePickerField>
    <DatePickerContent :side-offset="4">
      <DatePickerCalendar v-slot="{ weekDays, grid }" class="popup">
        <DatePickerHeader class="header">
          <DatePickerPrev class="trigger">‹</DatePickerPrev>
          <DatePickerHeading />
          <DatePickerNext class="trigger">›</DatePickerNext>
        </DatePickerHeader>
        <DatePickerGrid v-for="month in grid" :key="month.value.toString()">
          <DatePickerGridHead>
            <DatePickerGridRow>
              <DatePickerHeadCell v-for="day in weekDays" :key="day">{{ day }}</DatePickerHeadCell>
            </DatePickerGridRow>
          </DatePickerGridHead>
          <DatePickerGridBody>
            <DatePickerGridRow v-for="(week, i) in month.rows" :key="i">
              <DatePickerCell v-for="day in week" :key="day.toString()" :date="day">
                <DatePickerCellTrigger :day="day" :month="month.value" class="option" />
              </DatePickerCell>
            </DatePickerGridRow>
          </DatePickerGridBody>
        </DatePickerGrid>
      </DatePickerCalendar>
    </DatePickerContent>
  </DatePickerRoot>
  <p>Due: {{ due?.toString() || "none" }}</p>
</template>

<style scoped>
.field {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  box-sizing: border-box;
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

.field :deep([data-reka-date-field-segment]:focus) {
  border-radius: 2px;
  outline: none;
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

.field .trigger {
  margin-inline-start: auto;
}

.trigger {
  padding: 0 calc(var(--space) / 2);
  border: 0;
  border-radius: calc(var(--radius) / 2);
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.trigger:hover {
  background: color-mix(in oklab, CanvasText 6%, Canvas);
}

.popup {
  padding: calc(var(--space) / 2);
  border: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: calc(var(--space) / 2);
}

.option {
  display: grid;
  place-items: center;
  min-inline-size: 2em;
  padding: calc(var(--space) / 2) var(--space);
  border-radius: calc(var(--radius) / 2);
  outline: none;
  cursor: pointer;
}

.option[data-outside-view] {
  opacity: 0.4;
}

.option:hover,
.option[data-focused]:focus-visible {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

.option[data-selected] {
  color: var(--accent);
  font-weight: 600;
}
</style>
