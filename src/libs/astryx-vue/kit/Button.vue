<script setup lang="ts">
import { Button } from "@astryx-vue/core/Button";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();

const VARIANTS = { primary: "primary", secondary: "secondary", ghost: "ghost", danger: "destructive" } as const;
</script>

<!-- With slot content, `label` becomes the aria-label; empty, the content names the button. -->
<template>
  <Button :variant="VARIANTS[variant]" :label="ariaLabel ?? ''" :is-disabled="disabled" @click="emit('click')">
    <slot />
  </Button>
</template>
