<script setup lang="ts">
import { formatDate, LABEL_NAMES, LABEL_TONES, type Message, snippet } from "../model";
import { toggleStar } from "../state";
import { useKit } from "../../../../../shared/useKit";

defineProps<{ messages: Message[]; openId: string | null }>();
const emit = defineEmits<{ open: [id: string] }>();
/** Ids of the checked messages. */
const selected = defineModel<string[]>("selected", { required: true });

const { Checkbox, Tag } = useKit();

const now = new Date();

function check(id: string, value: boolean) {
  selected.value = value ? [...selected.value, id] : selected.value.filter((other) => other !== id);
}
</script>

<template>
  <ul aria-label="Messages" class="list">
    <li
      v-for="message in messages"
      :key="message.id"
      class="row"
      :class="{ unread: !message.read, current: message.id === openId }"
    >
      <span class="check">
        <Checkbox
          :model-value="selected.includes(message.id)"
          :aria-label="`Select: ${message.subject}`"
          @update:model-value="(value: boolean) => check(message.id, value)"
        />
      </span>
      <button
        type="button"
        aria-label="Star"
        class="star"
        :aria-pressed="message.starred"
        @click="toggleStar(message.id)"
      >
        {{ message.starred ? "★" : "☆" }}
      </button>
      <div class="content">
        <button type="button" class="open" @click="emit('open', message.id)">
          <span class="line">
            <span class="sender">{{ message.mailbox === "sent" ? `To: ${message.to}` : message.from }}</span>
            <time class="date" :datetime="message.date">{{ formatDate(message.date, now) }}</time>
          </span>
          <span class="subject">{{ message.subject }}</span>
          <span class="snippet">{{ snippet(message.body) }}</span>
        </button>
        <span v-if="message.labels.length > 0" class="labels">
          <Tag v-for="label in message.labels" :key="label" :tone="LABEL_TONES[label]">{{ LABEL_NAMES[label] }}</Tag>
        </span>
      </div>
    </li>
    <li v-if="messages.length === 0" class="empty">No messages.</li>
  </ul>
</template>

<style scoped>
.list {
  margin: 0;
  padding: 0;
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-md);
  list-style: none;
  overflow: hidden;
}

.row {
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr);
  align-items: start;
  gap: var(--avc-space-2);
  padding: var(--avc-space-3) var(--avc-space-2);
  border-block-end: 1px solid var(--avc-color-border);

  &:last-child {
    border-block-end: 0;
  }

  &.current {
    background: var(--avc-color-subtle);
  }
}

.star {
  padding: 0 var(--avc-space-0-5);
  border: 0;
  background: none;
  color: var(--avc-color-text-muted);
  font: inherit;
  font-size: var(--avc-text-lg);
  line-height: 1;
  cursor: pointer;

  &[aria-pressed="true"] {
    color: var(--avc-color-warning);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
  }
}

.open {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-0-5);
  min-inline-size: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;

  &:hover .subject {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.line {
  display: flex;
  justify-content: space-between;
  gap: var(--avc-space-2);
}

.sender,
.subject,
.snippet {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sender {
  min-inline-size: 0;
}

.date {
  flex: none;
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.snippet {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.unread {
  .sender,
  .subject {
    font-weight: var(--avc-weight-bold);
  }

  .date {
    color: var(--avc-color-text);
    font-weight: var(--avc-weight-semibold);
  }
}

.labels {
  display: flex;
  flex-wrap: wrap;
  gap: var(--avc-space-1);
}

.check {
  display: flex;
}

.content {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
  min-inline-size: 0;
}

.empty {
  padding: var(--avc-space-6);
  color: var(--avc-color-text-muted);
  text-align: center;
}
</style>
