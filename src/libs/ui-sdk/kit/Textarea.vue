<script setup lang="ts">
import { Textarea } from "@ui-sdk/vue/textarea";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <Textarea
    class="hk-control hk-field hk-textarea"
    :value="modelValue"
    :placeholder
    :aria-label="ariaLabel"
    rows="3"
    @update:value="emit('update:modelValue', $event)"
  />
</template>
