<script setup lang="ts">
import { DatePicker, type DateValue, parseDate } from "@ark-ui/vue";
import { computed } from "vue";
import { useMountContext } from "../../mount";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

const props = defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
const { overlay } = useMountContext();

const value = computed(() => (props.modelValue ? [parseDate(props.modelValue)] : []));
/** The input shows and accepts the contract's own `YYYY-MM-DD`, whatever the locale. */
const format = (date: DateValue) => date.toString().slice(0, 10);
function parse(text: string) {
  try {
    return /^\d{4}-\d{2}-\d{2}$/.test(text) ? parseDate(text) : undefined;
  } catch {
    return undefined;
  }
}
</script>

<template>
  <DatePicker.Root
    :model-value="value"
    :format
    :parse
    placeholder="YYYY-MM-DD"
    :positioning="{ placement: 'bottom-start', gutter: 4 }"
    @update:model-value="emit('update:modelValue', $event[0] ? format($event[0]) : '')"
  >
    <DatePicker.Control class="hk-control hk-trigger ark-kit-date">
      <DatePicker.Input class="ark-kit-date-input" :aria-label="ariaLabel" />
      <DatePicker.Trigger aria-label="Open calendar" class="hk-icon-button">▾</DatePicker.Trigger>
    </DatePicker.Control>
    <Teleport :to="overlay">
      <DatePicker.Positioner>
        <DatePicker.Content class="hk-popup ark-kit-calendar">
          <DatePicker.View view="day">
            <DatePicker.Context v-slot="api">
              <DatePicker.ViewControl class="ark-kit-calendar-head">
                <DatePicker.PrevTrigger class="hk-icon-button">‹</DatePicker.PrevTrigger>
                <DatePicker.RangeText />
                <DatePicker.NextTrigger class="hk-icon-button">›</DatePicker.NextTrigger>
              </DatePicker.ViewControl>
              <DatePicker.Table>
                <DatePicker.TableHead>
                  <DatePicker.TableRow>
                    <DatePicker.TableHeader v-for="(day, i) in api.weekDays" :key="i" class="ark-kit-weekday">
                      {{ day.narrow }}
                    </DatePicker.TableHeader>
                  </DatePicker.TableRow>
                </DatePicker.TableHead>
                <DatePicker.TableBody>
                  <DatePicker.TableRow v-for="(week, i) in api.weeks" :key="i">
                    <DatePicker.TableCell v-for="(day, j) in week" :key="j" :value="day">
                      <DatePicker.TableCellTrigger class="hk-option ark-kit-day">
                        {{ day.day }}
                      </DatePicker.TableCellTrigger>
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
</template>

<style>
[data-lib="ark-ui"] .ark-kit-date {
  padding-inline-end: 2px;
  cursor: text;
}

[data-lib="ark-ui"] .ark-kit-date-input {
  flex: 1;
  min-inline-size: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  outline: none;
}

[data-lib="ark-ui"] .ark-kit-date:focus-within {
  outline: 2px solid var(--hl-focus);
  outline-offset: 1px;
}

/* Zag's positioner takes its z-index from the content's: above the dialog. */
[data-lib="ark-ui"] .ark-kit-calendar {
  z-index: 1100;
  padding: 8px;
}

[data-lib="ark-ui"] .ark-kit-calendar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-block-end: 4px;
  font-weight: 600;
}

[data-lib="ark-ui"] .ark-kit-weekday {
  color: var(--hl-muted);
  font-size: 12px;
  font-weight: 400;
}

[data-lib="ark-ui"] .ark-kit-day {
  justify-content: center;
  min-inline-size: 28px;
  padding: 4px;

  &[data-outside-range] {
    color: var(--hl-muted);
  }

  &[data-today] {
    text-decoration: underline;
  }

  &[data-selected] {
    background: var(--hl-accent);
    color: var(--hl-accent-fg);
  }
}
</style>
