<script setup lang="ts">
import type { KitProgressProps } from "../../kit";

defineProps<KitProgressProps>();
</script>

<template>
  <n-progress type="line" :percentage="value" :aria-label="ariaLabel" :height="6" :show-indicator="false" />
</template>
