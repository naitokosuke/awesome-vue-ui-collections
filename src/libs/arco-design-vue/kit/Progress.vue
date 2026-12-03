<script setup lang="ts">
import { useTemplateRef } from "vue";
import type { KitProgressProps } from "../../../workspace/kit";
import { useControlLabel } from "./useControlLabel";

const props = defineProps<KitProgressProps>();
useControlLabel(useTemplateRef("root"), "[role=progressbar]", () => props.ariaLabel);
</script>

<template>
  <div ref="root">
    <a-progress :percent="value / 100" :show-text="false" />
  </div>
</template>
