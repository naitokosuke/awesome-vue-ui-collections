<script lang="ts">
import { defineBasicLoader } from "vue-router/experimental";
import type { Example } from "../../../examples";
import type { WorkspaceLibrary } from "../../../kits";

/** Loads the library's adapter and kit and the example's app before the page is shown (the params are already parsed: src/workspace/params). */
export const useExample = defineBasicLoader(async (to) => {
  const { example, lib } = to.params as { example: Example; lib: WorkspaceLibrary };
  await Promise.all([lib.load(), lib.loadKit(), example.load()]);
  return { example, lib };
});
</script>

<script setup lang="ts">
import { computed, type EffectScope, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { controls } from "../../../../store";
import { mountExample } from "../../../kits";

const { data } = useExample();
const lib = computed(() => data.value.lib);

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
  try {
    effects = await mountExample(lib.value, data.value.example, scopeEl.value!, report);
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

/* Holds the workspace's height before its app renders, so nothing below the chrome jumps. */
.scope {
  min-block-size: calc(100dvh - var(--avc-chrome-size));
  color-scheme: normal;
  /* The example is the library's UI, not the site's: in a UI font, as an app would be. */
  font-family: var(--avc-font-sans);
  line-height: normal;
}
</style>
