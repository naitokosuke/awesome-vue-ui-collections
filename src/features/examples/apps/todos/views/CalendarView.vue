<script setup lang="ts">
import { computed, ref } from "vue";
import { isoDate, monthGrid, STATUS_TONES, type Task } from "../model";
import { useKit } from "../../../../../shared/useKit";

const props = defineProps<{ tasks: Task[] }>();
const emit = defineEmits<{ open: [id: string]; create: [due: string] }>();

const { Button, Tag } = useKit();

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const today = isoDate(new Date());
/** The first of the month shown. */
const month = ref(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
const weeks = computed(() => monthGrid(month.value));
const title = computed(() => month.value.toLocaleDateString("en-US", { month: "long", year: "numeric" }));

const byDate = computed(() => {
  const map = new Map<string, Task[]>();
  for (const task of props.tasks) if (task.due) map.set(task.due, [...(map.get(task.due) ?? []), task]);
  return map;
});
const undated = computed(() => props.tasks.filter((task) => !task.due));

function shift(months: number) {
  month.value = new Date(month.value.getFullYear(), month.value.getMonth() + months, 1);
}

function thisMonth() {
  month.value = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
}
</script>

<template>
  <div class="calendar">
    <div class="header">
      <h2 aria-live="polite" class="month">{{ title }}</h2>
      <div class="nav">
        <Button aria-label="Previous month" variant="ghost" @click="shift(-1)">‹</Button>
        <Button variant="secondary" @click="thisMonth">Today</Button>
        <Button aria-label="Next month" variant="ghost" @click="shift(1)">›</Button>
      </div>
    </div>
    <div class="scroller">
      <table class="grid">
        <thead>
          <tr>
            <th v-for="day in WEEKDAYS" :key="day" scope="col">{{ day }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="week in weeks" :key="week[0]!.date">
            <td
              v-for="day in week"
              :key="day.date"
              :class="{ outside: !day.inMonth, today: day.date === today }"
              @dblclick="emit('create', day.date)"
            >
              <time class="day" :datetime="day.date">{{ day.day }}</time>
              <ul class="entries">
                <li v-for="task in byDate.get(day.date) ?? []" :key="task.id">
                  <button type="button" class="entry" @click="emit('open', task.id)">
                    <Tag :tone="STATUS_TONES[task.status]">{{ task.title }}</Tag>
                  </button>
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <section v-if="undated.length > 0" class="undated">
      <h3 class="undated-title">No due date</h3>
      <ul class="entries row">
        <li v-for="task in undated" :key="task.id">
          <button type="button" class="entry" @click="emit('open', task.id)">
            <Tag :tone="STATUS_TONES[task.status]">{{ task.title }}</Tag>
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.calendar {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-3);
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-3);
}

.month {
  margin: 0;
  font-size: var(--avc-text-lg);
}

.nav {
  display: flex;
  align-items: center;
  gap: var(--avc-space-1);
}

.scroller {
  overflow-x: auto;
}

.grid {
  inline-size: 100%;
  min-inline-size: 42rem;
  border-collapse: collapse;
  table-layout: fixed;
}

th {
  padding: var(--avc-space-1);
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-regular);
  text-align: start;
}

td {
  block-size: 6rem;
  padding: var(--avc-space-1);
  border: 1px solid var(--avc-color-border);
  vertical-align: top;

  &.outside {
    background: var(--avc-color-subtle);
    color: var(--avc-color-text-muted);
  }

  &.today .day {
    border-radius: var(--avc-radius-full);
    background: var(--avc-color-text);
    color: var(--avc-color-bg);
  }
}

.day {
  display: inline-grid;
  place-items: center;
  min-inline-size: 1.5rem;
  block-size: 1.5rem;
  font-size: var(--avc-text-sm);
}

.entries {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-1);
  margin: var(--avc-space-1) 0 0;
  padding: 0;
  list-style: none;

  &.row {
    flex-flow: row wrap;
  }
}

.entry {
  max-inline-size: 100%;
  padding: 0;
  overflow: hidden;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.undated-title {
  margin: 0;
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-regular);
}
</style>
