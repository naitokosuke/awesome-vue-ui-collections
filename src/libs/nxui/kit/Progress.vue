<script setup lang="ts">
import { ScrubInput } from "../ui/scrub-input";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<!--
  nxui has no progress bar: its ScrubInput, made read-only, draws the fill and the number, and a
  progressbar around it gives the value to assistive tech.
-->
<template>
  <div role="progressbar" :aria-label="ariaLabel" aria-valuemax="100" aria-valuemin="0" :aria-valuenow="value">
    <ScrubInput :model-value="value" aria-hidden="true" class="pointer-events-none h-9 w-full" label="Done" />
  </div>
</template>
