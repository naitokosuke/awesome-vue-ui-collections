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
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<template>
  <SelectRoot :model-value @update:model-value="emit('update:modelValue', String($event))">
    <SelectTrigger :aria-label="ariaLabel" class="hk-control hk-trigger">
      <SelectValue />
      <SelectIcon class="hk-chevron">▾</SelectIcon>
    </SelectTrigger>
    <SelectPortal>
      <!-- body-lock / outside-pointer-events would restyle <body>. -->
      <SelectContent
        class="hk-popup hk-listbox rk-kit-listbox"
        position="popper"
        :side-offset="4"
        :body-lock="false"
        :disable-outside-pointer-events="false"
      >
        <SelectViewport>
          <SelectItem v-for="option in options" :key="option.value" class="hk-option" :value="option.value">
            <SelectItemText>{{ option.label }}</SelectItemText>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

<style>
[data-lib="reka-ui"] .rk-kit-listbox {
  min-inline-size: var(--reka-select-trigger-width);
}
</style>
