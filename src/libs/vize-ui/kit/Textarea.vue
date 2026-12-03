<script setup lang="ts">
import { Textarea } from "@vizejs/ui/textarea";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <Textarea
    class="hk-control hk-field hk-textarea"
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    :rows="3"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
