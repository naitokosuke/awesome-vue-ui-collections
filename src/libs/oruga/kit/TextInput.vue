<script setup lang="ts">
import { OInput } from "@oruga-ui/oruga-next";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <o-input
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    expanded
    @update:model-value="emit('update:modelValue', String($event))"
    @keydown.enter="emit('submit')"
  />
</template>
