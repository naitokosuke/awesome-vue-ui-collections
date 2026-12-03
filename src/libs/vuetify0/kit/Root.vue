<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- No provider: the adapter installs v0's stack plugin; the look is the shared headless one. -->
<template>
  <div class="hk-root"><slot /></div>
</template>
