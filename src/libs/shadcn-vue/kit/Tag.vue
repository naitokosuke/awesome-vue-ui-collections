<script setup lang="ts">
import { Badge } from "../ui/badge";
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

// Badge has no color variants; the tones are its `secondary` look tinted with Tailwind's palette.
const CLASSES: Record<Tone, string> = {
  gray: "",
  blue: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  green: "bg-green-500/15 text-green-700 dark:text-green-300",
  orange: "bg-orange-500/15 text-orange-700 dark:text-orange-300",
  red: "bg-red-500/15 text-red-700 dark:text-red-300",
};
</script>

<template>
  <Badge variant="secondary" :class="CLASSES[tone]"><slot /></Badge>
</template>
