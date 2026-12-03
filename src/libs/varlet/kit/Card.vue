<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<!-- Varlet's Card is a media card with title/description; Paper is its plain raised surface. -->
<template>
  <var-paper :elevation="1" :radius="8" class="card"><slot /></var-paper>
</template>

<style scoped>
.card {
  padding: 8px 12px;
}
</style>
