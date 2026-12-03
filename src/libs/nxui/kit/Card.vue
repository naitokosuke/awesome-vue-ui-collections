<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<!-- No card in nxui: a surface in its zinc look. -->
<template>
  <div
    class="rounded-2xl border border-zinc-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.06)] dark:border-zinc-800 dark:bg-zinc-900"
  >
    <slot />
  </div>
</template>
