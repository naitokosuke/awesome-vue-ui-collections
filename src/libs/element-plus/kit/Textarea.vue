<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <el-input
    :model-value
    type="textarea"
    :placeholder
    :aria-label="ariaLabel"
    :autosize="{ minRows: 3 }"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
