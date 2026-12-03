<script setup lang="ts">
import { Progress } from "@vuetify/v0";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<!-- Progress.Fill sets its own width from the value. -->
<template>
  <Progress.Root class="hk-progress" :model-value="value" :aria-label="ariaLabel">
    <Progress.Fill class="hk-progress-bar" />
  </Progress.Root>
</template>
