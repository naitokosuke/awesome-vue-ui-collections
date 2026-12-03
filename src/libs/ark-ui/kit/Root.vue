<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Ark UI has no config provider: popups are teleported to the overlay host by each part. -->
<template>
  <div class="hk-root"><slot /></div>
</template>
