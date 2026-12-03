<script setup lang="ts">
import { Select } from "@vuetify/v0";
import { computed } from "vue";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

const props = defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
// Select.Value shows the raw value; the trigger shows the option's label instead.
const label = computed(() => props.options.find((option) => option.value === props.modelValue)?.label);
</script>

<!--
  Select.Content is a native [popover] (top layer, anchor positioned), so it stays in place: inside
  a modal <dialog>, teleporting it out would leave it inert. In place is already inside the scope.
-->
<template>
  <Select.Root :model-value mandatory @update:model-value="emit('update:modelValue', String($event))">
    <Select.Activator class="hk-control hk-trigger" :label="ariaLabel">
      <span>{{ label }}</span>
      <Select.Cue class="hk-chevron">▾</Select.Cue>
    </Select.Activator>
    <Select.Content class="hk-popup hk-listbox v0-kit-listbox">
      <Select.Item v-for="option in options" :key="option.value" class="hk-option" :value="option.value">
        {{ option.label }}
      </Select.Item>
    </Select.Content>
  </Select.Root>
</template>

<!-- position / position-area / margin come inline from v0's popover adapter. -->
<style>
[data-lib="vuetify0"] .v0-kit-listbox {
  min-inline-size: anchor-size(width);
  margin-block-start: 4px !important;
}
</style>
