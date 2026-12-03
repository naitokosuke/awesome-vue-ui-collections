<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <el-input
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', $event)"
    @keydown.enter="emit('submit')"
  />
</template>
