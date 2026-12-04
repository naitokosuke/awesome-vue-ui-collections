<!--
  The workspace: a Notion-like task database with four views. Written once against the kit
  contract (kit.ts); every library's page renders this same component with its own primitives.
-->
<script setup lang="ts">
import { computed, ref } from "vue";
import { filterTasks, progress, STATUS_OPTIONS, type Status, type View, VIEW_OPTIONS } from "./model";
import { addTask, resetTasks, tasks } from "./state";
import { useKit } from "./useKit";
import BoardView from "./views/BoardView.vue";
import CalendarView from "./views/CalendarView.vue";
import ListView from "./views/ListView.vue";
import TableView from "./views/TableView.vue";
import TaskDialog from "./views/TaskDialog.vue";

defineProps<{ libName: string }>();

const { Button, TextInput, Select, Tabs, Progress } = useKit();

const view = ref<View>("table");
const query = ref("");
const statusFilter = ref<Status | "all">("all");
const newTitle = ref("");
/** The task open in the dialog. */
const openId = ref<string | null>(null);

const FILTER_OPTIONS = [{ value: "all", label: "All statuses" }, ...STATUS_OPTIONS];

const visible = computed(() => filterTasks(tasks, { query: query.value, status: statusFilter.value }));
const done = computed(() => progress(tasks));
const doneCount = computed(() => tasks.filter((task) => task.status === "done").length);

/** Adds a task from the quick-add field; without a title it's "Untitled" and opens for editing. */
function create() {
  const title = newTitle.value.trim();
  const task = addTask({ title: title || "Untitled" });
  newTitle.value = "";
  if (!title) openId.value = task.id;
}

/** From a view's "New" button: an untitled task in that status (or on that day), opened for editing. */
function createIn(fields: { status?: Status; due?: string }) {
  openId.value = addTask({ title: "Untitled", ...fields }).id;
}

const setView = (value: string) => (view.value = value as View);
const setFilter = (value: string) => (statusFilter.value = value as Status | "all");
</script>

<template>
  <div class="workspace">
    <aside aria-label="Workspace" class="sidebar">
      <p class="workspace-name">
        <span aria-hidden="true" class="avatar">{{ libName.charAt(0) }}</span>
        {{ libName }} workspace
      </p>
      <nav aria-label="Pages" class="pages">
        <a aria-current="page" class="page-link" href="#tasks"><span aria-hidden="true">✅</span> Tasks</a>
      </nav>
      <section class="sidebar-section">
        <p class="sidebar-label">{{ doneCount }} of {{ tasks.length }} tasks done</p>
        <Progress :value="done" aria-label="Tasks done" />
      </section>
      <div class="sidebar-footer">
        <Button variant="ghost" @click="resetTasks">Reset sample data</Button>
      </div>
    </aside>

    <main id="tasks" class="page">
      <header class="page-header">
        <p aria-hidden="true" class="page-icon">✅</p>
        <h1 class="page-title">Tasks</h1>
        <p class="page-description">
          A task database built from {{ libName }}'s own components. Every library's workspace is this same page.
        </p>
      </header>

      <Tabs :model-value="view" :items="VIEW_OPTIONS" aria-label="Views" @update:model-value="setView" />

      <div class="toolbar">
        <div class="toolbar-group">
          <div class="field">
            <TextInput v-model="query" aria-label="Search tasks" placeholder="Search" />
          </div>
          <div class="field">
            <Select
              :model-value="statusFilter"
              :options="FILTER_OPTIONS"
              aria-label="Filter by status"
              @update:model-value="setFilter"
            />
          </div>
        </div>
        <div class="toolbar-group">
          <div class="field">
            <TextInput v-model="newTitle" aria-label="New task" placeholder="New task" @submit="create" />
          </div>
          <Button variant="primary" @click="create">Add</Button>
        </div>
      </div>

      <div class="view">
        <TableView v-if="view === 'table'" :tasks="visible" @open="openId = $event" />
        <BoardView
          v-else-if="view === 'board'"
          :tasks="visible"
          @open="openId = $event"
          @create="(status) => createIn({ status })"
        />
        <ListView v-else-if="view === 'list'" :tasks="visible" @open="openId = $event" />
        <CalendarView v-else :tasks="visible" @open="openId = $event" @create="(due) => createIn({ due })" />
      </div>
    </main>

    <TaskDialog :task-id="openId" @close="openId = null" />
  </div>
</template>

<style scoped>
/* Shell tokens (--avc-*, ../tokens.css) for the page around the primitives; the primitives bring
   the library's own look. The font is the library's, inherited from its scope. */

.workspace {
  display: grid;
  grid-template-columns: 15rem minmax(0, 1fr);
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

.workspace-name {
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

.pages {
  display: flex;
  flex-direction: column;
}

.page-link {
  padding: var(--avc-space-1) var(--avc-space-2);
  border-radius: var(--avc-radius-sm);
  color: inherit;
  text-decoration: none;

  &[aria-current="page"] {
    background: var(--avc-color-border);
    font-weight: var(--avc-weight-semibold);
  }
}

.sidebar-section {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
  padding-inline: var(--avc-space-2);
}

.sidebar-label {
  margin: 0;
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.sidebar-footer {
  margin-block-start: auto;
}

.page {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
  min-inline-size: 0;
  padding: var(--avc-space-6) clamp(var(--avc-space-4), 5vw, 4rem);
}

.page-icon {
  margin: 0;
  font-size: 2.5rem;
  line-height: 1;
}

.page-title {
  margin: var(--avc-space-2) 0 var(--avc-space-1);
  font-size: 2rem;
  line-height: var(--avc-leading-tight);
}

.page-description {
  margin: 0;
  color: var(--avc-color-text-muted);
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--avc-space-3);
}

.toolbar-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
}

.field {
  inline-size: 13rem;
  max-inline-size: 100%;
}

@media (width < 48rem) {
  .workspace {
    grid-template-columns: minmax(0, 1fr);
  }

  .sidebar {
    border-inline-end: 0;
    border-block-end: 1px solid var(--avc-color-border);
  }

  .sidebar-footer {
    margin-block-start: 0;
  }
}
</style>
