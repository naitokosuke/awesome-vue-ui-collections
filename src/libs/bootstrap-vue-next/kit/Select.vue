<script setup lang="ts">
import { BFormSelect } from "bootstrap-vue-next";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- A native <select>: no popup to teleport. -->
<template>
  <BFormSelect
    :model-value
    :options
    text-field="label"
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
