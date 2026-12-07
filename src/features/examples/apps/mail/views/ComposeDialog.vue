<script setup lang="ts">
import { ref, watch } from "vue";
import { type Draft, EMPTY_DRAFT } from "../model";
import { send } from "../state";
import { useKit } from "../../../../../shared/useKit";

/** The draft to start from, or null for closed. */
const props = defineProps<{ draft: Draft | null }>();
const emit = defineEmits<{ close: [] }>();

const { Button, Dialog, Textarea, TextInput } = useKit();

const to = ref("");
const subject = ref("");
const body = ref("");

watch(
  () => props.draft,
  (draft) => {
    ({ to: to.value, subject: subject.value, body: body.value } = draft ?? EMPTY_DRAFT);
  },
  { immediate: true },
);

function submit() {
  if (!to.value.trim()) return;
  send({ to: to.value, subject: subject.value, body: body.value });
  emit("close");
}

const onOpen = (open: boolean) => {
  if (!open) emit("close");
};
</script>

<template>
  <Dialog :open="draft !== null" title="New message" @update:open="onOpen">
    <div class="form">
      <span class="label">To</span>
      <TextInput v-model="to" aria-label="To" placeholder="name@example.com" />
      <span class="label">Subject</span>
      <TextInput v-model="subject" aria-label="Subject" />
      <span class="label">Message</span>
      <Textarea v-model="body" aria-label="Message" />
    </div>
    <template #footer>
      <Button variant="ghost" @click="emit('close')">Discard</Button>
      <Button variant="primary" :disabled="!to.trim()" @click="submit">Send</Button>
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
  min-inline-size: min(30rem, 70vw);
}

.label {
  font-size: var(--avc-text-sm);
  opacity: 0.75;
}
</style>
