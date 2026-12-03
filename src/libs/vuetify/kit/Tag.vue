<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const COLORS: Record<Tone, string | undefined> = {
  gray: undefined,
  blue: "info",
  green: "success",
  orange: "warning",
  red: "error",
};
</script>

<template>
  <v-chip :color="COLORS[tone]" label size="small"><slot /></v-chip>
</template>
