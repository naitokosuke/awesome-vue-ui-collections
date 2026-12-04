<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { RouterLink, RouterView, useRoute } from "vue-router";
import IconArrowLeft from "~icons/lucide/arrow-left";
import IconChevronRight from "~icons/lucide/chevron-right";
import { controls } from "../store";
import TopBar from "../TopBar.vue";
import type { Example } from "./examples";
import { examplePath, type WorkspaceLibrary } from "./kits";

const route = useRoute();

/** Where the page is under `/examples/`, from the parsed params: Examples › Todos › Vuetify. */
const crumbs = computed(() => {
  const { example, lib } = route.params as { example?: Example; lib?: WorkspaceLibrary };
  return [
    { label: "Examples", to: examplePath() },
    ...(example ? [{ label: example.name, to: examplePath(example.id) }] : []),
    ...(example && lib ? [{ label: lib.name, to: examplePath(example.id, lib) }] : []),
  ];
});
/** One level up, none on `/examples/` itself. */
const parent = computed(() => crumbs.value.at(-2));

watchEffect(() => {
  document.title = [...crumbs.value.map((crumb) => crumb.label).reverse(), "awesome-vue-ui-collections"].join(" · ");
});
</script>

<template>
  <div class="shell examples" :class="{ 'is-dark': controls.isDark }">
    <TopBar page="examples" />
    <!-- On every page at the same height, so moving between them moves nothing. -->
    <nav aria-label="Breadcrumb" class="crumbs">
      <RouterLink
        v-if="parent"
        class="up"
        :to="parent.to"
        :aria-label="`Back to ${parent.label}`"
        :title="`Back to ${parent.label}`"
      >
        <IconArrowLeft aria-hidden="true" />
      </RouterLink>
      <span v-else aria-hidden="true" class="up"><IconArrowLeft /></span>
      <ol>
        <li v-for="(crumb, i) in crumbs" :key="crumb.to">
          <IconChevronRight v-if="i > 0" aria-hidden="true" class="separator" />
          <span v-if="i === crumbs.length - 1" aria-current="page">{{ crumb.label }}</span>
          <RouterLink v-else :to="crumb.to">{{ crumb.label }}</RouterLink>
        </li>
      </ol>
    </nav>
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

.crumbs {
  position: sticky;
  inset-block-start: var(--avc-topbar-size);
  z-index: 9;
  display: flex;
  align-items: center;
  gap: var(--avc-space-3);
  box-sizing: border-box;
  block-size: var(--avc-crumbs-size);
  padding: 0 var(--avc-space-6);
  border-block-end: 1px solid var(--avc-color-border);
  background: var(--avc-color-bg);
  font-size: var(--avc-text-sm);

  & ol {
    display: flex;
    align-items: center;
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & li {
    display: flex;
    align-items: center;
    min-inline-size: 0;
    white-space: nowrap;
  }

  & li > a,
  & li > [aria-current] {
    padding: var(--avc-space-1) var(--avc-space-2);
    border-radius: var(--avc-radius-sm);
  }

  & li > a {
    color: var(--avc-color-text-muted);
    text-decoration: none;

    &:hover {
      background: var(--avc-color-subtle);
      color: var(--avc-color-text);
    }

    &:focus-visible {
      outline: var(--avc-focus-ring);
      outline-offset: 0;
    }
  }

  & [aria-current] {
    overflow: hidden;
    color: var(--avc-color-text);
    font-weight: var(--avc-weight-semibold);
    text-overflow: ellipsis;
  }
}

.separator {
  flex: none;
  color: var(--avc-color-text-muted);
}

/* The back button, shown disabled at the top, so the trail always starts at the same place. */
.up {
  display: grid;
  flex: none;
  place-items: center;
  box-sizing: border-box;
  inline-size: 1.75rem;
  block-size: 1.75rem;
  padding: 0;
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-sm);

  span& {
    color: var(--avc-color-text-muted);
    opacity: 0.4;
  }

  a& {
    color: var(--avc-color-text);

    &:hover {
      background: var(--avc-color-subtle);
    }

    &:focus-visible {
      outline: var(--avc-focus-ring);
      outline-offset: 2px;
    }
  }
}

@media (width < 40rem) {
  .crumbs {
    padding-inline: var(--avc-space-4);
  }
}
</style>
