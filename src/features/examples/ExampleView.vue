<!-- `/examples/<example>/<lib>/`: one library's build of one example. -->
<script setup lang="ts">
import { type EffectScope, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { controls } from "../../shared/store";
import { exampleOf } from "./apps";
import { mountExample, workspaceLibraryOf } from "../../shared/kits";

const props = defineProps<{ example: string; lib: string }>();
const example = exampleOf(props.example);
const lib = workspaceLibraryOf(props.lib);

const scopeEl = useTemplateRef<HTMLElement>("scope");
const error = ref<string | null>(null);
/** The library's app, as an effect scope (not named `scope`: that is the template ref's key). */
let effects: EffectScope | null = null;
let unmounted = false;

function report(cause: unknown) {
  console.error(`[${lib.id}]`, cause);
  error.value ??= String(cause);
}

onMounted(async () => {
  try {
    effects = await mountExample(lib, example, scopeEl.value!, report);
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
