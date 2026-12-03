<script setup lang="ts">
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- Its options open in a var-menu, which ../index.ts teleports into the overlay host. -->
<template>
  <var-select
    :model-value
    :options
    :aria-label="ariaLabel"
    size="small"
    variant="outlined"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
