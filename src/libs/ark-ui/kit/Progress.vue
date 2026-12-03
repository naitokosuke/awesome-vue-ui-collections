<script setup lang="ts">
import { Progress } from "@ark-ui/vue";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <Progress.Root :model-value="value" :aria-label="ariaLabel">
    <Progress.Track class="hk-progress">
      <Progress.Range class="hk-progress-bar" />
    </Progress.Track>
  </Progress.Root>
</template>
