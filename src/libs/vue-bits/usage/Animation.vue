<script setup lang="ts">
import { usePreferredDark } from "@vueuse/core";
import Magnet from "../ui/Magnet.vue";

const isDark = usePreferredDark();
</script>

<template>
  <div class="grid h-72 place-items-center">
    <Magnet :padding="100" :magnet-strength="2" :tilt="6">
      <div
        class="w-56 rounded-2xl p-3 shadow-lg ring-1"
        :class="isDark ? 'bg-zinc-900 text-white ring-white/10' : 'bg-white text-zinc-900 ring-zinc-950/5'"
      >
        <div class="h-28 rounded-xl bg-linear-to-br from-amber-300 via-orange-500 to-fuchsia-600" />
        <p class="mt-3 font-semibold">Afterglow</p>
        <p class="text-sm text-zinc-500">Golden hour sessions</p>
      </div>
    </Magnet>
  </div>
</template>
