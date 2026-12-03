<script setup lang="ts">
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<!-- TDesign's progress has no ARIA of its own. -->
<template>
  <t-progress
    :percentage="value"
    :label="false"
    role="progressbar"
    :aria-label="ariaLabel"
    :aria-valuenow="value"
    aria-valuemax="100"
    aria-valuemin="0"
  />
</template>
