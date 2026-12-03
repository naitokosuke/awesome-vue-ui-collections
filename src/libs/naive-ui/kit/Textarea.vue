<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <n-input
    :value="modelValue"
    type="textarea"
    :placeholder
    :input-props="{ 'aria-label': ariaLabel }"
    :autosize="{ minRows: 3 }"
    @update:value="emit('update:modelValue', $event)"
  />
</template>
