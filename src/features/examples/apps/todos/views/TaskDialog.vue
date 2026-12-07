<script setup lang="ts">
import { computed } from "vue";
import { PRIORITY_OPTIONS, type Priority, STATUS_OPTIONS, type Status } from "../model";
import { removeTask, tasks, updateTask } from "../state";
import { useKit } from "../../../../../shared/useKit";

/** The task to show, or null for none (closed). */
const props = defineProps<{ taskId: string | null }>();
const emit = defineEmits<{ close: [] }>();

const { Button, DateInput, Dialog, Select, Textarea, TextInput } = useKit();

const task = computed(() => tasks.find((task) => task.id === props.taskId) ?? null);
const title = computed(() => task.value?.title || "Untitled");

function remove() {
  if (task.value) removeTask(task.value.id);
  emit("close");
}

const onOpen = (open: boolean) => {
  if (!open) emit("close");
};
</script>

<template>
  <Dialog :open="task !== null" :title @update:open="onOpen">
    <div v-if="task" class="form">
      <span class="label">Title</span>
      <TextInput
        :model-value="task.title"
        aria-label="Title"
        @update:model-value="(value: string) => updateTask(task!.id, { title: value })"
        @submit="emit('close')"
      />
      <span class="label">Status</span>
      <Select
        :model-value="task.status"
        :options="STATUS_OPTIONS"
        aria-label="Status"
        @update:model-value="(value: string) => updateTask(task!.id, { status: value as Status })"
      />
      <span class="label">Priority</span>
      <Select
        :model-value="task.priority"
        :options="PRIORITY_OPTIONS"
        aria-label="Priority"
        @update:model-value="(value: string) => updateTask(task!.id, { priority: value as Priority })"
      />
      <span class="label">Due</span>
      <DateInput
        :model-value="task.due"
        aria-label="Due"
        @update:model-value="(value: string) => updateTask(task!.id, { due: value })"
      />
      <span class="label">Notes</span>
      <Textarea
        :model-value="task.notes"
        aria-label="Notes"
        placeholder="Add notes…"
        @update:model-value="(value: string) => updateTask(task!.id, { notes: value })"
      />
    </div>
    <template #footer>
      <Button variant="danger" @click="remove">Delete</Button>
      <Button variant="primary" @click="emit('close')">Close</Button>
    </template>
  </Dialog>
</template>

<style scoped>
/* Labels are visual only: each field is named by its aria-label (the kit contract). */
.form {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: center;
  gap: var(--avc-space-3) var(--avc-space-4);
  min-inline-size: min(26rem, 70vw);
}

.label {
  font-size: var(--avc-text-sm);
  opacity: 0.75;
}
</style>
