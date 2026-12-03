<script setup lang="ts">
import { OSelect } from "@oruga-ui/oruga-next";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- OSelect wraps a native <select>: no popup to teleport. -->
<template>
  <o-select
    :model-value
    :options
    :aria-label="ariaLabel"
    expanded
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
