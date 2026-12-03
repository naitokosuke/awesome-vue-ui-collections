<script setup lang="ts">
import { CheckboxIndicator, CheckboxRoot } from "reka-ui";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <CheckboxRoot
    class="hk-checkbox"
    :model-value
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', $event === true)"
  >
    <CheckboxIndicator>✓</CheckboxIndicator>
  </CheckboxRoot>
</template>
