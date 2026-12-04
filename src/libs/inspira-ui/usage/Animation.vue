<script setup lang="ts">
import { BorderBeam } from "../ui/border-beam";
</script>

<template>
  <div class="bg-background relative w-72 rounded-xl border p-6">
    <h3 class="text-lg font-semibold">Write the docs</h3>
    <p class="text-muted-foreground mt-2 text-sm">Explain the API to new contributors.</p>
    <BorderBeam :size="120" :duration="6" />
  </div>
</template>
