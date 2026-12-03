<script setup lang="ts">
import { BButton } from "bootstrap-vue-next";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const VARIANTS = {
  primary: "primary",
  secondary: "outline-secondary",
  ghost: "link",
  danger: "outline-danger",
} as const;
</script>

<template>
  <BButton :variant="VARIANTS[variant]" :disabled :aria-label="ariaLabel" @click="emit('click')"><slot /></BButton>
</template>
