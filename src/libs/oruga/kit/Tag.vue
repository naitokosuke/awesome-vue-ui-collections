<script setup lang="ts">
import { OTag } from "@oruga-ui/oruga-next";
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const VARIANTS: Record<Tone, string> = {
  gray: "secondary",
  blue: "info",
  green: "success",
  orange: "warning",
  red: "danger",
};
</script>

<template>
  <o-tag :variant="VARIANTS[tone]" size="small"><slot /></o-tag>
</template>
