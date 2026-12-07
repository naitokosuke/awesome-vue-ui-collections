<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { channelNameError, channelSlug } from "../model";
import { addChannel, chat } from "../state";
import { useKit } from "../../../../../shared/useKit";

const open = defineModel<boolean>("open", { required: true });

const { Button, Checkbox, Dialog, Textarea, TextInput } = useKit();

const name = ref("");
const topic = ref("");
const isPrivate = ref(false);

watch(open, (value) => {
  if (!value) return;
  name.value = "";
  topic.value = "";
  isPrivate.value = false;
});

const error = computed(() => channelNameError(name.value, chat.channels));
const slug = computed(() => channelSlug(name.value));

function create() {
  if (error.value) return;
  addChannel({ name: name.value, topic: topic.value, private: isPrivate.value });
  open.value = false;
}
</script>

<template>
  <Dialog :open title="New channel" @update:open="(value: boolean) => (open = value)">
    <div class="form">
      <span class="label">Name</span>
      <div>
        <TextInput v-model="name" aria-label="Channel name" placeholder="e.g. launch-plan" @submit="create" />
        <p v-if="name.trim()" :class="{ invalid: error }" class="hint">{{ error ?? `#${slug}` }}</p>
      </div>
      <span class="label">Topic</span>
      <Textarea v-model="topic" aria-label="Topic" placeholder="What is it about?" />
      <span class="label">Private</span>
      <div class="private">
        <Checkbox v-model="isPrivate" aria-label="Private" />
      </div>
    </div>
    <template #footer>
      <Button aria-label="Cancel" @click="open = false">Cancel</Button>
      <Button :disabled="error !== null" aria-label="Create" variant="primary" @click="create">Create</Button>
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

.hint {
  margin: var(--avc-space-1) 0 0;
  font-size: var(--avc-text-sm);
  opacity: 0.75;

  &.invalid {
    color: var(--avc-color-danger);
    opacity: 1;
  }
}

.private {
  display: flex;
}
</style>
