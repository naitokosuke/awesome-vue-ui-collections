<script setup lang="ts">
import { Dialog, Input } from "@vuetify/v0";
import { ref } from "vue";

const title = ref("Write the docs");
</script>

<template>
  <Dialog.Root>
    <Dialog.Activator class="button primary">Edit task</Dialog.Activator>
    <Dialog.Content class="dialog">
      <Dialog.Title class="title">Edit task</Dialog.Title>
      <Input.Root v-model="title" label="Title">
        <Input.Control class="field" />
      </Input.Root>
      <div class="footer">
        <Dialog.Close class="button">Done</Dialog.Close>
      </div>
    </Dialog.Content>
  </Dialog.Root>
  <p>Task: {{ title }}</p>
</template>

<style scoped>
.dialog {
  position: fixed;
  inset: 50% auto auto 50%;
  translate: -50% -50%;
  display: grid;
  gap: calc(var(--space) * 1.5);
  inline-size: min(24rem, 90vw);
  margin: 0;
  padding: calc(var(--space) * 3);
  border: 0;
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 16px 48px rgb(0 0 0 / 0.3);
}

.dialog:not([open]) {
  display: none;
}

.dialog::backdrop {
  background: rgb(0 0 0 / 0.4);
}

.title {
  margin: 0;
  font-size: 1.125rem;
}

.footer {
  display: flex;
  justify-content: flex-end;
}

.field {
  box-sizing: border-box;
  inline-size: 100%;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 1px solid color-mix(in oklab, CanvasText 25%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
}

.field:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

.button {
  padding: var(--space) calc(var(--space) * 2);
  border: 1px solid color-mix(in oklab, CanvasText 20%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
  cursor: pointer;
}

.button:hover {
  background: color-mix(in oklab, CanvasText 6%, Canvas);
}

.button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--accent-text);
}

.primary:hover {
  background: color-mix(in oklab, var(--accent) 85%, CanvasText);
}
</style>
