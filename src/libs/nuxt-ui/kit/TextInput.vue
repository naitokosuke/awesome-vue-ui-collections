<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <UInput
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    class="w-full"
    @update:model-value="emit('update:modelValue', String($event))"
    @keydown.enter="emit('submit')"
  />
</template>
