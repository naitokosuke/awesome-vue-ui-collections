<script setup lang="ts">
import { Progress } from "../ui/progress";
import type { KitProgressProps } from "../../kit";

defineProps<KitProgressProps>();
</script>

<template>
  <Progress :model-value="value" :aria-label="ariaLabel" />
</template>
