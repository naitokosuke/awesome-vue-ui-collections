<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <t-input
    v-control-label="ariaLabel"
    :value="modelValue"
    :placeholder
    @change="emit('update:modelValue', String($event))"
    @enter="emit('submit')"
  />
</template>
