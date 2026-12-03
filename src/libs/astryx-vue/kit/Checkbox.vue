<script setup lang="ts">
import { CheckboxInput } from "@astryx-vue/core/CheckboxInput";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <CheckboxInput
    :model-value
    :label="ariaLabel"
    is-label-hidden
    @update:model-value="emit('update:modelValue', $event === true)"
  />
</template>
