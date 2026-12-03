<script setup lang="ts">
import { Checkbox, CheckboxIndicator } from "@ui-sdk/vue/checkbox";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <Checkbox
    class="hk-checkbox"
    :checked="modelValue"
    :aria-label="ariaLabel"
    @update:checked="emit('update:modelValue', $event === true)"
  >
    <CheckboxIndicator>✓</CheckboxIndicator>
  </Checkbox>
</template>
