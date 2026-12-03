<script setup lang="ts">
import { OCheckbox } from "@oruga-ui/oruga-next";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <o-checkbox :model-value :aria-label="ariaLabel" @update:model-value="emit('update:modelValue', !!$event)" />
</template>
