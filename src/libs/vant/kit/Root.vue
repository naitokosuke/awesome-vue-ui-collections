<script setup lang="ts">
import type { KitRootSlots } from "../../kit";

defineSlots<KitRootSlots>();
</script>

<!-- ConfigProvider's `theme` would toggle a class on <html>: dark mode is the scope's `van-theme-dark` class. -->
<template>
  <slot />
</template>
