<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <v-text-field
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    density="compact"
    hide-details
    variant="outlined"
    @update:model-value="emit('update:modelValue', $event)"
    @keydown.enter="emit('submit')"
  />
</template>
