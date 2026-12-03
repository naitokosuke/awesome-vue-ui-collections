<script setup lang="ts">
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<!-- Oruga has no progress bar: a native one in the primary color. -->
<template>
  <progress class="progress" :value max="100" :aria-label="ariaLabel" />
</template>

<style scoped>
.progress {
  inline-size: 100%;
  accent-color: var(--oruga-primary);
}
</style>
