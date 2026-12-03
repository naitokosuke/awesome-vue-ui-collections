<script setup lang="ts">
import Tag from "../ui/Tag.vue";
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const SEVERITIES = {
  gray: "secondary",
  blue: "info",
  green: "success",
  orange: "warn",
  red: "danger",
} as const satisfies Record<Tone, string>;
</script>

<template>
  <Tag :severity="SEVERITIES[tone]"><slot /></Tag>
</template>
