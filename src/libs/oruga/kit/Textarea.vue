<script setup lang="ts">
import { OInput } from "@oruga-ui/oruga-next";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <o-input
    :model-value
    type="textarea"
    :placeholder
    :aria-label="ariaLabel"
    expanded
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
