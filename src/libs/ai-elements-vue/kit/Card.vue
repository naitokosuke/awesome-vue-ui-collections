<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<!-- No card in AI Elements: shadcn's card surface from its tokens. -->
<template>
  <div class="bg-card text-card-foreground rounded-xl border p-3 shadow-sm">
    <slot />
  </div>
</template>
