<!-- The chrome of every page under `/examples/` (pages/examples/layout.vue): the top bar and the breadcrumb. -->
<script setup lang="ts">
import { computed } from "vue";
import { KIND_LABELS } from "../../shared/board";
import { KINDS } from "../../libs/types";
import { controls } from "../../shared/store";
import TopBar from "../../shared/ui/TopBar.vue";
import { EXAMPLES, examplePath } from "./apps";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs.vue";
import { workspaceLibraries } from "../../shared/kits";
import { travelName, useTravel } from "./travel";

const props = defineProps<{
  /** The example's id, on its pages. */
  example?: string;
  /** The library's id, on its build of the example. */
  lib?: string;
}>();

/**
 * Where the page is under `/examples/`: Examples › Todos › Vuetify. An example's crumb lists the
 * examples, a library's crumb the libraries building that example.
 */
const crumbs = computed((): Crumb[] => {
  const example = EXAMPLES.find(({ id }) => id === props.example);
  const lib = workspaceLibraries.find(({ id }) => id === props.lib);
  return [
    { label: "Examples", to: examplePath() },
    ...(example
      ? [
          {
            label: example.name,
            to: examplePath(example.id),
            travel: travelName.example(example.id),
            menuLabel: "Examples",
            menu: [{ items: EXAMPLES.map((other) => ({ label: other.name, to: examplePath(other.id) })) }],
          },
        ]
      : []),
    ...(example && lib
      ? [
          {
            label: lib.name,
            to: examplePath(example.id, lib),
            travel: travelName.libName(lib.id),
            lib,
            menuLabel: "Libraries",
            menu: KINDS.map((kind) => ({
              title: KIND_LABELS[kind].name,
              items: workspaceLibraries
                .filter((other) => other.kind === kind)
                .map((other) => ({ label: other.name, to: examplePath(example.id, other), lib: other })),
            })),
          },
        ]
      : []),
  ];
});

// The example's name, and a library's logo and name, travel between its card and its crumb.
useTravel();
</script>

<template>
  <div class="shell examples" :class="{ 'is-dark': controls.isDark }">
    <TopBar page="examples" />
    <Breadcrumbs :crumbs />
    <slot />
  </div>
</template>

<style scoped>
.examples {
  /* The chrome above the page, which a full-height page (the workspace) leaves room for. */
  --avc-crumbs-size: 2.75rem;
  --avc-chrome-size: calc(var(--avc-topbar-size) + var(--avc-crumbs-size));
}
</style>
