<script setup lang="ts">
import { RouterLink } from "vue-router";
import { KIND_LABELS } from "../../../board";
import LibraryLogo from "../../../LibraryLogo.vue";
import { KINDS } from "../../../libs/types";
import { examplePath, workspaceLibraries } from "../../kits";

const groups = KINDS.map((kind) => ({ kind, libs: workspaceLibraries.filter((lib) => lib.kind === kind) }));
</script>

<template>
  <main class="index">
    <h1>Examples</h1>
    <p class="muted">
      The same Notion-like task workspace (table, board, list and calendar views), built from each library's own
      components through one shared kit interface.
    </p>
    <section v-for="group in groups" :key="group.kind">
      <h2>{{ KIND_LABELS[group.kind].name }}</h2>
      <ul class="grid">
        <li v-for="lib in group.libs" :key="lib.id">
          <RouterLink class="card" :to="examplePath(lib)">
            <LibraryLogo :lib />
            {{ lib.name }}
          </RouterLink>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.index {
  max-inline-size: 64rem;
  margin: 0 auto;
  padding: var(--avc-space-6);
}

h1 {
  margin: 0 0 var(--avc-space-2);
  font-size: 2rem;
}

h2 {
  margin: var(--avc-space-6) 0 var(--avc-space-3);
  font-size: var(--avc-text-lg);
}

.muted {
  margin: 0;
  color: var(--avc-color-text-muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: var(--avc-space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  padding: var(--avc-space-3);
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-surface);
  color: inherit;
  font-weight: var(--avc-weight-semibold);
  text-decoration: none;

  &:hover {
    border-color: var(--avc-color-border-control);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}
</style>
