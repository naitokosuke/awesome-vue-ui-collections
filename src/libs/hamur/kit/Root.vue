<script setup lang="ts">
import type { KitRootSlots } from "../../kit";

defineSlots<KitRootSlots>();
</script>

<!-- Hamur needs no provider: each Portal is given the overlay host itself. -->
<template>
  <div class="hk-root"><slot /></div>
</template>
