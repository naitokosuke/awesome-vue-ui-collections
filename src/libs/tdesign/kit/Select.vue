<script setup lang="ts">
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- Its popup attaches to the overlay host through Root's config. -->
<template>
  <t-select
    v-control-label="ariaLabel"
    :value="modelValue"
    :options
    @change="emit('update:modelValue', String($event))"
  />
</template>
