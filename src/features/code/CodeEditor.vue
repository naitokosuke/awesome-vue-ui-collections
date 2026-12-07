<!--
  An editable source file: a textarea whose text is transparent, laid exactly over the same code
  highlighted by Shiki, so typing shows highlighted code with a real caret, selection and undo.
  Tab indents (Escape first to leave the field with Tab), Enter keeps the line's indentation.
-->
<script setup lang="ts">
import { computed } from "vue";
import { controls } from "../../shared/store";
import { highlightSync, loadedHighlighter } from "./highlight";

const code = defineModel<string>({ required: true });
defineProps<{ label: string }>();

const html = computed(() =>
  loadedHighlighter.value ? highlightSync(loadedHighlighter.value, code.value, "vue") : null,
);

let escaped = false;

/** Types `text` at the caret as the browser would, so undo and redo keep working. */
function insert(field: HTMLTextAreaElement, text: string) {
  if (!document.execCommand("insertText", false, text))
    field.setRangeText(text, field.selectionStart, field.selectionEnd, "end");
  code.value = field.value;
}

function onKeydown(event: KeyboardEvent) {
  const field = event.target as HTMLTextAreaElement;
  if (event.key === "Escape") {
    escaped = true;
    return;
  }
  if (event.key === "Tab" && !escaped && !event.shiftKey && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    insert(field, "  ");
  } else if (event.key === "Enter" && !event.isComposing && !event.shiftKey && !event.metaKey && !event.ctrlKey) {
    event.preventDefault();
    const lineStart = field.value.lastIndexOf("\n", field.selectionStart - 1) + 1;
    const indent = /^[ \t]*/.exec(field.value.slice(lineStart))![0];
    insert(field, `\n${indent}`);
  }
  escaped = false;
}
</script>

<template>
  <div class="editor" :class="{ dark: controls.isDark }">
    <!-- What's seen: the highlighted code (plain until Shiki loads). A trailing newline keeps a last empty line's height. -->
    <div v-if="html" aria-hidden="true" class="layer" v-html="html" />
    <pre v-else aria-hidden="true" class="layer">{{ `${code}\n` }}</pre>
    <textarea
      v-model="code"
      class="layer input"
      :aria-label="label"
      autocapitalize="off"
      autocomplete="off"
      spellcheck="false"
      wrap="soft"
      @keydown="onKeydown"
    />
  </div>
</template>

<style scoped>
.editor {
  position: relative;
  font-family: var(--avc-font-mono, ui-monospace, monospace);
  font-size: 0.8125rem;
  line-height: 1.6;
}

/* Both layers wrap the same text the same way, so every glyph sits under its caret position. */
.layer,
.layer :deep(pre) {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent !important;
  font: inherit;
  letter-spacing: normal;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
}

.layer {
  padding: var(--avc-space-3) var(--avc-space-4);

  & :deep(code) {
    font: inherit;
  }

  & :deep(span) {
    color: var(--shiki-light);
  }

  & :deep(.line:last-child)::after {
    content: "\a";
  }
}

.dark .layer :deep(span) {
  color: var(--shiki-dark);
}

.input {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  overflow: hidden;
  resize: none;
  color: transparent;
  caret-color: var(--avc-color-text);
  outline: none;

  &::selection {
    background: color-mix(in oklab, var(--avc-color-text) 22%, transparent);
    color: transparent;
  }
}
</style>
