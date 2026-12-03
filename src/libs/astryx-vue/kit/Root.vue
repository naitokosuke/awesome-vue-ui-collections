<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Dark mode is the scope's `data-astryx-color-mode` (meta.ts darkAttrs); no provider needed. -->
<template>
  <div class="root"><slot /></div>
</template>

<style scoped>
.root {
  color: var(--astryx-color-text-primary);
}
</style>
