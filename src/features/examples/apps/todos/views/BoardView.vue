<script setup lang="ts">
import { computed, ref } from "vue";
import {
  groupByStatus,
  PRIORITY_LABELS,
  PRIORITY_TONES,
  STATUS_LABELS,
  STATUS_TONES,
  STATUSES,
  type Status,
  type Task,
} from "../model";
import { updateTask } from "../state";
import { useKit } from "../../../../../shared/useKit";

const props = defineProps<{ tasks: Task[] }>();
const emit = defineEmits<{ open: [id: string]; create: [status: Status] }>();

const { Button, Card, Tag } = useKit();

const columns = computed(() => groupByStatus(props.tasks));

/** Cards move between columns by dragging (or by the status field in the task's dialog). */
const dragging = ref<string | null>(null);
const over = ref<Status | null>(null);

function drop(status: Status) {
  if (dragging.value) updateTask(dragging.value, { status });
  dragging.value = null;
  over.value = null;
}
</script>

<template>
  <div class="board">
    <section
      v-for="status in STATUSES"
      :key="status"
      class="column"
      :class="{ over: over === status }"
      :aria-label="STATUS_LABELS[status]"
      @dragover.prevent="over = status"
      @dragleave="over = over === status ? null : over"
      @drop.prevent="drop(status)"
    >
      <h2 class="column-title">
        <Tag :tone="STATUS_TONES[status]">{{ STATUS_LABELS[status] }}</Tag>
        <span class="count">{{ columns[status].length }}</span>
      </h2>
      <ul class="cards">
        <li
          v-for="task in columns[status]"
          :key="task.id"
          draggable="true"
          :class="{ dragging: dragging === task.id }"
          @dragstart="dragging = task.id"
          @dragend="dragging = null"
        >
          <Card>
            <div class="card-body">
              <button type="button" class="title" @click="emit('open', task.id)">{{ task.title }}</button>
              <div class="meta">
                <Tag :tone="PRIORITY_TONES[task.priority]">{{ PRIORITY_LABELS[task.priority] }}</Tag>
                <time v-if="task.due" class="due" :datetime="task.due">{{ task.due }}</time>
              </div>
            </div>
          </Card>
        </li>
      </ul>
      <div>
        <Button variant="ghost" :aria-label="`New ${STATUS_LABELS[status]} task`" @click="emit('create', status)"
        >+ New</Button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.board {
  display: grid;
  grid-template-columns: repeat(3, minmax(14rem, 1fr));
  gap: var(--avc-space-4);
  overflow-x: auto;
}

.column {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
  padding: var(--avc-space-2);
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-subtle);
  outline: 2px dashed transparent;

  &.over {
    outline-color: var(--avc-color-border-control);
  }
}

.column-title {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  margin: 0;
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-regular);
}

.count {
  color: var(--avc-color-text-muted);
}

.cards {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
  margin: 0;
  padding: 0;
  list-style: none;

  & li {
    cursor: grab;
  }

  & .dragging {
    opacity: 0.5;
  }
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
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

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
}

.due {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}
</style>
