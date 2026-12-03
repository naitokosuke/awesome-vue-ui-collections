<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ui-sdk/vue/select";
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();
</script>

<!-- The popup opens in the top layer; `container` moves its DOM into the overlay host. -->
<template>
  <Select :value="modelValue" :items="options" @update:value="emit('update:modelValue', String($event))">
    <SelectTrigger :aria-label="ariaLabel" class="hk-control hk-trigger">
      <SelectValue />
      <span aria-hidden="true" class="hk-chevron">▾</span>
    </SelectTrigger>
    <SelectContent class="hk-popup hk-listbox us-kit-listbox" :side-offset="4" :container="overlay">
      <SelectItem v-for="option in options" :key="option.value" class="hk-option" :value="option.value">
        {{ option.label }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>

<style>
[data-lib="ui-sdk"] .us-kit-listbox {
  min-inline-size: var(--anchor-width);
}
</style>
