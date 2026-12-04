<script setup lang="ts">
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <t-space direction="vertical" style="width: 100%">
    <t-progress :percentage="(done / total) * 100" aria-label="Tasks done" />
    <t-space align="center" break-line>
      <t-button theme="default" :disabled="done === 0" @click="done--">Undo</t-button>
      <t-button theme="primary" :disabled="done === total" @click="done++">Complete one</t-button>
      <span>{{ done }} of {{ total }} done</span>
    </t-space>
  </t-space>
</template>
