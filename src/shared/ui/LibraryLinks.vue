<script setup lang="ts">
import IconBookOpen from "~icons/lucide/book-open";
import IconCode from "~icons/lucide/code";
import IconGithub from "~icons/lucide/github";
import IconLayoutDashboard from "~icons/lucide/layout-dashboard";
import IconPackage from "~icons/lucide/package";
import type { Column } from "../board";

const { codeLink = true } = defineProps<{
  lib: Pick<Column, "id" | "kind" | "name" | "docs" | "package" | "github" | "load">;
  /** Off on the code page itself. */
  codeLink?: boolean;
}>();

const base = import.meta.env.BASE_URL;
</script>

<template>
  <!-- External links leave the page: the icons say where to, the tooltip says it opens a new tab. -->
  <span class="links">
    <!-- The library's workspace example (src/features/examples), for libraries with an app of their own. -->
    <a
      v-if="lib.load"
      :href="`${base}examples/todos/${lib.id}/`"
      :title="`${lib.name} example workspace`"
      :aria-label="`${lib.name} example workspace`"
    >
      <IconLayoutDashboard aria-hidden="true" />
    </a>
    <!-- Its code for each part, beside another library of its kind (src/code). -->
    <a
      v-if="lib.load && codeLink"
      :href="`${base}code/?libs=${lib.id}`"
      :title="`${lib.name} code`"
      :aria-label="`${lib.name} code`"
    >
      <IconCode aria-hidden="true" />
    </a>
    <a
      :href="lib.docs"
      rel="noopener noreferrer"
      target="_blank"
      :title="`${lib.name} docs (opens in a new tab)`"
      :aria-label="`${lib.name} docs (opens in a new tab)`"
    >
      <IconBookOpen aria-hidden="true" />
    </a>
    <a
      v-if="lib.package"
      class="npm"
      :href="`https://npmx.dev/package/${lib.package}`"
      rel="noopener noreferrer"
      target="_blank"
      :title="`${lib.package} on npmx.dev (opens in a new tab)`"
      :aria-label="`${lib.package} on npmx.dev (opens in a new tab)`"
    >
      <IconPackage aria-hidden="true" />
    </a>
    <a
      v-if="lib.github"
      :href="lib.github.url"
      rel="noopener noreferrer"
      target="_blank"
      :title="`${lib.github.slug} on GitHub (opens in a new tab)`"
      :aria-label="`${lib.github.slug} on GitHub (opens in a new tab)`"
    >
      <IconGithub aria-hidden="true" />
    </a>
  </span>
</template>

<style scoped>
/* Uses the shell's --avc-* tokens (./tokens.css). */

.links {
  display: flex;
  gap: var(--avc-space-1);
}

/* Icon-only links still get a full-size target. */
a {
  display: grid;
  place-items: center;
  inline-size: var(--avc-target-min);
  block-size: var(--avc-target-min);
  border-radius: var(--avc-radius-sm);
  color: var(--avc-color-text-muted);
  transition:
    background-color 0.15s,
    color 0.15s;

  &:hover {
    background: var(--avc-color-subtle);
    color: var(--avc-color-text);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 0;
  }
}

svg {
  inline-size: 1rem;
  block-size: 1rem;
}
</style>
