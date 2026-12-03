<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Akaza UI has no config provider. -->
<template>
  <div class="hk-root"><slot /></div>
</template>
