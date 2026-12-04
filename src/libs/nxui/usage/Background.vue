<script setup lang="ts">
import { usePreferredDark } from "@vueuse/core";
import { Aurora } from "../ui/aurora";

const isDark = usePreferredDark();
</script>

<template>
  <div
    class="relative h-64 overflow-hidden rounded-xl"
    :class="isDark ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-900'"
  >
    <Aurora :light-mode="!isDark" />
    <h2 class="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center text-3xl font-bold">
      Bring the Arctic to you, with one line of code
    </h2>
  </div>
</template>
