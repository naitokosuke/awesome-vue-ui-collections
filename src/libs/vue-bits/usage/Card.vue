<script setup lang="ts">
import { usePreferredDark } from "@vueuse/core";
import SpotlightCard from "../ui/SpotlightCard.vue";

const isDark = usePreferredDark();
</script>

<template>
  <SpotlightCard :theme="isDark ? 'dark' : 'light'" class-name="w-full max-w-82 rounded-[28px] p-6">
    <h3 class="text-2xl font-medium">Ethan Harrison</h3>
    <p class="text-sm opacity-60">Product designer</p>
    <div class="mt-4 flex flex-wrap gap-2 text-xs">
      <span class="rounded-full px-3 py-1 ring-1 ring-current/15">UI Design</span>
      <span class="rounded-full px-3 py-1 ring-1 ring-current/15">Prototyping</span>
      <span class="rounded-full px-3 py-1 ring-1 ring-current/15">Motion</span>
    </div>
  </SpotlightCard>
</template>
