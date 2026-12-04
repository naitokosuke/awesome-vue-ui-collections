<script lang="ts">
import { defineBasicLoader } from "vue-router/experimental";
import type { WorkspaceLibrary } from "../../../kits";

/** Loads the library's adapter and kit before the page is shown (the params are already parsed: src/workspace/params). */
export const useExample = defineBasicLoader(async (to) => {
  const { lib } = to.params as { lib: WorkspaceLibrary };
  await Promise.all([lib.load(), lib.loadKit()]);
  return lib;
});
</script>

<script setup lang="ts">
import { type EffectScope, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { useRoute } from "vue-router";
import { controls } from "../../../../store";
import BackLink from "../../../BackLink.vue";
import type { Example } from "../../../examples";
import { examplePath, mountWorkspace } from "../../../kits";

const { data: lib } = useExample();
const example = (useRoute().params as { example: Example }).example;

const scopeEl = useTemplateRef<HTMLElement>("scope");
const error = ref<string | null>(null);
/** The library's app, as an effect scope (not named `scope`: that is the template ref's key). */
let effects: EffectScope | null = null;
let unmounted = false;

function report(cause: unknown) {
  console.error(`[${lib.value.id}]`, cause);
  error.value ??= String(cause);
}

onMounted(async () => {
  document.title = `${lib.value.name} · ${example.name} · Examples · awesome-vue-ui-collections`;
  try {
    effects = await mountWorkspace(lib.value, scopeEl.value!, report);
    if (unmounted) effects.stop();
  } catch (cause) {
    report(cause);
  }
});

onBeforeUnmount(() => {
  unmounted = true;
  effects?.stop();
});
</script>

<template>
  <nav aria-label="Breadcrumb" class="crumbs">
    <BackLink :to="examplePath(example.id)">{{ example.name }}</BackLink>
    <span aria-current="page">{{ lib.name }}</span>
  </nav>
  <p v-if="error" class="error" role="alert">{{ lib.name }} failed: {{ error }}</p>
  <!-- The library's scope: its CSS applies here, its app (the workspace) and popups render here. -->
  <div ref="scope" class="scope" :data-lib="lib.id" v-bind="controls.isDark ? lib.darkAttrs : lib.lightAttrs" />
</template>

<style scoped>
.crumbs {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  padding: 0 var(--avc-space-6);
  border-block-end: 1px solid var(--avc-color-border);
  font-size: var(--avc-text-sm);

  & [aria-current]::before {
    content: "/";
    margin-inline-end: var(--avc-space-2);
    color: var(--avc-color-text-muted);
  }
}

.error {
  margin: 0;
  padding: var(--avc-space-4) var(--avc-space-6);
  color: var(--avc-color-danger);
}

.scope {
  color-scheme: normal;
}
</style>
