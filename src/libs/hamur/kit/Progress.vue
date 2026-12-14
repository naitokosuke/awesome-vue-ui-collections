<script setup lang="ts">
import { Progress } from "@hamur/ui-vue/progress";
import type { KitProgressProps } from "../../kit";

defineProps<KitProgressProps>();
</script>

<template>
  <Progress.Root :value :aria-label="ariaLabel">
    <Progress.Track class="hk-progress">
      <Progress.Indicator class="hk-progress-bar" />
    </Progress.Track>
  </Progress.Root>
</template>
