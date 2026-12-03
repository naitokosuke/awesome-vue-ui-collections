<script setup lang="ts">
import { BBadge } from "bootstrap-vue-next";
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const COLORS = {
  gray: "secondary",
  blue: "primary",
  green: "success",
  orange: "warning",
  red: "danger",
} as const satisfies Record<Tone, string>;
</script>

<!-- Bootstrap's subtle badge: a light background with the color's emphasis text. -->
<template>
  <BBadge :variant="null" :bg-variant="`${COLORS[tone]}-subtle`" :text-variant="`${COLORS[tone]}-emphasis`">
    <slot />
  </BBadge>
</template>
