<script setup lang="ts">
import { Button } from "../ui/button";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const VARIANTS = { primary: "default", secondary: "outline", ghost: "ghost", danger: "destructive" } as const;
</script>

<template>
  <Button :variant="VARIANTS[variant]" size="sm" :disabled :aria-label="ariaLabel" @click="emit('click')">
    <slot />
  </Button>
</template>
