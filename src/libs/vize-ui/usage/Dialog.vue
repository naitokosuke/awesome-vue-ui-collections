<script setup lang="ts">
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@vizejs/ui/dialog";
import { Input } from "@vizejs/ui/input";
import { ref } from "vue";

const title = ref("Write the docs");
</script>

<template>
  <Dialog>
    <DialogTrigger class="button primary">Edit task</DialogTrigger>
    <DialogPortal>
      <div class="layer">
        <DialogOverlay />
        <DialogContent>
          <DialogTitle class="title">Edit task</DialogTitle>
          <Input v-model="title" aria-label="Title" class="field" />
          <div class="footer">
            <DialogClose class="button">Done</DialogClose>
          </div>
        </DialogContent>
      </div>
    </DialogPortal>
  </Dialog>
  <p>Task: {{ title }}</p>
</template>

<style scoped>
.layer :deep([data-vize-ui="dialog-overlay"]) {
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 0.4);
}

.layer :deep([data-vize-ui="dialog-content"]) {
  position: fixed;
  inset-block-start: 50%;
  inset-inline-start: 50%;
  translate: -50% -50%;
  display: grid;
  gap: calc(var(--space) * 1.5);
  box-sizing: border-box;
  inline-size: min(24rem, 90vw);
  padding: calc(var(--space) * 3);
  border: 0;
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 16px 48px rgb(0 0 0 / 0.3);
  font: inherit;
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
  min-inline-size: 14rem;
  min-block-size: auto;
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
  position: static;
  display: inline-block;
  min-block-size: auto;
  min-inline-size: auto;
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

.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--accent-text);
}

.primary:hover {
  background: color-mix(in oklab, var(--accent) 85%, CanvasText);
}
</style>
