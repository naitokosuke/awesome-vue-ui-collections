<script setup lang="ts">
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<!-- No progress bar in Inspira UI: a native-element one from its tokens. -->
<template>
  <div
    role="progressbar"
    :aria-label="ariaLabel"
    aria-valuemax="100"
    aria-valuemin="0"
    :aria-valuenow="value"
    class="bg-secondary h-2 w-full overflow-hidden rounded-full"
  >
    <div class="bg-primary h-full rounded-full transition-[width]" :style="{ width: `${value}%` }" />
  </div>
</template>
