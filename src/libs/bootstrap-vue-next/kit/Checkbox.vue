<script setup lang="ts">
import { BFormCheckbox } from "bootstrap-vue-next";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <BFormCheckbox :model-value :aria-label="ariaLabel" @update:model-value="emit('update:modelValue', !!$event)" />
</template>
