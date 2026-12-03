<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- PrimeVue's config is installed by index.ts; dark mode is the scope's `dark` class (meta.ts darkAttrs). -->
<template>
  <div class="text-(--p-text-color)"><slot /></div>
</template>
