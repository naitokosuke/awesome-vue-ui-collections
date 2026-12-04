<script setup lang="ts">
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <var-progress :value="(done / total) * 100" aria-label="Tasks done" />
  <var-space align="center" style="margin-top: 12px">
    <var-button :disabled="done === 0" @click="done--">Undo</var-button>
    <var-button type="primary" :disabled="done === total" @click="done++">Complete one</var-button>
    <span>{{ done }} of {{ total }} done</span>
  </var-space>
</template>
