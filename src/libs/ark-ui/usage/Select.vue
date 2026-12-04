<script setup lang="ts">
import { createListCollection, Select } from "@ark-ui/vue/select";
import { ref } from "vue";

const status = ref(["todo"]);
const collection = createListCollection({
  items: [
    { label: "To do", value: "todo" },
    { label: "In progress", value: "doing" },
    { label: "Done", value: "done" },
  ],
});
</script>

<template>
  <Select.Root v-model="status" :collection>
    <Select.Control>
      <Select.Trigger aria-label="Status" class="field">
        <Select.ValueText />
        <Select.Indicator>▾</Select.Indicator>
      </Select.Trigger>
    </Select.Control>
    <Teleport to="body">
      <Select.Positioner>
        <Select.Content class="popup">
          <Select.Item v-for="item in collection.items" :key="item.value" class="option" :item>
            <Select.ItemText>{{ item.label }}</Select.ItemText>
          </Select.Item>
        </Select.Content>
      </Select.Positioner>
    </Teleport>
  </Select.Root>
  <p>Status: {{ status[0] }}</p>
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
  min-inline-size: var(--reference-width);
  padding: calc(var(--space) / 2);
  border: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
  outline: none;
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
