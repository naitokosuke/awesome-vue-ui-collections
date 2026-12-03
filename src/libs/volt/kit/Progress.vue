<script setup lang="ts">
import ProgressBar from "../ui/ProgressBar.vue";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <ProgressBar :value :show-value="false" :aria-label="ariaLabel" class="h-1.5" />
</template>
