<script setup lang="ts">
import { Dialog } from "@ark-ui/vue/dialog";
import { Field } from "@ark-ui/vue/field";
import { ref } from "vue";

const title = ref("Write the docs");
</script>

<template>
  <Dialog.Root>
    <Dialog.Trigger class="button primary">Edit task</Dialog.Trigger>
    <Teleport to="body">
      <Dialog.Backdrop class="backdrop" />
      <Dialog.Positioner>
        <Dialog.Content class="dialog">
          <Dialog.Title class="title">Edit task</Dialog.Title>
          <Field.Root>
            <Field.Input v-model="title" aria-label="Title" class="field" />
          </Field.Root>
          <div class="footer">
            <Dialog.CloseTrigger class="button">Done</Dialog.CloseTrigger>
          </div>
        </Dialog.Content>
      </Dialog.Positioner>
    </Teleport>
  </Dialog.Root>
  <p>Task: {{ title }}</p>
</template>

<style scoped>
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

.backdrop {
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 0.4);
}

.dialog {
  position: fixed;
  inset-block-start: 50%;
  inset-inline-start: 50%;
  translate: -50% -50%;
  display: grid;
  gap: calc(var(--space) * 1.5);
  inline-size: min(24rem, 90vw);
  padding: calc(var(--space) * 3);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 16px 48px rgb(0 0 0 / 0.3);
}

.dialog[hidden] {
  display: none;
}

.title {
  margin: 0;
  font-size: 1.125rem;
}

.footer {
  display: flex;
  justify-content: flex-end;
}
</style>
