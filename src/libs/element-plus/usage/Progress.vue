<script setup lang="ts">
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <el-progress :percentage="(done / total) * 100" aria-label="Tasks done" />
  <el-space wrap>
    <el-button :disabled="done === 0" @click="done--">Undo</el-button>
    <el-button type="primary" :disabled="done === total" @click="done++">Complete one</el-button>
    <span>{{ done }} of {{ total }} done</span>
  </el-space>
</template>
