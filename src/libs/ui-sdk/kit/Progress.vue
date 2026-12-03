<script setup lang="ts">
import { Progress, ProgressIndicator, ProgressTrack } from "@ui-sdk/vue/progress";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<!-- The indicator sets its own width from the value. -->
<template>
  <Progress :value :aria-label="ariaLabel">
    <ProgressTrack class="hk-progress">
      <ProgressIndicator class="hk-progress-bar" />
    </ProgressTrack>
  </Progress>
</template>
