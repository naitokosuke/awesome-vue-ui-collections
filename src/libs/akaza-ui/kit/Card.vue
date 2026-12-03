<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <div class="hk-card"><slot /></div>
</template>
