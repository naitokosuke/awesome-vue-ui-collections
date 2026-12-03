<script setup lang="ts">
import { QBtn } from "quasar";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { color: "primary", unelevated: true },
  secondary: { outline: true },
  ghost: { flat: true },
  danger: { color: "negative", flat: true },
} as const;
</script>

<template>
  <q-btn v-bind="STYLES[variant]" no-caps :disable="disabled" :aria-label="ariaLabel" @click="emit('click')">
    <slot />
  </q-btn>
</template>
