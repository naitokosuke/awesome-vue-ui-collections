<script setup lang="ts">
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <var-progress :value :aria-label="ariaLabel" :line-width="6" />
</template>
