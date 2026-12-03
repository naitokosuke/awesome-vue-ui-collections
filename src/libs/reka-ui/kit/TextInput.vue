<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<!-- Reka UI has no text input primitive. -->
<template>
  <input
    class="hk-control hk-field"
    :value="modelValue"
    :placeholder
    :aria-label="ariaLabel"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    @keydown.enter="emit('submit')"
  >
</template>
