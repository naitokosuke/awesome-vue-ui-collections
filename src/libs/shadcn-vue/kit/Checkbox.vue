<script setup lang="ts">
import { Checkbox } from "../ui/checkbox";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <Checkbox :model-value :aria-label="ariaLabel" @update:model-value="emit('update:modelValue', $event === true)" />
</template>
