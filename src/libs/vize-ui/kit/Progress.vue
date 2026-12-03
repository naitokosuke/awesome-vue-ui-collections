<script setup lang="ts">
import { ProgressBar } from "@vizejs/ui/progress-bar";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <ProgressBar class="hk-progress vz-kit-progress" :value :aria-label="ariaLabel" />
</template>

<!-- ProgressBar sets --vize-ui-progress-bar-percent on its root; its parts are styled here. -->
<style>
[data-lib="vize-ui"] .vz-kit-progress {
  display: block;

  & [data-vize-ui="progress-bar-track"] {
    display: block;
    block-size: 100%;
  }

  & [data-vize-ui="progress-bar-indicator"] {
    display: block;
    inline-size: var(--vize-ui-progress-bar-percent);
    block-size: 100%;
    border-radius: inherit;
    background: var(--hl-accent);
    transition: inline-size 0.2s;
  }
}
</style>
