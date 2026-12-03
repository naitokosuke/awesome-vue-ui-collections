<script setup lang="ts">
import { TextArea } from "@astryx-vue/core/TextArea";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <TextArea
    :model-value
    :label="ariaLabel"
    is-label-hidden
    :placeholder
    :rows="3"
    width="100%"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
