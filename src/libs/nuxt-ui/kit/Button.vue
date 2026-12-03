<script setup lang="ts">
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { color: "primary", variant: "solid" },
  secondary: { color: "neutral", variant: "outline" },
  ghost: { color: "neutral", variant: "ghost" },
  danger: { color: "error", variant: "soft" },
} as const;
</script>

<template>
  <UButton v-bind="STYLES[variant]" :disabled :aria-label="ariaLabel" @click="emit('click')"><slot /></UButton>
</template>
