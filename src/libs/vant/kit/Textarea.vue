<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <van-field
    v-control-label="ariaLabel"
    :model-value
    autosize
    rows="3"
    type="textarea"
    :placeholder
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
