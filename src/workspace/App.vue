<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { RouterView, useRoute, useRouter } from "vue-router";
import { KIND_LABELS } from "../board";
import { KINDS } from "../libs/types";
import { controls } from "../store";
import TopBar from "../TopBar.vue";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs.vue";
import { type Example, EXAMPLES } from "./examples";
import { examplePath, type WorkspaceLibrary, workspaceLibraries } from "./kits";
import { travelName, useTravel } from "./travel";

const route = useRoute();
const router = useRouter();

/**
 * The URL's route, resolved at once (the parsers are synchronous) for the first page, whose
 * navigation waits on lazy components and loaders: the breadcrumb is complete from the first frame.
 */
const initial = router.resolve(location.pathname.slice(import.meta.env.BASE_URL.length - 1));

/**
 * Where the page is under `/examples/`, from the parsed params: Examples › Todos › Vuetify. An
 * example's crumb lists the examples, a library's crumb the libraries building that example.
 */
const crumbs = computed((): Crumb[] => {
  const { example, lib } = (route.matched.length > 0 ? route : initial).params as {
    example?: Example;
    lib?: WorkspaceLibrary;
  };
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
useTravel(router);

watchEffect(() => {
  document.title = [...crumbs.value.map((crumb) => crumb.label).reverse(), "awesome-vue-ui-collections"].join(" · ");
});
</script>

<template>
  <div class="shell examples" :class="{ 'is-dark': controls.isDark }">
    <TopBar page="examples" />
    <Breadcrumbs :crumbs />
    <!-- Keyed by path: another library is a new app, mounted from scratch. -->
    <RouterView :key="route.path" />
  </div>
</template>

<style scoped>
.examples {
  /* The chrome above the page, which a full-height page (the workspace) leaves room for. */
  --avc-crumbs-size: 2.75rem;
  --avc-chrome-size: calc(var(--avc-topbar-size) + var(--avc-crumbs-size));

  min-block-size: 100dvh;
  background: var(--avc-color-bg);
  color: var(--avc-color-text);
  font-family: var(--avc-font-sans);
}
</style>
