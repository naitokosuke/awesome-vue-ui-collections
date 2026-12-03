<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();
</script>

<template>
  <el-select
    :model-value
    :aria-label="ariaLabel"
    :append-to="overlay"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <el-option v-for="option in options" :key="option.value" :label="option.label" :value="option.value" />
  </el-select>
</template>
