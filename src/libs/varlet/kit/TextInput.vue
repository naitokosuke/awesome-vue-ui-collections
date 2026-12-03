<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <var-input
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    size="small"
    variant="outlined"
    @update:model-value="emit('update:modelValue', $event)"
    @keydown.enter="emit('submit')"
  />
</template>
