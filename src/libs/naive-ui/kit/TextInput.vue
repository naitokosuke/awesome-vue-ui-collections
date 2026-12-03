<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <n-input
    :value="modelValue"
    :placeholder
    :input-props="{ 'aria-label': ariaLabel }"
    @update:value="emit('update:modelValue', $event)"
    @keydown.enter="emit('submit')"
  />
</template>
