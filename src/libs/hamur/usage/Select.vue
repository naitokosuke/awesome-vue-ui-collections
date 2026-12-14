<script setup lang="ts">
import { Select } from "@hamur/ui-vue/select";
import { ref } from "vue";

const statuses = [
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
];
const status = ref("todo");
</script>

<template>
  <Select.Root v-model:value="status" :items="statuses">
    <Select.Trigger aria-label="Status" class="field">
      <Select.Value />
      <Select.Icon>▾</Select.Icon>
    </Select.Trigger>
    <Select.Portal>
      <Select.Positioner :side-offset="4">
        <Select.Popup class="popup">
          <Select.List>
            <Select.Item v-for="item in statuses" :key="item.value" class="option" :value="item.value">
              <Select.ItemText>{{ item.label }}</Select.ItemText>
            </Select.Item>
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  </Select.Root>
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
  min-inline-size: var(--anchor-width);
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

.option[data-selected] {
  color: var(--accent);
  font-weight: 600;
}
</style>
