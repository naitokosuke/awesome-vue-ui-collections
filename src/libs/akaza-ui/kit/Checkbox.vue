<script setup lang="ts">
import { Checkbox } from "akaza-ui";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <Checkbox
    :model-value
    :aria-label="ariaLabel"
    :ui="{ root: 'hk-checkbox' }"
    @update:model-value="emit('update:modelValue', $event === true)"
  >
    <template #indicator="{ checked }">{{ checked === true ? "✓" : "" }}</template>
  </Checkbox>
</template>
