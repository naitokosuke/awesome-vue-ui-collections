<script setup lang="ts">
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <van-progress :percentage="(done / total) * 100" aria-label="Tasks done" />
  <van-space align="center" style="margin-top: 12px">
    <van-button :disabled="done === 0" @click="done--">Undo</van-button>
    <van-button type="primary" :disabled="done === total" @click="done++">Complete one</van-button>
    <span>{{ done }} of {{ total }} done</span>
  </van-space>
</template>
