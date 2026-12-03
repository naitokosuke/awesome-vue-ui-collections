<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <a-input
    :model-value
    :placeholder
    :input-attrs="{ 'aria-label': ariaLabel }"
    @update:model-value="emit('update:modelValue', $event)"
    @press-enter="emit('submit')"
  />
</template>
