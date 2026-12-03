<script setup lang="ts">
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { color: "primary", variant: "flat" },
  secondary: { color: undefined, variant: "tonal" },
  ghost: { color: undefined, variant: "text" },
  danger: { color: "error", variant: "text" },
} as const;
</script>

<template>
  <v-btn v-bind="STYLES[variant]" :disabled :aria-label="ariaLabel" @click="emit('click')"><slot /></v-btn>
</template>
