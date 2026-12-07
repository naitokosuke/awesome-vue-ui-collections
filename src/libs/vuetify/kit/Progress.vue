<script setup lang="ts">
import type { KitProgressProps } from "../../kit";

defineProps<KitProgressProps>();
</script>

<template>
  <v-progress-linear :model-value="value" :aria-label="ariaLabel" color="primary" height="6" rounded />
</template>
