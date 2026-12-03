<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
const { overlay } = useMountContext();
</script>

<!-- `append-to` falls through to the picker's popper (ElTooltip). Clearing emits null. -->
<template>
  <el-date-picker
    :model-value="modelValue || undefined"
    type="date"
    value-format="YYYY-MM-DD"
    :aria-label="ariaLabel"
    :append-to="overlay"
    @update:model-value="emit('update:modelValue', $event ?? '')"
  />
</template>
