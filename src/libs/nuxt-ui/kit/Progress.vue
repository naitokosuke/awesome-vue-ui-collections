<script setup lang="ts">
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <UProgress :model-value="value" :aria-label="ariaLabel" size="sm" />
</template>
