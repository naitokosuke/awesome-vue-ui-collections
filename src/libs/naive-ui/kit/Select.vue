<script setup lang="ts">
import { type ComponentPublicInstance, useTemplateRef } from "vue";
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";
import { useControlLabel } from "./useControlLabel";

const props = defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();
useControlLabel(useTemplateRef<ComponentPublicInstance>("select"), "[tabindex]", () => props.ariaLabel);
</script>

<template>
  <n-select ref="select" :value="modelValue" :options :to="overlay" @update:value="emit('update:modelValue', $event)" />
</template>
