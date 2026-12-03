<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <t-textarea
    v-control-label="ariaLabel"
    :value="modelValue"
    :placeholder
    :autosize="{ minRows: 3 }"
    @change="emit('update:modelValue', String($event))"
  />
</template>
