<script setup lang="ts">
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <v-progress-linear :model-value="(done / total) * 100" aria-label="Tasks done" color="primary" />
  <div class="d-flex align-center flex-wrap ga-3 mt-4">
    <v-btn :disabled="done === 0" @click="done--">Undo</v-btn>
    <v-btn color="primary" :disabled="done === total" @click="done++">Complete one</v-btn>
    <span>{{ done }} of {{ total }} done</span>
  </div>
</template>
