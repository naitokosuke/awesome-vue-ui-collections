<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<!-- Oruga has no card: a surface from theme-oruga's control tokens. -->
<template>
  <div class="card"><slot /></div>
</template>

<style scoped>
.card {
  padding: 0.5rem 0.75rem;
  border: var(--oruga-control-border-width) solid var(--oruga-control-border-color);
  border-radius: var(--oruga-border-radius);
  background: var(--oruga-control-background-color);
  box-shadow: var(--oruga-control-box-shadow);
  color: var(--oruga-font-color);
}
</style>
