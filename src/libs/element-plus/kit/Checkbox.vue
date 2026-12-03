<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <el-checkbox :model-value :aria-label="ariaLabel" @update:model-value="emit('update:modelValue', !!$event)" />
</template>
