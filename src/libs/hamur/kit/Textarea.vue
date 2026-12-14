<script setup lang="ts">
import { TextareaAutosize } from "@hamur/ui-vue/textarea-autosize";
import type { KitTextareaEmits, KitTextareaProps } from "../../kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <TextareaAutosize
    class="hk-control hk-field hk-textarea"
    :value="modelValue"
    :placeholder
    :aria-label="ariaLabel"
    :min-rows="3"
    @update:value="emit('update:modelValue', $event)"
  />
</template>
