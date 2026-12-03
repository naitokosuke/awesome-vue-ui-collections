<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<!-- Akaza UI has no textarea primitive. -->
<template>
  <textarea
    class="hk-control hk-field hk-textarea"
    :value="modelValue"
    :placeholder
    :aria-label="ariaLabel"
    rows="3"
    @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>
