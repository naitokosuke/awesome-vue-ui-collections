<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<!-- No plain card in Vue Bits: a surface with SpecularButton's soft drop shadow. -->
<template>
  <div
    class="rounded-[18px] border border-zinc-200 bg-white p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_8px_24px_rgba(0,0,0,0.08)] dark:border-zinc-800 dark:bg-zinc-900"
  >
    <slot />
  </div>
</template>
