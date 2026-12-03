<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const TYPES = {
  gray: "default",
  blue: "info",
  green: "success",
  orange: "warning",
  red: "error",
} as const satisfies Record<Tone, string>;
</script>

<template>
  <n-tag :type="TYPES[tone]" size="small" :bordered="false"><slot /></n-tag>
</template>
