<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- UI SDK has no provider: popups get the overlay host as their `container` one by one. -->
<template>
  <div class="hk-root"><slot /></div>
</template>
