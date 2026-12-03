<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const THEMES: Record<Tone, string> = {
  gray: "default",
  blue: "primary",
  green: "success",
  orange: "warning",
  red: "danger",
};
</script>

<template>
  <t-tag :theme="THEMES[tone]" size="small" variant="light"><slot /></t-tag>
</template>
