<script setup lang="ts">
import { computed } from "vue";
import { RouterView, useRoute, useRouter } from "vue-router";
import { KIND_LABELS } from "../board";
import { KINDS } from "../libs/types";
import { controls } from "../store";
import TopBar from "../TopBar.vue";
import { examplePath, workspaceLibraries } from "./kits";

const route = useRoute();
const router = useRouter();

const groups = KINDS.map((kind) => ({ kind, libs: workspaceLibraries.filter((lib) => lib.kind === kind) }));
/** The library shown, by id ("" on the index). */
const current = computed(() => {
  const lib = (route.params as { lib?: { id: string } }).lib;
  return lib?.id ?? "";
});

function go(event: Event) {
  const lib = workspaceLibraries.find((candidate) => candidate.id === (event.target as HTMLSelectElement).value);
  if (lib) router.push(examplePath(lib));
}
</script>

<template>
  <div class="shell examples" :class="{ 'is-dark': controls.isDark }">
    <TopBar page="examples">
      <label class="picker">
        <span class="visually-hidden">Library</span>
        <select :value="current" @change="go">
          <option disabled value="">Pick a library</option>
          <optgroup v-for="group in groups" :key="group.kind" :label="KIND_LABELS[group.kind].name">
            <option v-for="lib in group.libs" :key="lib.id" :value="lib.id">{{ lib.name }}</option>
          </optgroup>
        </select>
      </label>
    </TopBar>
    <!-- Keyed by path: another library is a new app, mounted from scratch. -->
    <RouterView :key="route.path" />
  </div>
</template>

<style scoped>
.examples {
  min-block-size: 100dvh;
  background: var(--avc-color-bg);
  color: var(--avc-color-text);
  font-family: var(--avc-font-sans);
}

.picker select {
  max-inline-size: 12rem;
  min-block-size: var(--avc-target-min);
  padding: var(--avc-space-1) var(--avc-space-2);
  border: 1px solid var(--avc-color-border-control);
  border-radius: var(--avc-radius-sm);
  background: var(--avc-color-surface);
  color: var(--avc-color-text);
  font: inherit;
  font-size: var(--avc-text-sm);

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.visually-hidden {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
