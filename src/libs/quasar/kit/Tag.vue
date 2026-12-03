<script setup lang="ts">
import { QBadge } from "quasar";
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const COLORS: Record<Tone, string> = {
  gray: "grey-7",
  blue: "info",
  green: "positive",
  orange: "warning",
  red: "negative",
};
</script>

<template>
  <q-badge :color="COLORS[tone]"><slot /></q-badge>
</template>
