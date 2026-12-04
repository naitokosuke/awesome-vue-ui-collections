<script setup lang="ts">
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <n-progress :percentage="(done / total) * 100" aria-label="Tasks done" />
  <n-space align="center" style="margin-top: 12px">
    <n-button :disabled="done === 0" @click="done--">Undo</n-button>
    <n-button type="primary" :disabled="done === total" @click="done++">Complete one</n-button>
    <span>{{ done }} of {{ total }} done</span>
  </n-space>
</template>
