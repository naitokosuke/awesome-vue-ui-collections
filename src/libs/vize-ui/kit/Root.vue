<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- A Vize UI theme scope (see ../Demos.vue): its tokens are mapped onto the headless ones in ../adapter.css. -->
<template>
  <div class="hk-root" data-vize-theme="headless"><slot /></div>
</template>
