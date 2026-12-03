<script setup lang="ts">
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<!-- No progress bar in Vue Bits: a native-element one. -->
<template>
  <div
    role="progressbar"
    :aria-label="ariaLabel"
    aria-valuemax="100"
    aria-valuemin="0"
    :aria-valuenow="value"
    class="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
  >
    <div class="h-full rounded-full bg-zinc-900 transition-[width] dark:bg-zinc-100" :style="{ width: `${value}%` }" />
  </div>
</template>
