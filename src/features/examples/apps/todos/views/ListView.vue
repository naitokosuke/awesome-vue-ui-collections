<script setup lang="ts">
import { isDone, PRIORITY_LABELS, PRIORITY_TONES, STATUS_LABELS, STATUS_TONES, type Task } from "../model";
import { updateTask } from "../state";
import { useKit } from "../../../../../shared/useKit";

defineProps<{ tasks: Task[] }>();
const emit = defineEmits<{ open: [id: string] }>();

const { Checkbox, Tag } = useKit();
</script>

<template>
  <ul class="list">
    <li v-for="task in tasks" :key="task.id" class="item" :class="{ done: isDone(task) }">
      <Checkbox
        :model-value="isDone(task)"
        :aria-label="`Done: ${task.title}`"
        @update:model-value="(done: boolean) => updateTask(task.id, { status: done ? 'done' : 'todo' })"
      />
      <button type="button" class="title" @click="emit('open', task.id)">{{ task.title }}</button>
      <span class="tags">
        <time v-if="task.due" class="due" :datetime="task.due">{{ task.due }}</time>
        <Tag :tone="PRIORITY_TONES[task.priority]">{{ PRIORITY_LABELS[task.priority] }}</Tag>
        <Tag :tone="STATUS_TONES[task.status]">{{ STATUS_LABELS[task.status] }}</Tag>
      </span>
    </li>
    <li v-if="tasks.length === 0" class="empty">No tasks match.</li>
  </ul>
</template>

<style scoped>
.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.item {
  display: flex;
  align-items: center;
  gap: var(--avc-space-3);
  padding: var(--avc-space-2) 0;
  border-block-end: 1px solid var(--avc-color-border);
}

.title {
  flex: 1;
  min-inline-size: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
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

.tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: end;
  gap: var(--avc-space-2);
}

.due {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.empty {
  padding: var(--avc-space-6);
  color: var(--avc-color-text-muted);
  text-align: center;
}
</style>
