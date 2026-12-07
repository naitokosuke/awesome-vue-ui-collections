<script setup lang="ts">
import { ProgressBar } from "@astryx-vue/core/ProgressBar";
import type { KitProgressProps } from "../../kit";

defineProps<KitProgressProps>();
</script>

<template>
  <ProgressBar :value :label="ariaLabel" is-label-hidden size="sm" />
</template>
