<script setup lang="ts">
import { type ComponentPublicInstance, useTemplateRef } from "vue";
import { useMountContext } from "../../mount";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";
import { useControlLabel } from "./useControlLabel";

const props = defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
const { overlay } = useMountContext();
useControlLabel(useTemplateRef<ComponentPublicInstance>("picker"), "input", () => props.ariaLabel);
</script>

<template>
  <n-date-picker
    ref="picker"
    :formatted-value="modelValue || null"
    clearable
    type="date"
    value-format="yyyy-MM-dd"
    :to="overlay"
    @update:formatted-value="emit('update:modelValue', $event ?? '')"
  />
</template>
