<script setup lang="ts">
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { type: "primary" },
  secondary: { type: "default" },
  ghost: { type: "default", quaternary: true },
  danger: { type: "error", secondary: true },
} as const;
</script>

<template>
  <n-button v-bind="STYLES[variant]" :disabled :aria-label="ariaLabel" @click="emit('click')"><slot /></n-button>
</template>
