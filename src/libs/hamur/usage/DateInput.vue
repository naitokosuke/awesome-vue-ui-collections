<script setup lang="ts">
import { Calendar } from "@hamur/ui-vue/calendar";
import { DatePicker } from "@hamur/ui-vue/date-picker";
import { ref } from "vue";

const due = ref<string | null>(null);
</script>

<template>
  <!-- DatePicker.Root renders no element: the wrapper is there for the styles to reach the Control. -->
  <div class="picker">
    <DatePicker.Root @value-change="due = $event">
      <DatePicker.Control class="field">
        <DatePicker.Input v-slot="{ segments }" aria-label="Due date" class="segments">
          <DatePicker.Segment v-for="segment in segments" :key="segment.index" :segment="segment" class="segment" />
        </DatePicker.Input>
        <DatePicker.Trigger class="trigger">▾</DatePicker.Trigger>
      </DatePicker.Control>
      <DatePicker.Portal>
        <DatePicker.Positioner :side-offset="4">
          <DatePicker.Popup class="popup">
            <DatePicker.Calendar>
              <div class="header">
                <Calendar.PrevButton class="trigger">‹</Calendar.PrevButton>
                <Calendar.Heading />
                <Calendar.NextButton class="trigger">›</Calendar.NextButton>
              </div>
              <Calendar.Grid v-slot="{ weekdays, weeks }">
                <Calendar.GridHeader>
                  <Calendar.GridRow>
                    <Calendar.HeaderCell v-for="weekday in weekdays" :key="weekday.index" :weekday="weekday.index" />
                  </Calendar.GridRow>
                </Calendar.GridHeader>
                <Calendar.GridBody>
                  <Calendar.GridRow v-for="(week, i) in weeks" :key="i">
                    <Calendar.Cell v-for="day in week" :key="day.date" :date="day.date">
                      <Calendar.Day class="option" />
                    </Calendar.Cell>
                  </Calendar.GridRow>
                </Calendar.GridBody>
              </Calendar.Grid>
            </DatePicker.Calendar>
          </DatePicker.Popup>
        </DatePicker.Positioner>
      </DatePicker.Portal>
    </DatePicker.Root>
  </div>
  <p>Due: {{ due || "none" }}</p>
</template>

<style scoped>
/* The Control renders the hidden inputs beside it, so it never gets the scoped attribute. */
.picker :deep(.field) {
  display: inline-flex;
  align-items: center;
  box-sizing: border-box;
  min-inline-size: 14rem;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 1px solid color-mix(in oklab, CanvasText 25%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
}

.picker :deep(.field:focus-within) {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

.segments {
  display: flex;
  gap: 1px;
}

/* Each editable segment is an <input>. */
.segment {
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: center;
  outline: none;
}

.segment:focus {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

.segment::placeholder {
  color: color-mix(in oklab, CanvasText 55%, transparent);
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
  inline-size: 100%;
  min-inline-size: 2em;
  padding: calc(var(--space) / 2) var(--space);
  border: 0;
  border-radius: calc(var(--radius) / 2);
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.option[data-outside-month] {
  opacity: 0.4;
}

.option:hover,
.option:focus-visible {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
  outline: none;
}

.option[data-selected] {
  color: var(--accent);
  font-weight: 600;
}
</style>
