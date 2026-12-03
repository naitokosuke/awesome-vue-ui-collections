<script setup lang="ts">
import { Badge } from "@astryx-vue/core/Badge";
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const VARIANTS = {
  gray: "neutral",
  blue: "blue",
  green: "green",
  orange: "orange",
  red: "red",
} as const satisfies Record<Tone, string>;
</script>

<template>
  <Badge :variant="VARIANTS[tone]"><slot /></Badge>
</template>
