<script setup lang="ts">
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- Its value is formatted as `format`, YYYY-MM-DD by default; cleared, it's "". -->
<template>
  <t-date-picker
    v-control-label="ariaLabel"
    :value="modelValue"
    clearable
    @change="emit('update:modelValue', String($event ?? ''))"
  />
</template>
