<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <n-checkbox :checked="modelValue" :aria-label="ariaLabel" @update:checked="emit('update:modelValue', $event)" />
</template>
