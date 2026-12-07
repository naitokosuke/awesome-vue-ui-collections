<!--
  What the usage code renders with one library: the code is compiled and run in a frame of its own
  (`/code/frame/`, ./ResultFrame.vue and ./frame.ts), a window like an app's, so what it opens (a listbox, a
  dialog with its scrim) opens in that frame, and the page's light or dark scheme is the frame's.
  A new library gets a new frame; new code is sent to the one there.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, toRaw, useTemplateRef, watch } from "vue";
import { controls } from "../../shared/store";
import type { WorkspaceLibrary } from "../../shared/kits";
import type { FrameMessage, FrameState } from "./frame";
import { themeVars } from "./theme";

const props = defineProps<{
  lib: WorkspaceLibrary;
  /** The usage code to compile and run in the frame, with its path; none yet, while the frame loads ahead. */
  sent: { source: string; path: string; edited: boolean } | null;
  roomy?: boolean;
}>();
const emit = defineEmits<{ built: [error: string | null] }>();

const frame = useTemplateRef<HTMLIFrameElement>("frame");
const ready = ref(false);
const height = ref<number>();
const error = ref<string | null>(null);

/** A headless library has no look of its own: its usage is styled from the style controls' variables (theme.ts). */
const state = computed<FrameState | null>(() =>
  // Only the library's own code: just after another library is picked, the last one's is still here.
  props.sent?.path.startsWith(`src/libs/${props.lib.id}/`)
    ? {
        lib: props.lib.id,
        ...props.sent,
        dark: controls.isDark,
        vars: props.lib.kind === "headless" ? { ...toRaw(themeVars.value) } : {},
        roomy: props.roomy ?? false,
      }
    : null,
);

watch([state, ready], ([value, isReady], old) => {
  if (!isReady || !value) return;
  if (old?.[0]?.source !== value.source || old?.[0]?.lib !== value.lib) error.value = null;
  frame.value?.contentWindow?.postMessage(value, location.origin);
});

watch(
  () => props.lib.id,
  () => {
    ready.value = false;
    error.value = null;
  },
);

function receive(event: MessageEvent<FrameMessage>) {
  if (event.origin !== location.origin || event.source !== frame.value?.contentWindow) return;
  const message = event.data;
  if (message.type === "ready") ready.value = true;
  else if (message.type === "height") height.value = message.height;
  else if (message.type === "built") emit("built", message.error);
  else error.value ??= message.message;
}
addEventListener("message", receive);
onBeforeUnmount(() => removeEventListener("message", receive));

const base = import.meta.env.BASE_URL;
</script>

<template>
  <div class="preview">
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <iframe
      :key="lib.id"
      ref="frame"
      :src="`${base}code/frame/`"
      :title="`${lib.name} result`"
      class="frame"
      :class="{ roomy }"
      :style="{ blockSize: height ? `${height}px` : undefined, colorScheme: controls.isDark ? 'dark' : 'light' }"
    />
  </div>
</template>

<style scoped>
/* The same dotted canvas the compare page renders its demos on, behind the see-through frame. */
.preview {
  background-color: var(--avc-color-canvas);
  background-image: radial-gradient(circle, var(--avc-color-canvas-dot) 1px, transparent 1.5px);
  background-size: var(--avc-space-4) var(--avc-space-4);
  background-position: var(--avc-space-2) var(--avc-space-2);
}

.error {
  margin: 0;
  padding: var(--avc-space-2) var(--avc-space-3);
  border-block-end: 1px solid var(--avc-color-border);
  color: var(--avc-color-danger);
  font-family: var(--avc-font-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  white-space: pre-wrap;
}

.frame {
  display: block;
  inline-size: 100%;
  block-size: 8rem;
  border: 0;

  &.roomy {
    block-size: 26rem;
  }
}
</style>
