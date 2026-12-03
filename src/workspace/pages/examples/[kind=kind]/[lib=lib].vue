<script lang="ts">
import { defineBasicLoader, reroute } from "vue-router/experimental";
import { examplePath, type WorkspaceLibrary } from "../../../kits";

/**
 * Loads the library's adapter and kit before the page is shown. The params are already parsed
 * (src/workspace/params): a library under another kind's path is sent to its own.
 */
export const useExample = defineBasicLoader(async (to) => {
  const { kind, lib } = to.params as { kind: string; lib: WorkspaceLibrary };
  if (lib.kind !== kind) reroute(examplePath(lib));
  await Promise.all([lib.load(), lib.loadKit()]);
  return lib;
});
</script>

<script setup lang="ts">
import { type EffectScope, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { controls } from "../../../../store";
import { mountWorkspace } from "../../../kits";

const { data: lib } = useExample();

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
  document.title = `${lib.value.name} · Examples · awesome-vue-ui-collections`;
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
  <p v-if="error" class="error" role="alert">{{ lib.name }} failed: {{ error }}</p>
  <!-- The library's scope: its CSS applies here, its app (the workspace) and popups render here. -->
  <div ref="scope" class="scope" :data-lib="lib.id" v-bind="controls.isDark ? lib.darkAttrs : lib.lightAttrs" />
</template>

<style scoped>
.error {
  margin: 0;
  padding: var(--avc-space-4) var(--avc-space-6);
  color: var(--avc-color-danger);
}

.scope {
  color-scheme: normal;
}
</style>
