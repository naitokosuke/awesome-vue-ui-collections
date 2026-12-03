<script setup lang="ts">
import { BProgress } from "bootstrap-vue-next";
import type { KitProgressProps } from "../../../workspace/kit";

defineProps<KitProgressProps>();
</script>

<template>
  <BProgress :value :max="100" :aria-label="ariaLabel" height="6px" />
</template>
