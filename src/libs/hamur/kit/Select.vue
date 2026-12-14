<script setup lang="ts">
import { Select } from "@hamur/ui-vue/select";
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();
</script>

<!-- modal=false: a modal select locks the page's scroll and blocks pointer events outside it. -->
<template>
  <Select.Root
    :value="modelValue"
    :items="options"
    :modal="false"
    @value-change="emit('update:modelValue', String($event))"
  >
    <Select.Trigger :aria-label="ariaLabel" class="hk-control hk-trigger">
      <Select.Value />
      <Select.Icon class="hk-chevron">▾</Select.Icon>
    </Select.Trigger>
    <Select.Portal :container="overlay">
      <Select.Positioner class="hm-kit-positioner" :side-offset="4" :align-item-with-trigger="false">
        <Select.Popup class="hk-popup hk-listbox hm-kit-listbox">
          <Select.List>
            <Select.Item v-for="option in options" :key="option.value" class="hk-option" :value="option.value">
              <Select.ItemText>{{ option.label }}</Select.ItemText>
            </Select.Item>
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  </Select.Root>
</template>

<style>
[data-lib="hamur"] .hm-kit-positioner {
  z-index: 1100;
}

[data-lib="hamur"] .hm-kit-listbox {
  min-inline-size: var(--anchor-width);
}
</style>
