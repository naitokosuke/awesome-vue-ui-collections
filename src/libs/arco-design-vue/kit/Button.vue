<script setup lang="ts">
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { type: "primary" },
  secondary: { type: "secondary" },
  ghost: { type: "text" },
  danger: { type: "text", status: "danger" },
} as const;
</script>

<template>
  <a-button v-bind="STYLES[variant]" :disabled :aria-label="ariaLabel" @click="emit('click')"><slot /></a-button>
</template>
