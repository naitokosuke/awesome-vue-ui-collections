<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Inspira UI has no provider; dark mode is the `.dark` class on the scope element. -->
<template>
  <div class="text-foreground">
    <slot />
  </div>
</template>
