<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const TYPES = {
  gray: "default",
  blue: "info",
  green: "success",
  orange: "warning",
  red: "danger",
} as const satisfies Record<Tone, string>;
</script>

<template>
  <var-chip :type="TYPES[tone]" plain size="small" :round="false"><slot /></var-chip>
</template>
