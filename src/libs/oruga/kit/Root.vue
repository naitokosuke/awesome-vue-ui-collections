<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Oruga has no provider: its theme and dark mode (../dark.css) are CSS vars on the scope. -->
<template>
  <slot />
</template>
