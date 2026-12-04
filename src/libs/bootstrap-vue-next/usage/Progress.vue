<script setup lang="ts">
import { BButton, BProgress } from "bootstrap-vue-next";
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <BProgress :value="(done / total) * 100" aria-label="Tasks done" />
  <div class="d-flex flex-wrap align-items-center gap-2 mt-3">
    <BButton :disabled="done === 0" @click="done--">Undo</BButton>
    <BButton variant="primary" :disabled="done === total" @click="done++">Complete one</BButton>
    <span>{{ done }} of {{ total }} done</span>
  </div>
</template>
