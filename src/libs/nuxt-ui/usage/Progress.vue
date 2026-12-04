<script setup lang="ts">
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <UProgress :model-value="(done / total) * 100" aria-label="Tasks done" />
  <div class="mt-3 flex flex-wrap items-center gap-2">
    <UButton color="neutral" variant="outline" :disabled="done === 0" @click="done--">Undo</UButton>
    <UButton :disabled="done === total" @click="done++">Complete one</UButton>
    <span>{{ done }} of {{ total }} done</span>
  </div>
</template>
