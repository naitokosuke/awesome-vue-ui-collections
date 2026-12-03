<script setup lang="ts">
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<!-- Vant's progress has no ARIA of its own. -->
<template>
  <van-progress
    :percentage="value"
    :show-pivot="false"
    role="progressbar"
    stroke-width="6"
    :aria-label="ariaLabel"
    :aria-valuenow="value"
    aria-valuemax="100"
    aria-valuemin="0"
  />
</template>
