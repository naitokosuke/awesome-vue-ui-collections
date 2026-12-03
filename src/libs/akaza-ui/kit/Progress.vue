<script setup lang="ts">
import { Progress } from "akaza-ui";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <Progress
    :model-value="value"
    :aria-label="ariaLabel"
    :ui="{ root: 'hk-progress', indicator: 'hk-progress-bar ak-kit-progress-bar' }"
  />
</template>

<style>
/* Progress sets the percentage as a variable on its root, for the indicator to use. */
[data-lib="akaza-ui"] .ak-kit-progress-bar {
  inline-size: var(--akaza-progress-percentage, 0%);
}
</style>
