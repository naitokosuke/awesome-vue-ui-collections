<script setup lang="ts">
import { DatePicker, type DateValue } from "@ark-ui/vue/date-picker";
import { shallowRef } from "vue";

const due = shallowRef<DateValue[]>([]);
</script>

<template>
  <DatePicker.Root v-model="due">
    <DatePicker.Control class="field">
      <DatePicker.Input aria-label="Due date" class="input" />
      <DatePicker.Trigger class="trigger">▾</DatePicker.Trigger>
    </DatePicker.Control>
    <Teleport to="body">
      <DatePicker.Positioner>
        <DatePicker.Content class="popup">
          <DatePicker.View view="day">
            <DatePicker.Context v-slot="api">
              <DatePicker.ViewControl class="header">
                <DatePicker.PrevTrigger class="trigger">‹</DatePicker.PrevTrigger>
                <DatePicker.RangeText />
                <DatePicker.NextTrigger class="trigger">›</DatePicker.NextTrigger>
              </DatePicker.ViewControl>
              <DatePicker.Table>
                <DatePicker.TableHead>
                  <DatePicker.TableRow>
                    <DatePicker.TableHeader v-for="(day, i) in api.weekDays" :key="i">
                      {{ day.narrow }}
                    </DatePicker.TableHeader>
                  </DatePicker.TableRow>
                </DatePicker.TableHead>
                <DatePicker.TableBody>
                  <DatePicker.TableRow v-for="(week, i) in api.weeks" :key="i">
                    <DatePicker.TableCell v-for="(day, j) in week" :key="j" :value="day">
                      <DatePicker.TableCellTrigger class="option">{{ day.day }}</DatePicker.TableCellTrigger>
                    </DatePicker.TableCell>
                  </DatePicker.TableRow>
                </DatePicker.TableBody>
              </DatePicker.Table>
            </DatePicker.Context>
          </DatePicker.View>
        </DatePicker.Content>
      </DatePicker.Positioner>
    </Teleport>
  </DatePicker.Root>
  <p>Due: {{ due[0]?.toString() || "none" }}</p>
</template>

<style scoped>
.field {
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

.field:focus-within {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

.input {
  flex: 1;
  min-inline-size: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  color: inherit;
  font: inherit;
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
  outline: none;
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

.option[data-outside-range] {
  opacity: 0.4;
}

.option:hover,
.option[data-focus]:focus-visible {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

.option[data-selected] {
  color: var(--accent);
  font-weight: 600;
}
</style>
