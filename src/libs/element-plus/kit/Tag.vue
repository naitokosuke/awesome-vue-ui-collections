<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const TYPES = {
  gray: "info",
  blue: "primary",
  green: "success",
  orange: "warning",
  red: "danger",
} as const satisfies Record<Tone, string>;
</script>

<template>
  <el-tag :type="TYPES[tone]" disable-transitions size="small"><slot /></el-tag>
</template>
