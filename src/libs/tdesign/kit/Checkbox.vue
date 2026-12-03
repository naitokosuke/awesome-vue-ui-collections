<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <t-checkbox v-control-label="ariaLabel" :checked="modelValue" @change="emit('update:modelValue', $event)" />
</template>
