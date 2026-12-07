<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from "vue";
import { dayLabel, formatTime, groupByDay, highlight, ME, memberById, type Message } from "../model";

const props = defineProps<{ messages: Message[]; query: string; label: string }>();

const days = computed(() => groupByDay(props.messages));
const today = ref(new Date());
const authorName = (id: string) => (id === ME ? "You" : (memberById(id)?.name ?? "Someone"));

const log = useTemplateRef<HTMLElement>("log");
/** Keeps the latest message in view as messages arrive or the channel changes. */
watch(
  () => [props.label, props.messages.length],
  async () => {
    today.value = new Date();
    await nextTick();
    if (log.value) log.value.scrollTop = log.value.scrollHeight;
  },
  { immediate: true },
);
</script>

<template>
  <section ref="log" :aria-label="label" class="timeline" role="log">
    <p v-if="messages.length === 0" class="empty">{{ query.trim() ? "No messages match" : "No messages yet" }}</p>
    <section v-for="group in days" :key="group.day" :aria-label="dayLabel(group.day, today)" class="day">
      <h2 class="day-label">{{ dayLabel(group.day, today) }}</h2>
      <article v-for="message in group.messages" :key="message.id" class="message">
        <span aria-hidden="true" class="avatar">{{ authorName(message.authorId).charAt(0) }}</span>
        <div class="body">
          <p class="meta">
            <span class="author">{{ authorName(message.authorId) }}</span>
            <time :datetime="message.at" class="time">{{ formatTime(message.at) }}</time>
          </p>
          <p class="text">
            <template v-for="(part, index) in highlight(message.text, query)" :key="index">
              <mark v-if="part.match" class="match">{{ part.text }}</mark>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>
        </div>
      </article>
    </section>
  </section>
</template>

<style scoped>
.timeline {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--avc-space-4);
  min-block-size: 0;
  overflow-y: auto;
  padding: var(--avc-space-4) var(--avc-space-6);
}

.empty {
  margin: auto;
  color: var(--avc-color-text-muted);
}

.day {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-3);
}

.day-label {
  display: flex;
  align-items: center;
  gap: var(--avc-space-3);
  margin: 0;
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-semibold);

  &::after {
    flex: 1;
    border-block-start: 1px solid var(--avc-color-border);
    content: "";
  }
}

.message {
  display: flex;
  gap: var(--avc-space-3);
}

.avatar {
  display: grid;
  flex: none;
  place-items: center;
  inline-size: 2rem;
  block-size: 2rem;
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-subtle);
  border: 1px solid var(--avc-color-border);
  font-weight: var(--avc-weight-semibold);
}

.body {
  min-inline-size: 0;
}

.meta {
  display: flex;
  align-items: baseline;
  gap: var(--avc-space-2);
  margin: 0;
}

.author {
  font-weight: var(--avc-weight-semibold);
}

.time {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.text {
  margin: var(--avc-space-0-5) 0 0;
  overflow-wrap: anywhere;
}

.match {
  border-radius: var(--avc-radius-sm);
  background: oklch(90% 0.14 95);
  color: oklch(20% 0 0);
}

@media (width < 48rem) {
  .timeline {
    padding-inline: var(--avc-space-4);
  }
}
</style>
