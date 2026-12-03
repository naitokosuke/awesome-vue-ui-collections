<script setup lang="ts">
import { Select } from "akaza-ui";
import { computed } from "vue";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

const props = defineProps<KitSelectProps>();
// Akaza UI's SelectOption has an index signature, which an interface (KitOption) doesn't satisfy.
const items = computed(() => props.options.map((option) => ({ ...option })));
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- Select has no teleport option: its listbox is positioned in place, under the trigger. -->
<template>
  <Select
    class="ak-kit-select"
    :model-value
    :options="items"
    :aria-label="ariaLabel"
    :ui="{ trigger: 'hk-control hk-trigger', icon: 'hk-chevron', content: 'hk-popup hk-listbox', option: 'hk-option' }"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>

<style>
[data-lib="akaza-ui"] .ak-kit-select {
  position: relative;
  inline-size: 100%;
}

[data-lib="akaza-ui"] .ak-kit-select .hk-option {
  &[data-akaza-highlighted] {
    background: var(--hl-hover);
  }

  &[data-akaza-state="checked"] {
    font-weight: 600;
  }
}
</style>
