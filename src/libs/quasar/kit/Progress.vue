<script setup lang="ts">
import { QLinearProgress } from "quasar";
import type { KitProgressProps } from "../../kit";

defineProps<KitProgressProps>();
</script>

<template>
  <q-linear-progress :value="value / 100" :aria-label="ariaLabel" color="primary" rounded size="6px" />
</template>
