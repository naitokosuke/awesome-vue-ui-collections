<script setup lang="ts">
import Textarea from "../ui/Textarea.vue";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <Textarea
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    :rows="3"
    auto-resize
    fluid
    @update:model-value="emit('update:modelValue', $event ?? '')"
  />
</template>
