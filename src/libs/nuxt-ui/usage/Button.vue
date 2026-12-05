<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <UButton @click="count++">Click</UButton>
    <UButton color="neutral" variant="outline">Cancel</UButton>
    <UButton color="neutral" variant="ghost">Skip</UButton>
    <UButton color="error" variant="soft">Delete</UButton>
    <UButton disabled>Disabled</UButton>
  </div>
  <p class="mt-3">Clicked {{ count }} times</p>
</template>
