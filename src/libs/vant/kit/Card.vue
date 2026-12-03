<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<!-- Vant's Card is a product card; an inset CellGroup is its plain rounded surface. -->
<template>
  <van-cell-group inset :border="false" class="card"><slot /></van-cell-group>
</template>

<style scoped>
.card {
  margin: 0;
  padding: var(--van-padding-xs) var(--van-padding-sm);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.12);
  color: var(--van-text-color);
}
</style>
