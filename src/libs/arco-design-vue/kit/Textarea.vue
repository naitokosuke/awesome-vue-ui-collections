<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <a-textarea
    :model-value
    :placeholder
    :textarea-attrs="{ 'aria-label': ariaLabel }"
    :auto-size="{ minRows: 3 }"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
