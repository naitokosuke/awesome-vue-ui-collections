<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <var-checkbox v-control-label="ariaLabel" :model-value @update:model-value="emit('update:modelValue', !!$event)" />
</template>
