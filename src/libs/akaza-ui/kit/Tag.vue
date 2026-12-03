<script setup lang="ts">
import type { KitTagProps, KitTagSlots } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();
</script>

<template>
  <span class="hk-tag" :data-tone="tone"><slot /></span>
</template>
