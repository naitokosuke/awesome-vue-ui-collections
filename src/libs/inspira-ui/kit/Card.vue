<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<!-- No plain card in Inspira UI: a raised surface from its tokens. -->
<template>
  <div class="bg-card text-card-foreground rounded-xl border p-3 shadow-sm">
    <slot />
  </div>
</template>
