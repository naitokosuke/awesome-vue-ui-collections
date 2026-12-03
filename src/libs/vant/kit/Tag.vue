<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const TYPES = {
  gray: "default",
  blue: "primary",
  green: "success",
  orange: "warning",
  red: "danger",
} as const satisfies Record<Tone, string>;
</script>

<template>
  <van-tag :type="TYPES[tone]" plain><slot /></van-tag>
</template>
