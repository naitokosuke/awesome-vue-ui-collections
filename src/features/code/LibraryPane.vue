<!--
  One library's column: what its code for the part renders and, under it, that code (its usage file,
  editable and compiled in the browser as it's typed). For Setup, how its docs say to install it in a Vite + Vue app.
  Its head, result and code are rows of the page's grid, so both columns' results line up.
-->
<script setup lang="ts">
import { computed, ref, shallowRef, watch } from "vue";
import IconBookOpen from "~icons/lucide/book-open";
import IconCode from "~icons/lucide/code";
import IconGithub from "~icons/lucide/github";
import { groups } from "../../shared/board";
import LibraryLinks from "../../shared/ui/LibraryLinks.vue";
import LibraryLogo from "../../shared/ui/LibraryLogo.vue";
import type { WorkspaceLibrary } from "../../shared/kits";
import CodeBlock from "./CodeBlock.vue";
import CodeEditor from "./CodeEditor.vue";
import Implementation from "./Implementation.vue";
import { type Compiled, compileSfc, describe } from "./compile";
import { drafts } from "./drafts";
import Preview from "./Preview.vue";
import { licenseOf, refsOf } from "../../libs/refs";
import { countLines, loadSetup, loadUsage, type Source, type Subject } from "./sources";

const libId = defineModel<string>("lib", { required: true });
const props = defineProps<{
  /** The libraries it can show: those of the kind being compared. */
  libraries: WorkspaceLibrary[];
  subject: Subject;
  index: number;
}>();

/** Its row of the libraries table: its version and links. */
const column = computed(() =>
  groups.flatMap((group) => group.columns).find((candidate) => candidate.id === libId.value)!,
);
/** The library's components the code uses, with their docs and source (none for Setup). */
const refs = computed(() =>
  shownSubject.value === "Setup"
    ? []
    : refsOf(libId.value, shownSubject.value, column.value.version, column.value.release?.latest ?? null),
);
/** The component whose implementation is open under the code, by name; closed on another library or part. */
const opened = ref<string | null>(null);
const openedRef = computed(() => refs.value.find((candidate) => candidate.name === opened.value && candidate.source));
watch([libId, () => props.subject], () => (opened.value = null));

/** The parts that open something over themselves, which their result frame makes room for. */
const ROOMY: Subject[] = ["Select", "DateInput", "Dialog"];

const lib = computed(() => props.libraries.find((candidate) => candidate.id === libId.value)!);

/**
 * What the pane shows: the part, and its usage file (null when the library has none for it) or the
 * setup files; undefined until the first has loaded. A new part replaces the last one only once it
 * has loaded, so switching never shows an empty pane in between.
 */
const shown = shallowRef<{ subject: Subject; usage: Source | null; setup: Source[] }>();
const usage = computed(() => shown.value?.usage);
const setup = computed(() => shown.value?.setup ?? []);
const shownSubject = computed(() => shown.value?.subject ?? props.subject);

watch(
  [libId, () => props.subject],
  async ([id, subject], _old, onCleanup) => {
    let cancelled = false;
    onCleanup(() => (cancelled = true));
    const loaded =
      subject === "Setup"
        ? { subject, usage: null, setup: await loadSetup(id) }
        : { subject, usage: await loadUsage(id, subject), setup: [] };
    if (!cancelled) shown.value = loaded;
  },
  { immediate: true },
);

const code = computed({
  get: () => (usage.value ? (drafts[usage.value.path] ?? usage.value.code) : ""),
  set: (value) => {
    if (usage.value) drafts[usage.value.path] = value;
  },
});
const edited = computed(() => !!usage.value && (drafts[usage.value.path] ?? usage.value.code) !== usage.value.code);
const lines = computed(() =>
  shownSubject.value === "Setup"
    ? setup.value.reduce((sum, source) => sum + countLines(source.code), 0)
    : usage.value
      ? countLines(code.value)
      : null,
);

function reset() {
  if (usage.value) delete drafts[usage.value.path];
}

// The code the result runs: a new file at once, an edit a moment after typing stops. The frame
// compiles it; while it doesn't compile, the last good build stays, with the error in the code's card.
const sent = ref<{ source: string; path: string; edited: boolean } | null>(null);
const compileError = ref<string | null>(null);
watch([code, () => usage.value?.path], async ([source, path], old, onCleanup) => {
  // With no usage (Setup, or a part the library lacks), the frame stays as it is, hidden, so coming
  // back to a part reuses it rather than loading a new one.
  if (!path) compileError.value = null;
  else if (old?.[1] !== path) {
    sent.value = { source, path, edited: edited.value };
    compileError.value = null;
  } else {
    let cancelled = false;
    onCleanup(() => (cancelled = true));
    await new Promise((resolve) => setTimeout(resolve, 250));
    if (!cancelled) sent.value = { source, path, edited: edited.value };
  }
});
</script>

<template>
  <section :aria-label="lib.name" class="pane">
    <header class="head">
      <LibraryLogo :lib />
      <select v-model="libId" :aria-label="`Library ${index + 1}`" class="picker">
        <option v-for="candidate in libraries" :key="candidate.id" :value="candidate.id">
          {{ candidate.name }}
        </option>
      </select>
      <span v-if="lines !== null" class="lines">{{ lines }} lines</span>
      <LibraryLinks :lib="column" :code-link="false" />
    </header>

    <!-- Kept while it's hidden (Setup, or a part the library lacks), so it's ready when a part is shown. -->
    <div v-show="usage" class="card result">
      <div class="card-head"><span class="result-label">Result</span></div>
      <Preview :lib :sent :roomy="ROOMY.includes(shownSubject)" @built="compileError = $event" />
    </div>

    <div v-if="shownSubject === 'Setup'" class="stack">
      <CodeBlock v-for="source in setup" :key="source.path" :source />
    </div>
    <div v-else-if="usage" class="card">
      <div class="card-head">
        <span class="file">{{ usage.path }}</span>
        <span v-if="edited" class="badge">Edited</span>
        <button v-if="edited" type="button" class="reset" @click="reset">Reset</button>
      </div>
      <CodeEditor v-model="code" :label="`${lib.name} code, ${usage.path}`" />
      <p v-if="compileError" class="compile-error" role="alert">{{ compileError }}</p>
      <footer v-if="refs.length" class="refs">
        <span class="refs-label">uses</span>
        <ul>
          <li v-for="ref in refs" :key="ref.name">
            <button
              v-if="ref.source"
              type="button"
              class="name"
              :aria-expanded="opened === ref.name"
              :title="`${opened === ref.name ? 'Hide' : 'Show'} how ${ref.name} is implemented`"
              @click="opened = opened === ref.name ? null : ref.name"
            >
              <code>{{ ref.name }}</code><IconCode aria-hidden="true" />
            </button>
            <code v-else>{{ ref.name }}</code>
            <a
              v-if="ref.docs"
              :href="ref.docs"
              rel="noopener noreferrer"
              target="_blank"
              :title="`${ref.name} docs (opens in a new tab)`"
              :aria-label="`${ref.name} docs (opens in a new tab)`"
            ><IconBookOpen aria-hidden="true" /></a>
            <a
              v-if="ref.source"
              :href="ref.source"
              rel="noopener noreferrer"
              target="_blank"
              :title="`${ref.name} source on GitHub (opens in a new tab)`"
              :aria-label="`${ref.name} source on GitHub (opens in a new tab)`"
            ><IconGithub aria-hidden="true" /></a>
          </li>
        </ul>
      </footer>
      <Implementation v-if="openedRef" :component="openedRef" :license="licenseOf(libId, column.version)" />
    </div>
    <p v-else-if="usage === null" class="card none">
      {{ lib.name }} has no {{ shownSubject.replace(/(?<=[a-z])(?=[A-Z])/g, " ").toLowerCase() }} component.
      <a :href="lib.docs" rel="noopener noreferrer" target="_blank">See what it has</a>
    </p>
    <div v-else />
  </section>
</template>

<style scoped>
.pane {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  gap: var(--avc-space-3);
  min-inline-size: 0;
}

/* Its links go under the name when the column is too narrow for both. */
.head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
  min-block-size: var(--avc-target-min);
}

/* The library's name is the picker: it opens a list of every library, by kind. */
.picker {
  min-inline-size: 0;
  margin-inline-start: calc(var(--avc-space-1) * -1);
  padding: var(--avc-space-1);
  border: 1px solid transparent;
  border-radius: var(--avc-radius-sm);
  background: none;
  color: inherit;
  font: inherit;
  font-size: var(--avc-text-md);
  font-weight: var(--avc-weight-semibold);
  cursor: pointer;

  &:hover {
    border-color: var(--avc-color-border);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.lines {
  margin-inline-start: auto;
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.stack {
  display: grid;
  gap: var(--avc-space-3);
  align-content: start;
}

.card {
  align-self: start;
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-surface);
  overflow: hidden;
}

.card-head {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  min-block-size: 2.5rem;
  padding: 0 var(--avc-space-3);
  border-block-end: 1px solid var(--avc-color-border);
}

.file {
  min-inline-size: 0;
  overflow: hidden;
  color: var(--avc-color-text-muted);
  font-family: var(--avc-font-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.badge {
  padding: 0 var(--avc-space-2);
  border: 1px solid var(--avc-color-border-control);
  border-radius: var(--avc-radius-full);
  font-size: 0.6875rem;
  line-height: 1.5;
}

.reset {
  margin-inline-start: auto;
  padding: var(--avc-space-1) var(--avc-space-2);
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-sm);
  background: var(--avc-color-bg);
  color: var(--avc-color-text);
  font: inherit;
  font-size: 0.75rem;
  cursor: pointer;

  &:hover {
    border-color: var(--avc-color-border-control);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.compile-error {
  margin: 0;
  padding: var(--avc-space-2) var(--avc-space-4);
  border-block-start: 1px solid var(--avc-color-border);
  color: var(--avc-color-danger);
  font-family: var(--avc-font-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  white-space: pre-wrap;
}

/* The library's components the code uses, each with its docs and its implementation on GitHub. */
.refs {
  display: flex;
  align-items: baseline;
  gap: var(--avc-space-3);
  padding: var(--avc-space-2) var(--avc-space-3);
  border-block-start: 1px solid var(--avc-color-border);
  font-size: var(--avc-text-sm);

  & ul {
    display: flex;
    flex-wrap: wrap;
    gap: var(--avc-space-1) var(--avc-space-4);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & li {
    display: inline-flex;
    align-items: center;
    gap: var(--avc-space-1);
  }

  & code {
    font-family: var(--avc-font-mono);
  }

  /* A component with a source opens its implementation under the code. */
  & .name {
    display: inline-flex;
    align-items: center;
    gap: var(--avc-space-2);
    min-block-size: var(--avc-target-min);
    padding: 0 var(--avc-space-2);
    border: 1px solid var(--avc-color-border);
    border-radius: var(--avc-radius-sm);
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;

    & svg {
      color: var(--avc-color-text-muted);
    }

    &:hover {
      border-color: var(--avc-color-border-control);
    }

    &[aria-expanded="true"] {
      border-color: var(--avc-color-text);
      background: var(--avc-color-subtle);
    }

    &:focus-visible {
      outline: var(--avc-focus-ring);
      outline-offset: 2px;
    }
  }

  & a {
    display: inline-grid;
    place-items: center;
    inline-size: var(--avc-target-min);
    block-size: var(--avc-target-min);
    border-radius: var(--avc-radius-sm);
    color: var(--avc-color-text-muted);

    &:hover {
      background: var(--avc-color-subtle);
      color: var(--avc-color-text);
    }

    &:focus-visible {
      outline: var(--avc-focus-ring);
      outline-offset: 0;
    }
  }
}

.refs-label {
  flex: none;
  color: var(--avc-color-text-muted);
}

.result-label {
  color: var(--avc-color-text-muted);
  font-size: 0.75rem;
}

/* A part the library has no component for: said plainly, with where to see what it does have. */
.none {
  margin: 0;
  padding: var(--avc-space-6) var(--avc-space-4);
  border-style: dashed;
  background: none;
  color: var(--avc-color-text-muted);
  text-align: center;

  & a {
    color: var(--avc-color-text);
    text-underline-offset: 2px;
  }
}
</style>
