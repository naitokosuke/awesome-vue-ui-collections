<script setup lang="ts">
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { type: "primary" },
  secondary: { type: "default" },
  ghost: { type: "default", class: "ghost" },
  danger: { type: "danger", plain: true },
} as const;
</script>

<template>
  <van-button v-bind="STYLES[variant]" size="small" :disabled :aria-label="ariaLabel" @click="emit('click')">
    <slot />
  </van-button>
</template>

<style scoped>
/* Vant has no text-only button. */
.ghost {
  border-color: transparent;
  background: transparent;
}
</style>
