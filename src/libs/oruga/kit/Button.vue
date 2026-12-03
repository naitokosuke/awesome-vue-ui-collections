<script setup lang="ts">
import { OButton } from "@oruga-ui/oruga-next";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { variant: "primary" },
  secondary: {},
  ghost: { class: "ghost" },
  danger: { variant: "danger", outlined: true },
};
</script>

<template>
  <o-button v-bind="STYLES[variant]" :disabled :aria-label="ariaLabel" @click="emit('click')"><slot /></o-button>
</template>

<style scoped>
/* Oruga has no text-only button. */
.ghost {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}
</style>
