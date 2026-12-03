<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <v-textarea
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    auto-grow
    density="compact"
    hide-details
    rows="3"
    variant="outlined"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
