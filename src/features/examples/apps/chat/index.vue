<!--
  A team chat: channels and direct messages, a timeline, a composer and search. Written once against
  the kit contract (kit.ts); every library's page renders this same component with its own primitives.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import { cannedReply, channelMessages, ME, memberById, PRESENCE_LABELS, searchMessages, unreadCount } from "./model";
import { chat, openChannel, postMessage, resetChat } from "./state";
import { useKit } from "../../../../shared/useKit";
import MembersDialog from "./views/MembersDialog.vue";
import NewChannelDialog from "./views/NewChannelDialog.vue";
import Timeline from "./views/Timeline.vue";

defineProps<{ libName: string }>();

const { Button, TextInput, Tag } = useKit();

const draft = ref("");
const query = ref("");
const membersOpen = ref(false);
const newChannelOpen = ref(false);

const current = computed(() => chat.channels.find((channel) => channel.id === chat.currentId) ?? chat.channels[0]!);
const channels = computed(() => chat.channels.filter((channel) => channel.kind === "channel"));
const directs = computed(() => chat.channels.filter((channel) => channel.kind === "dm"));
const shown = computed(() => searchMessages(channelMessages(chat.messages, current.value.id), query.value));
const label = computed(() => (current.value.kind === "dm" ? current.value.name : `#${current.value.name}`));

const unread = (id: string) => {
  const channel = chat.channels.find((candidate) => candidate.id === id);
  return channel ? unreadCount(channel, chat.messages) : 0;
};
const presenceOf = (channelId: string) => {
  const channel = chat.channels.find((candidate) => candidate.id === channelId);
  return memberById(channel?.memberIds.find((id) => id !== ME) ?? "")?.presence ?? "offline";
};

function open(id: string) {
  query.value = "";
  openChannel(id);
}

/** Pending replies, cancelled when the app goes away. */
const timers = new Set<ReturnType<typeof setTimeout>>();
onBeforeUnmount(() => {
  for (const timer of timers) clearTimeout(timer);
  timers.clear();
});

function send() {
  const text = draft.value.trim();
  if (!text) return;
  const channel = current.value;
  postMessage(channel.id, ME, text);
  draft.value = "";
  const timer = setTimeout(() => {
    timers.delete(timer);
    const reply = cannedReply(channel, chat.messages);
    if (reply) postMessage(channel.id, reply.authorId, reply.text);
  }, 1200);
  timers.add(timer);
}

function reset() {
  query.value = "";
  resetChat();
}
</script>

<template>
  <div class="chat">
    <aside aria-label="Conversations" class="sidebar">
      <p class="team">
        <span aria-hidden="true" class="avatar">{{ libName.charAt(0) }}</span>
        {{ libName }} team
      </p>

      <nav aria-label="Channels" class="group">
        <p class="group-label">Channels</p>
        <ul class="conversations">
          <li v-for="channel in channels" :key="channel.id" class="conversation">
            <button
              :aria-current="channel.id === current.id ? 'page' : undefined"
              :class="{ unread: unread(channel.id) > 0 }"
              type="button"
              class="conversation-link"
              @click="open(channel.id)"
            >
              <span aria-hidden="true" class="glyph">{{ channel.private ? "🔒" : "#" }}</span>
              <span class="conversation-name">{{ channel.name }}</span>
            </button>
            <Tag v-if="unread(channel.id) > 0" tone="blue">
              {{ unread(channel.id) }}<span class="visually-hidden"> unread</span>
            </Tag>
          </li>
        </ul>
        <Button aria-label="New channel" variant="ghost" @click="newChannelOpen = true">New channel</Button>
      </nav>

      <nav aria-label="Direct messages" class="group">
        <p class="group-label">Direct messages</p>
        <ul class="conversations">
          <li v-for="channel in directs" :key="channel.id" class="conversation">
            <button
              :aria-current="channel.id === current.id ? 'page' : undefined"
              :class="{ unread: unread(channel.id) > 0 }"
              type="button"
              class="conversation-link"
              @click="open(channel.id)"
            >
              <span :class="presenceOf(channel.id)" class="presence">
                <span class="visually-hidden">{{ PRESENCE_LABELS[presenceOf(channel.id)] }}</span>
              </span>
              <span class="conversation-name">{{ channel.name }}</span>
            </button>
            <Tag v-if="unread(channel.id) > 0" tone="blue">
              {{ unread(channel.id) }}<span class="visually-hidden"> unread</span>
            </Tag>
          </li>
        </ul>
      </nav>

      <div class="sidebar-footer">
        <Button aria-label="Reset sample data" variant="ghost" @click="reset">Reset sample data</Button>
      </div>
    </aside>

    <main class="main">
      <header class="header">
        <div class="heading">
          <h1 class="title">
            <span v-if="current.kind === 'channel'" aria-hidden="true" class="glyph">{{
              current.private ? "🔒" : "#"
            }}</span>
            {{ current.name }}
          </h1>
          <p v-if="current.topic" class="topic">{{ current.topic }}</p>
        </div>
        <div class="tools">
          <div class="search">
            <TextInput v-model="query" aria-label="Search messages" placeholder="Search" />
          </div>
          <span class="count"
          >{{ current.memberIds.length }} {{ current.memberIds.length === 1 ? "member" : "members" }}</span>
          <Button aria-label="Members" @click="membersOpen = true">Members</Button>
        </div>
      </header>

      <Timeline :label="`Messages in ${label}`" :messages="shown" :query />

      <div class="composer">
        <div class="draft">
          <!-- Keyed by channel: some kits read their label only once. -->
          <TextInput
            :key="current.id"
            v-model="draft"
            :aria-label="`Message ${label}`"
            :placeholder="`Message ${label}`"
            @submit="send"
          />
        </div>
        <Button :disabled="!draft.trim()" aria-label="Send" variant="primary" @click="send">Send</Button>
      </div>
    </main>

    <MembersDialog v-model:open="membersOpen" :channel="current" />
    <NewChannelDialog v-model:open="newChannelOpen" />
  </div>
</template>

<style scoped>
/* Shell tokens (--avc-*, ../tokens.css) for the page around the primitives; the primitives bring
   the library's own look. The font is the library's, inherited from its scope. */

.chat {
  display: grid;
  grid-template-columns: 15rem minmax(0, 1fr);
  /* Fills the window under the page's chrome (the examples app sets its size; none in tests). */
  block-size: calc(100dvh - var(--avc-chrome-size, 0px));
  min-block-size: 30rem;
  background: var(--avc-color-surface);
  color: var(--avc-color-text);
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
  min-block-size: 0;
  overflow-y: auto;
  padding: var(--avc-space-4) var(--avc-space-3);
  border-inline-end: 1px solid var(--avc-color-border);
  background: var(--avc-color-subtle);
}

.team {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  margin: 0;
  font-weight: var(--avc-weight-semibold);
}

.avatar {
  display: grid;
  place-items: center;
  inline-size: 1.5rem;
  block-size: 1.5rem;
  border-radius: var(--avc-radius-sm);
  background: var(--avc-color-text);
  color: var(--avc-color-bg);
  font-size: var(--avc-text-sm);
}

.group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--avc-space-1);
}

.group-label {
  margin: 0;
  padding-inline: var(--avc-space-2);
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-semibold);
}

.conversations {
  display: flex;
  flex-direction: column;
  align-self: stretch;
  margin: 0;
  padding: 0;
  list-style: none;
}

.conversation {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  padding-inline-end: var(--avc-space-1);
  border-radius: var(--avc-radius-sm);

  &:has([aria-current="page"]) {
    background: var(--avc-color-border);
  }
}

.conversation-link {
  display: flex;
  flex: 1;
  align-items: center;
  gap: var(--avc-space-2);
  min-inline-size: 0;
  min-block-size: var(--avc-target-min);
  padding: var(--avc-space-1) var(--avc-space-2);
  border: 0;
  border-radius: var(--avc-radius-sm);
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;

  &:focus-visible {
    outline: var(--avc-focus-ring);
  }

  &[aria-current="page"],
  &.unread {
    font-weight: var(--avc-weight-semibold);
  }
}

.conversation-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.glyph {
  inline-size: 1rem;
  color: var(--avc-color-text-muted);
  text-align: center;
}

.presence {
  inline-size: 0.5rem;
  block-size: 0.5rem;
  margin-inline: 0.25rem;
  border: 1px solid var(--avc-color-text-muted);
  border-radius: var(--avc-radius-full);

  &.online {
    border-color: oklch(62% 0.17 150);
    background: oklch(62% 0.17 150);
  }

  &.away {
    border-color: var(--avc-color-warning);
    background: var(--avc-color-warning);
  }
}

.sidebar-footer {
  margin-block-start: auto;
}

.main {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  min-block-size: 0;
}

.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-3);
  padding: var(--avc-space-4) var(--avc-space-6);
  border-block-end: 1px solid var(--avc-color-border);
}

.heading {
  min-inline-size: 0;
}

.title {
  display: flex;
  align-items: center;
  gap: var(--avc-space-1);
  margin: 0;
  font-size: 1.5rem;
  font-weight: var(--avc-weight-bold);
  line-height: var(--avc-leading-tight);
}

.topic {
  margin: var(--avc-space-1) 0 0;
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
}

.count {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.search {
  inline-size: 13rem;
  max-inline-size: 100%;
}

.composer {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  padding: var(--avc-space-3) var(--avc-space-6) var(--avc-space-4);
  border-block-start: 1px solid var(--avc-color-border);
}

.draft {
  flex: 1;
  min-inline-size: 0;
}

.visually-hidden {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (width < 48rem) {
  .chat {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(24rem, 1fr);
    block-size: auto;
  }

  .sidebar {
    border-inline-end: 0;
    border-block-end: 1px solid var(--avc-color-border);
  }

  .sidebar-footer {
    margin-block-start: 0;
  }

  .header,
  .composer {
    padding-inline: var(--avc-space-4);
  }
}
</style>
