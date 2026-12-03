<script setup lang="ts">
import Button from "../ui/Button.vue";
import DangerButton from "../ui/DangerButton.vue";
import SecondaryButton from "../ui/SecondaryButton.vue";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const STYLES = {
  primary: { is: Button, variant: undefined },
  secondary: { is: SecondaryButton, variant: undefined },
  ghost: { is: SecondaryButton, variant: "text" },
  danger: { is: DangerButton, variant: "outlined" },
} as const;
</script>

<template>
  <component
    :is="STYLES[variant].is"
    :variant="STYLES[variant].variant"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  >
    <slot />
  </component>
</template>
