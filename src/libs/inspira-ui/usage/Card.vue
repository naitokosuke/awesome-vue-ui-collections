<script setup lang="ts">
import { usePreferredDark } from "@vueuse/core";
import { CardSpotlight } from "../ui/card-spotlight";

const isDark = usePreferredDark();
</script>

<template>
  <CardSpotlight class="h-40 w-72" slot-class="p-6" :gradient-color="isDark ? '#363636' : '#C9C9C9'">
    <h3 class="text-lg font-semibold">Write the docs</h3>
    <p class="mt-2 text-sm text-neutral-500">Explain the API to new contributors.</p>
  </CardSpotlight>
</template>
