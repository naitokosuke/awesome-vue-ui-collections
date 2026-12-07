<script setup lang="ts">
import { isDone, PRIORITY_OPTIONS, type Priority, STATUS_OPTIONS, type Status, type Task } from "../model";
import { updateTask } from "../state";
import { useKit } from "../../../../../shared/useKit";

defineProps<{ tasks: Task[] }>();
const emit = defineEmits<{ open: [id: string] }>();

const { Checkbox, Select, DateInput } = useKit();
</script>

<template>
  <div class="scroller">
    <table class="db">
      <thead>
        <tr>
          <th class="check" scope="col"><span class="visually-hidden">Done</span></th>
          <th scope="col">Name</th>
          <th scope="col">Status</th>
          <th scope="col">Priority</th>
          <th scope="col">Due</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="task in tasks" :key="task.id" :class="{ done: isDone(task) }">
          <td class="check">
            <Checkbox
              :model-value="isDone(task)"
              :aria-label="`Done: ${task.title}`"
              @update:model-value="(done: boolean) => updateTask(task.id, { status: done ? 'done' : 'todo' })"
            />
          </td>
          <td>
            <button type="button" class="title" @click="emit('open', task.id)">{{ task.title }}</button>
          </td>
          <td class="cell">
            <Select
              :model-value="task.status"
              :options="STATUS_OPTIONS"
              :aria-label="`Status: ${task.title}`"
              @update:model-value="(status: string) => updateTask(task.id, { status: status as Status })"
            />
          </td>
          <td class="cell">
            <Select
              :model-value="task.priority"
              :options="PRIORITY_OPTIONS"
              :aria-label="`Priority: ${task.title}`"
              @update:model-value="(priority: string) => updateTask(task.id, { priority: priority as Priority })"
            />
          </td>
          <td class="cell">
            <DateInput
              :model-value="task.due"
              :aria-label="`Due: ${task.title}`"
              @update:model-value="(due: string) => updateTask(task.id, { due })"
            />
          </td>
        </tr>
        <tr v-if="tasks.length === 0">
          <td class="empty" colspan="5">No tasks match.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.scroller {
  overflow-x: auto;
}

.db {
  inline-size: 100%;
  min-inline-size: 44rem;
  border-collapse: collapse;
}

th {
  padding: var(--avc-space-2);
  border-block-end: 1px solid var(--avc-color-border);
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-regular);
  text-align: start;
}

td {
  padding: var(--avc-space-1) var(--avc-space-2);
  border-block-end: 1px solid var(--avc-color-border);
  vertical-align: middle;
}

.check {
  inline-size: 3rem;
}

.cell {
  inline-size: 11rem;
}

.title {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: var(--avc-weight-semibold);
  text-align: start;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.done .title {
  color: var(--avc-color-text-muted);
  text-decoration: line-through;
}

.empty {
  padding: var(--avc-space-6);
  color: var(--avc-color-text-muted);
  text-align: center;
}

.visually-hidden {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
