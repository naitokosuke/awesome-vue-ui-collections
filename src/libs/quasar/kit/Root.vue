<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Quasar has no theme provider: dark mode is the scope's `body--dark` class plus each component's `dark` prop. -->
<template>
  <slot />
</template>
