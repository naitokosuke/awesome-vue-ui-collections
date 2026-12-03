<script setup lang="ts">
import type { KitTagProps, KitTagSlots, Tone } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();

const TONES: Record<Tone, string> = {
  gray: "bg-secondary text-secondary-foreground",
  blue: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  green: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  orange: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  red: "bg-destructive/15 text-destructive",
};
</script>

<!-- No badge in AI Elements: a shadcn-style badge from its tokens. -->
<template>
  <span
    class="inline-flex w-fit items-center rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap"
    :class="TONES[tone]"
  >
    <slot />
  </span>
</template>
