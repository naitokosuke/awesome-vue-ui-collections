<script setup lang="ts">
import { LABEL_NAMES, LABEL_TONES, type Message } from "../model";
import { markRead } from "../state";
import { useKit } from "../../../../../shared/useKit";

/** The message to read, or null for none. `trashed`: it is in Trash, so deleting is for good. */
defineProps<{ message: Message | null; trashed: boolean }>();
const emit = defineEmits<{ reply: [message: Message]; remove: [message: Message] }>();

const { Button, Card, Tag } = useKit();

const fullDate = (iso: string) => new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
</script>

<template>
  <Card>
    <article v-if="message" aria-label="Message" class="pane">
      <h2 class="subject">{{ message.subject }}</h2>
      <dl class="headers">
        <dt>From</dt>
        <dd>{{ message.from }}</dd>
        <dt>To</dt>
        <dd>{{ message.to }}</dd>
        <dt>Date</dt>
        <dd>
          <time :datetime="message.date">{{ fullDate(message.date) }}</time>
        </dd>
      </dl>
      <p v-if="message.labels.length > 0" class="labels">
        <Tag v-for="label in message.labels" :key="label" :tone="LABEL_TONES[label]">{{ LABEL_NAMES[label] }}</Tag>
      </p>
      <p class="body">{{ message.body }}</p>
      <div class="actions">
        <Button variant="primary" @click="emit('reply', message)">Reply</Button>
        <Button variant="ghost" @click="markRead([message.id], false)">Mark unread</Button>
        <Button variant="danger" @click="emit('remove', message)">{{ trashed ? "Delete forever" : "Delete" }}</Button>
      </div>
    </article>
    <p v-else class="empty">No message selected.</p>
  </Card>
</template>

<style scoped>
.pane {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-3);
}

.subject {
  margin: 0;
  font-size: var(--avc-text-lg);
  line-height: var(--avc-leading-tight);
}

.headers {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: var(--avc-space-1) var(--avc-space-3);
  margin: 0;
  font-size: var(--avc-text-sm);

  dt {
    color: var(--avc-color-text-muted);
  }

  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }
}

.labels {
  display: flex;
  flex-wrap: wrap;
  gap: var(--avc-space-1);
  margin: 0;
}

.body {
  margin: 0;
  padding-block-start: var(--avc-space-3);
  border-block-start: 1px solid var(--avc-color-border);
  line-height: var(--avc-leading-normal);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--avc-space-2);
}

.empty {
  margin: 0;
  padding: var(--avc-space-6);
  color: var(--avc-color-text-muted);
  text-align: center;
}
</style>
