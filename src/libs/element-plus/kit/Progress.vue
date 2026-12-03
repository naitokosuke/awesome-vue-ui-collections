<script setup lang="ts">
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <el-progress :percentage="value" :aria-label="ariaLabel" :stroke-width="6" :show-text="false" />
</template>
