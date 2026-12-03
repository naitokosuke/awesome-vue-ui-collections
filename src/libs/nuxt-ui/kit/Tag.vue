<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const COLORS = {
  gray: "neutral",
  blue: "info",
  green: "success",
  orange: "warning",
  red: "error",
} as const satisfies Record<Tone, string>;
</script>

<template>
  <UBadge :color="COLORS[tone]" variant="subtle"><slot /></UBadge>
</template>
