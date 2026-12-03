<script setup lang="ts">
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { type: "primary", text: false },
  secondary: { type: undefined, text: false },
  ghost: { type: undefined, text: true },
  danger: { type: "danger", text: true },
} as const;
</script>

<template>
  <el-button v-bind="STYLES[variant]" :disabled :aria-label="ariaLabel" @click="emit('click')"><slot /></el-button>
</template>
