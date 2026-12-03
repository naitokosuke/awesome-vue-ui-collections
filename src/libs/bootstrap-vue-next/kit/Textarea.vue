<script setup lang="ts">
import { BFormTextarea } from "bootstrap-vue-next";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <BFormTextarea
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    rows="3"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
