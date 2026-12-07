<!--
  A source file, highlighted with Shiki. Until Shiki has it, the plain code shows in the same box and
  lines, so highlighting only recolours it. Long lines wrap: nothing is cut off. With `scroll`, a long
  file (a library's implementation) scrolls in a box of its own rather than running down the page.
-->
<script setup lang="ts">
import { ref, watch } from "vue";
import { controls } from "../../shared/store";
import { highlight } from "./highlight";
import type { Source } from "./sources";

const props = defineProps<{ source: Source; scroll?: boolean }>();

const html = ref<string | null>(null);

watch(
  () => props.source,
  async ({ code, lang }, _old, onCleanup) => {
    let cancelled = false;
    onCleanup(() => (cancelled = true));
    html.value = null;
    const highlighted = await highlight(code, lang);
    if (!cancelled) html.value = highlighted;
  },
  { immediate: true },
);
</script>

<template>
  <figure class="block" :class="{ dark: controls.isDark, scroll }">
    <figcaption class="path">{{ source.path }}</figcaption>
    <div v-if="html" class="code" v-html="html" />
    <pre v-else class="code"><code>{{ source.code }}</code></pre>
  </figure>
</template>

<style scoped>
.block {
  margin: 0;
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-surface);
  overflow: hidden;
}

.path {
  padding: var(--avc-space-2) var(--avc-space-3);
  border-block-end: 1px solid var(--avc-color-border);
  color: var(--avc-color-text-muted);
  font-family: var(--avc-font-mono, ui-monospace, monospace);
  font-size: var(--avc-text-xs, 0.75rem);
}

.code,
.code :deep(pre) {
  margin: 0;
}

.code {
  font-family: var(--avc-font-mono, ui-monospace, monospace);
  font-size: 0.8125rem;
  line-height: 1.6;

  &,
  & :deep(pre) {
    padding: var(--avc-space-3) var(--avc-space-4);
    background: transparent !important;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    tab-size: 2;
  }

  & :deep(pre) {
    padding: 0;
  }

  & :deep(code) {
    font: inherit;
  }

  & :deep(span) {
    color: var(--shiki-light);
  }
}

.scroll .code {
  max-block-size: 36rem;
  overflow: auto;
  overscroll-behavior: contain;
}

.dark .code :deep(span) {
  color: var(--shiki-dark);
}
</style>
