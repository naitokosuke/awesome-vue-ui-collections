<!--
  The mail example: folders, a searchable message list with bulk actions, a reading pane and a
  compose dialog. Written once against the kit contract (kit.ts); every library renders this same component.
-->
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import {
  type Draft,
  EMPTY_DRAFT,
  filterMessages,
  FOLDER_LABELS,
  FOLDER_OPTIONS,
  type Folder,
  replyDraft,
  unreadCount,
} from "./model";
import { deleteForever, markRead, messages, moveToTrash, resetMail } from "./state";
import { useKit } from "../../../../shared/useKit";
import ComposeDialog from "./views/ComposeDialog.vue";
import MessageList from "./views/MessageList.vue";
import ReadingPane from "./views/ReadingPane.vue";

defineProps<{ libName: string }>();

const { Button, Checkbox, Tabs, TextInput } = useKit();

const folder = ref<Folder>("inbox");
const query = ref("");
/** Ids of the checked messages. */
const selected = ref<string[]>([]);
/** The message in the reading pane. */
const openId = ref<string | null>(null);
/** The compose dialog's draft, or null while it is closed. */
const draft = ref<Draft | null>(null);

const visible = computed(() => filterMessages(messages, folder.value, query.value));
const unread = computed(() => unreadCount(messages, folder.value));
const openMessage = computed(() => messages.find((message) => message.id === openId.value) ?? null);
/** Checked messages still shown (search or a move can hide some). */
const checked = computed(() => visible.value.filter((message) => selected.value.includes(message.id)).map((m) => m.id));
const allChecked = computed(() => visible.value.length > 0 && checked.value.length === visible.value.length);

watch(folder, () => {
  selected.value = [];
  openId.value = null;
});

const setFolder = (value: string) => (folder.value = value as Folder);
const checkAll = (value: boolean) => (selected.value = value ? visible.value.map((message) => message.id) : []);

function open(id: string) {
  openId.value = id;
  markRead([id]);
}

/** Trash, or in Trash delete for good; closes the reading pane if it showed one of them. */
function remove(ids: string[]) {
  if (folder.value === "trash") deleteForever(ids);
  else moveToTrash(ids);
  if (openId.value && ids.includes(openId.value)) openId.value = null;
  selected.value = selected.value.filter((id) => !ids.includes(id));
}

function reset() {
  resetMail();
  selected.value = [];
  openId.value = null;
}
</script>

<template>
  <div class="mail">
    <aside aria-label="Mailbox" class="sidebar">
      <p class="account">
        <span aria-hidden="true" class="avatar">{{ libName.charAt(0) }}</span>
        {{ libName }} mail
      </p>
      <Button variant="primary" @click="draft = { ...EMPTY_DRAFT }">Compose</Button>
      <div class="sidebar-footer">
        <Button variant="ghost" @click="reset">Reset sample data</Button>
      </div>
    </aside>

    <main class="page">
      <header class="page-header">
        <h1 class="page-title">{{ FOLDER_LABELS[folder] }}</h1>
        <span v-if="unread > 0" class="unread-count">{{ unread }} unread</span>
      </header>

      <Tabs :model-value="folder" :items="FOLDER_OPTIONS" aria-label="Folders" @update:model-value="setFolder" />

      <div class="toolbar">
        <div class="toolbar-group">
          <Checkbox :model-value="allChecked" aria-label="Select all" @update:model-value="checkAll" />
          <Button :disabled="checked.length === 0" @click="markRead(checked)">Mark read</Button>
          <Button :disabled="checked.length === 0" variant="danger" @click="remove(checked)">
            {{ folder === "trash" ? "Delete forever" : "Move to trash" }}
          </Button>
        </div>
        <div class="search">
          <TextInput v-model="query" aria-label="Search mail" placeholder="Search" />
        </div>
      </div>

      <div class="split">
        <MessageList v-model:selected="selected" :messages="visible" :open-id @open="open" />
        <ReadingPane
          :message="openMessage"
          :trashed="folder === 'trash'"
          @reply="draft = replyDraft($event)"
          @remove="remove([$event.id])"
        />
      </div>
    </main>

    <ComposeDialog :draft @close="draft = null" />
  </div>
</template>

<style scoped>
.mail {
  display: grid;
  grid-template-columns: 13rem minmax(0, 1fr);
  /* Fills the window under the page's chrome (the examples app sets its size; none in tests). */
  min-block-size: calc(100dvh - var(--avc-chrome-size, 0px));
  background: var(--avc-color-surface);
  color: var(--avc-color-text);
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
  padding: var(--avc-space-4) var(--avc-space-3);
  border-inline-end: 1px solid var(--avc-color-border);
  background: var(--avc-color-subtle);
}

.account {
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

.sidebar-footer {
  margin-block-start: auto;
}

.page {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
  min-inline-size: 0;
  padding: var(--avc-space-6) clamp(var(--avc-space-4), 4vw, 3rem);
}

.page-header {
  display: flex;
  align-items: baseline;
  gap: var(--avc-space-3);
}

.page-title {
  margin: 0;
  font-size: 2rem;
  line-height: var(--avc-leading-tight);
}

.unread-count {
  color: var(--avc-color-text-muted);
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-3);
}

.toolbar-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
  /* Lines the select-all box up with the rows' boxes. */
  padding-inline-start: var(--avc-space-2);
}

.search {
  inline-size: 16rem;
  max-inline-size: 100%;
}

.split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: start;
  gap: var(--avc-space-4);
}

@container (width < 44rem) {
  .split {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (width < 48rem) {
  .mail {
    grid-template-columns: minmax(0, 1fr);
  }

  .sidebar {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    border-inline-end: 0;
    border-block-end: 1px solid var(--avc-color-border);
  }

  .sidebar-footer {
    margin-block-start: 0;
    margin-inline-start: auto;
  }
}
</style>
