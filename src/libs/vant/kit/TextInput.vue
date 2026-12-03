<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <van-field
    v-control-label="ariaLabel"
    :model-value
    :placeholder
    @update:model-value="emit('update:modelValue', $event)"
    @keydown.enter="emit('submit')"
  />
</template>
