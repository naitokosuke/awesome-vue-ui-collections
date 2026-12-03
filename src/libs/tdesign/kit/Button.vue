<script setup lang="ts">
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { theme: "primary", variant: "base" },
  secondary: { theme: "default", variant: "outline" },
  ghost: { theme: "default", variant: "text" },
  danger: { theme: "danger", variant: "text" },
} as const;
</script>

<template>
  <t-button v-bind="STYLES[variant]" :disabled :aria-label="ariaLabel" @click="emit('click')"><slot /></t-button>
</template>
