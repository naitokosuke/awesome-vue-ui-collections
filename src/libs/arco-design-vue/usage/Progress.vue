<script setup lang="ts">
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <a-space direction="vertical" fill>
    <a-progress :percent="done / total" aria-label="Tasks done" />
    <a-space wrap>
      <a-button :disabled="done === 0" @click="done--">Undo</a-button>
      <a-button type="primary" :disabled="done === total" @click="done++">Complete one</a-button>
      <span>{{ done }} of {{ total }} done</span>
    </a-space>
  </a-space>
</template>
