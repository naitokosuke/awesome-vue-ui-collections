<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <var-input
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    textarea
    :rows="3"
    size="small"
    variant="outlined"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
