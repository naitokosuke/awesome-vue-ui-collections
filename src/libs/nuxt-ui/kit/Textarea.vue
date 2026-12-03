<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <UTextarea
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    :rows="3"
    autoresize
    class="w-full"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
