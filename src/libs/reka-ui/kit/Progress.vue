<script setup lang="ts">
import { ProgressIndicator, ProgressRoot } from "reka-ui";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <ProgressRoot class="hk-progress" :model-value="value" :aria-label="ariaLabel">
    <ProgressIndicator class="hk-progress-bar" :style="{ inlineSize: `${value}%` }" />
  </ProgressRoot>
</template>
