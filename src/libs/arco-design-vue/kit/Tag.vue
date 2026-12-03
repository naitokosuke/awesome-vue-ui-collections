<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const COLORS: Record<Tone, string> = {
  gray: "gray",
  blue: "arcoblue",
  green: "green",
  orange: "orange",
  red: "red",
};
</script>

<template>
  <a-tag :color="COLORS[tone]" size="small"><slot /></a-tag>
</template>
