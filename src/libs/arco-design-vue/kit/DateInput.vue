<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
const { overlay } = useMountContext();
</script>

<!-- Clearing emits undefined. -->
<template>
  <a-date-picker
    :model-value="modelValue || undefined"
    value-format="YYYY-MM-DD"
    :input-props="{ 'aria-label': ariaLabel }"
    :popup-container="overlay"
    @update:model-value="emit('update:modelValue', $event ? String($event) : '')"
  />
</template>
