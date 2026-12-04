<script setup lang="ts">
import {
  SelectContent,
  SelectIcon,
  SelectItem,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from "reka-ui";
import { ref } from "vue";

const status = ref("todo");
</script>

<template>
  <SelectRoot v-model="status">
    <SelectTrigger aria-label="Status" class="field">
      <SelectValue />
      <SelectIcon>▾</SelectIcon>
    </SelectTrigger>
    <SelectPortal>
      <SelectContent position="popper" :side-offset="4">
        <div class="popup">
          <SelectViewport>
            <SelectItem class="option" value="todo"><SelectItemText>To do</SelectItemText></SelectItem>
            <SelectItem class="option" value="doing"><SelectItemText>In progress</SelectItemText></SelectItem>
            <SelectItem class="option" value="done"><SelectItemText>Done</SelectItemText></SelectItem>
          </SelectViewport>
        </div>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
  <p>Status: {{ status }}</p>
</template>

<style scoped>
.field {
  display: inline-flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  min-inline-size: 14rem;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 1px solid color-mix(in oklab, CanvasText 25%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
  cursor: pointer;
}

.field:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

.popup {
  min-inline-size: var(--reka-select-trigger-width);
  padding: calc(var(--space) / 2);
  border: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
}

.option {
  padding: calc(var(--space) / 2) var(--space);
  border-radius: calc(var(--radius) / 2);
  outline: none;
  cursor: pointer;
}

.option[data-highlighted] {
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
}

.option[data-state="checked"] {
  color: var(--accent);
  font-weight: 600;
}
</style>
